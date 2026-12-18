// Run at workspace root. Publish only the generated directory, never the monorepo.
const { copyFileSync } = require('node:fs');
const { execSync } = require('node:child_process');
const url = new URL(process.env.EXPO_PUBLIC_API_URL);
if (url.protocol !== 'https:' || url.origin !== process.env.EXPO_PUBLIC_API_URL)
  throw Error('Set EXPO_PUBLIC_API_URL to the HTTPS API origin, without /v1');
const run = command => execSync(command, { stdio:'inherit', env:{
  ...process.env, EXPO_NO_DOTENV:'1', CI:'1', EXPO_PUBLIC_PLANNER_TEST50:'false'
}});
run('pnpm --filter @ai-travel/domain build');
run('pnpm --filter @ai-travel/mobile exec expo export --platform web');
copyFileSync('deploy/vercel.json', 'apps/mobile/dist/vercel.json');
