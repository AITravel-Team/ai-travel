import { createPool, type Pool, type RowDataPacket } from 'mysql2/promise';
import { readFileSync } from 'node:fs';
import { type CatalogRepository, type DatasetRelease, hash, validateDataset } from './catalog';

export function databasePool(): Pool {
  for (const key of ['DATABASE_HOST', 'DATABASE_NAME', 'DATABASE_USER', 'DATABASE_PASSWORD']) {
    if (!process.env[key]) throw new Error('DATABASE_CONFIG_MISSING');
  }
  return createPool({
    host: process.env.DATABASE_HOST,
    port: Number(process.env.DATABASE_PORT ?? 3306),
    database: process.env.DATABASE_NAME,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    connectionLimit: 2,
    waitForConnections: true,
    queueLimit: 10,
    timezone: 'Z',
    multipleStatements: false,
    connectTimeout: 5000,
    ...(process.env.DATABASE_SSL_CA_BASE64
      ? {ssl:{ca:Buffer.from(process.env.DATABASE_SSL_CA_BASE64,'base64'),rejectUnauthorized:true}}
      : process.env.DATABASE_SSL_CA ? { ssl: { ca: readFileSync(process.env.DATABASE_SSL_CA) } } : {}),
  });
}
export class MysqlCatalogRepository implements CatalogRepository {
  constructor(private readonly pool: Pool) {}
  async getRelease(version?: string): Promise<DatasetRelease | null> {
    const [releases] = await this.pool.execute<RowDataPacket[]>(
      version
        ? "SELECT release_id, manifest_sha256 FROM dataset_releases WHERE release_id=? AND state='PUBLISHED'"
        : "SELECT release_id, manifest_sha256 FROM dataset_releases WHERE state='PUBLISHED' ORDER BY published_at DESC, release_id DESC LIMIT 1",
      version ? [version] : [],
    );
    const release = releases[0];
    if (!release) return null;
    const [rows] = await this.pool.execute<RowDataPacket[]>(
      'SELECT poi_id, snapshot, snapshot_sha256 FROM dataset_release_poi WHERE release_id=? ORDER BY poi_id',
      [release.release_id],
    );
    const pois = rows.map((row) => {
      const poi = typeof row.snapshot === 'string' ? JSON.parse(row.snapshot) : row.snapshot;
      if (poi.id !== row.poi_id || hash(poi) !== row.snapshot_sha256)
        throw new Error('SNAPSHOT_INTEGRITY_ERROR');
      return poi;
    });
    const result = { releaseId: release.release_id, manifestHash: release.manifest_sha256, pois };
    validateDataset(result);
    return result;
  }
}
export class UnavailableCatalog implements CatalogRepository {
  async getRelease(): Promise<null> {
    return null;
  }
}
/** The importer never updates published snapshots. SQL triggers enforce this for runtime accounts. */
export async function publishDataset(pool: Pool, input: unknown): Promise<void> {
  validateDataset(input);
  const release = structuredClone(input);
  release.pois.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  if (hash(release.pois) !== release.manifestHash) throw new Error('MANIFEST_REQUIRES_SORTED_POIS');
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [old] = await connection.execute<RowDataPacket[]>(
      'SELECT manifest_sha256,state FROM dataset_releases WHERE release_id=? FOR UPDATE',
      [release.releaseId],
    );
    if (old.length) {
      if (old[0]!.manifest_sha256 !== release.manifestHash || old[0]!.state !== 'PUBLISHED')
        throw new Error('RELEASE_ID_REUSED');
      await connection.rollback();
      return;
    }
    await connection.execute(
      "INSERT INTO dataset_releases(release_id,manifest_sha256,state,created_at) VALUES (?,?,'DRAFT',UTC_TIMESTAMP(3))",
      [release.releaseId, release.manifestHash],
    );
    for (const poi of release.pois) {
      await connection.execute('INSERT IGNORE INTO poi_identity(poi_id) VALUES (?)', [poi.id]);
      await connection.execute(
        'INSERT INTO dataset_release_poi(release_id,poi_id,snapshot,snapshot_sha256) VALUES (?,?,?,?)',
        [release.releaseId, poi.id, JSON.stringify(poi), hash(poi)],
      );
    }
    await connection.execute(
      "UPDATE dataset_releases SET state='PUBLISHED',published_at=UTC_TIMESTAMP(3) WHERE release_id=? AND state='DRAFT'",
      [release.releaseId],
    );
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
