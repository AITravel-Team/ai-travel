// One-shot job for a NEW, dedicated Railway MySQL 8 service. No API or web credentials in Git.
const {execFileSync}=require('node:child_process');
const {createRequire}=require('node:module');
const mysql=createRequire(require('node:path').resolve('package.json'))('mysql2/promise');
const env=process.env;
const file='../../data/poi/verification-20261211/releases/catalog150-planner71-20261211-v2/release.json';
async function run(){
  if (!env.RAILWAY_PROJECT_ID || env.RAILWAY_PROJECT_ID!==env.CONFIRM_DEMO_PROJECT ||
      !env.RAILWAY_ENVIRONMENT_ID || env.RAILWAY_ENVIRONMENT_ID!==env.CONFIRM_DEMO_ENVIRONMENT ||
      !/^[a-z0-9-]+\.railway\.internal$/.test(env.DATABASE_HOST||'') ||
      env.DATABASE_NAME!=='ai_travel_demo' || !env.DATABASE_SSL_CA_BASE64 || !env.DATABASE_PASSWORD ||
      !/^[A-Za-z0-9_-]{32,128}$/.test(env.RUNTIME_PASSWORD||'') ||
      env.DATABASE_PASSWORD===env.RUNTIME_PASSWORD) throw Error('Config');
  console.log('Target checked');
  const db=await mysql.createConnection({host:env.DATABASE_HOST,port:3306,ssl:{ca:Buffer.from(env.DATABASE_SSL_CA_BASE64,'base64'),rejectUnauthorized:true},user:'root',password:env.DATABASE_PASSWORD});
  try {
    const [rows]=await db.query('SELECT VERSION() AS version');
    if(!rows[0].version.startsWith('8.')) throw Error('Version');
    const [existing]=await db.query("SELECT COUNT(*) AS n FROM information_schema.schemata WHERE schema_name='ai_travel_demo'");
    console.log('Existing demo schemas', existing[0].n);
    if(Number(existing[0].n)) throw Error('Existing schema');
    await db.query('CREATE DATABASE ai_travel_demo CHARACTER SET utf8mb4');
    const invoke=(script,...args)=>execFileSync(process.execPath,['--import','tsx','scripts/'+script+'.ts',...args],
      {stdio:'inherit',env:{...env,DATABASE_USER:'root',DATABASE_PORT:'3306',RUNTIME_PASSWORD:''}});
    for (const flag of [[],['--content'],['--accounts']]) invoke('migrate','--apply',...flag);
    invoke('dataset',file,'--publish');
    invoke('import-content',file,'--apply');
    invoke('import-content',file,'--verify');
    await db.query("CREATE USER 'ai_travel_runtime'@'%' IDENTIFIED BY ?",[env.RUNTIME_PASSWORD]);
    for(const grant of ['SELECT ON ai_travel_demo.*','INSERT ON ai_travel_demo.users','INSERT, UPDATE (revoked_at) ON ai_travel_demo.auth_sessions'])
      await db.query("GRANT "+grant+" TO 'ai_travel_runtime'@'%'");
    console.log('Bootstrap finished. Disable the one-shot service.');
  } finally { await db.end(); }
}
run().catch(e=>{console.error(e.code || e.name,'Bootstrap stopped. Inspect the dedicated schema before retrying.');process.exitCode=1;});
