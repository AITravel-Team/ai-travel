const {getDefaultConfig}=require('expo/metro-config');
const fs=require('node:fs');
const path=require('node:path');
const config=getDefaultConfig(__dirname);
// pnpm may keep its virtual store on another drive (low-disk Windows worktrees).
const expoRoot=path.dirname(fs.realpathSync(require.resolve('expo/package.json')));
const virtualStore=path.resolve(expoRoot,'../../..');
config.watchFolders=[...new Set([...(config.watchFolders||[]),virtualStore])];
module.exports=config;
