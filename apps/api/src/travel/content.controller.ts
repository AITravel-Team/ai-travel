import { Controller, Get, NotFoundException, Param, ServiceUnavailableException } from '@nestjs/common';
import type { OnModuleDestroy } from '@nestjs/common';
import type { Pool, RowDataPacket } from 'mysql2/promise';
import { databasePool } from './mysql-catalog';

const activeRelease = "(SELECT release_id FROM dataset_releases WHERE state='PUBLISHED' ORDER BY published_at DESC, release_id DESC LIMIT 1)";

@Controller('v1/content')
export class ContentController implements OnModuleDestroy {
  private pool?: Pool;

  private async rows(sql: string, params: string[] = []): Promise<RowDataPacket[]> {
    if (process.env.CATALOG_SOURCE !== 'mysql') throw new NotFoundException();
    try {
      const pool = (this.pool ??= databasePool());
      const [rows] = await pool.execute<RowDataPacket[]>(sql, params);
      return rows;
    } catch {
      throw new ServiceUnavailableException('CONTENT_UNAVAILABLE');
    }
  }

  @Get('stories/:id')
  async story(@Param('id') id: string) {
    if (!/^[a-zA-Z0-9_-]{1,64}$/.test(id)) throw new NotFoundException();
    const [row] = await this.rows(
      'SELECT release_id, story FROM poi_guides WHERE release_id=' + activeRelease + ' AND poi_id=?', [id],
    );
    if (!row || row.story?.id !== id || row.story?.poiId !== id) throw new NotFoundException();
    return { datasetVersion: row.release_id, story: row.story };
  }

  @Get('utilities')
  async utilities() {
    const rows = await this.rows(
      'SELECT c.release_id, c.attribution, u.point FROM release_context c LEFT JOIN map_utilities u ON u.release_id=c.release_id WHERE c.release_id=' + activeRelease,
    );
    if (!rows.length) throw new NotFoundException();
    return {
      datasetVersion: rows[0]!.release_id,
      source: rows[0]!.attribution?.source,
      points: rows.map(row => row.point).filter(Boolean).sort((a, b) => a.order - b.order),
    };
  }

  async onModuleDestroy() {
    await this.pool?.end();
  }
}
