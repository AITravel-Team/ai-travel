const env = process.env;
const origin = new URL(env.CORS_ORIGINS);
if (origin.protocol !== 'https:' || origin.origin !== env.CORS_ORIGINS)
  throw Error('Expected one HTTPS web origin');
if (!/^[a-z0-9-]+\.railway\.internal$/.test(env.DATABASE_HOST || '') ||
    env.DATABASE_NAME !== 'ai_travel_demo' || env.DATABASE_USER !== 'ai_travel_runtime' ||
    !env.DATABASE_SSL_CA_BASE64 || !env.DATABASE_PASSWORD || env.AUTH_STORAGE === 'memory') throw Error('Check runtime database config');
Object.assign(env, {
  HOST: '0.0.0.0', CATALOG_SOURCE: 'mysql',
  CATALOG_RELEASE_FILE: '../../data/poi/verification-20261211/releases/catalog150-planner71-20261211-v2/release.json',
  AI_TRIP_COST_POLICY_FILE: '../../data/poi/handoff/trip-cost-policy.danang-hoian.v1.json',
});
const { databasePool } = require('../apps/api/dist/travel/mysql-catalog');
async function start() {
  const pool = databasePool();
  try {
    await pool.query('SELECT user_id FROM users LIMIT 0');
    await pool.query('SELECT expires_at FROM auth_sessions LIMIT 0');
    const [rows] = await pool.query("SELECT release_id FROM dataset_releases WHERE state='PUBLISHED' ORDER BY published_at DESC, release_id DESC LIMIT 1");
    if (rows[0]?.release_id !== require('../apps/api/' + env.CATALOG_RELEASE_FILE).releaseId)
      throw Error('Unexpected release');
    for (const table of ['dataset_release_poi', 'map_utilities', 'poi_guides', 'release_context']) {
      const [data] = await pool.execute('SELECT 1 FROM '+table+' WHERE release_id=? LIMIT 1',[rows[0].release_id]);
      if (!data.length) throw Error('Content missing');
    }
  } finally { await pool.end(); }
  require('../apps/api/dist/main');
}
start().catch(() => {console.error('Railway database readiness failed'); process.exitCode=1;});
