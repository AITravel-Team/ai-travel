const path = require('node:path');
const { createRequire } = require('node:module');
const express = createRequire(path.resolve(__dirname, '../apps/api/package.json'))('express');
const api = new URL(process.env.EXPO_PUBLIC_API_URL);
if (api.protocol !== 'https:' || api.origin !== process.env.EXPO_PUBLIC_API_URL)
  throw Error('Expected EXPO_PUBLIC_API_URL as HTTPS origin without trailing slash');
if (process.argv.includes('--check')) process.exit(0);
const root = path.resolve(__dirname, '../apps/mobile/dist');
const app = express();
app.disable('x-powered-by');
app.use(express.static(root, { dotfiles: 'deny' }));
app.get('/{*route}', (req, res, next) => {
  if (!req.accepts('html') || path.extname(req.path) || req.path.startsWith('/.')) return next();
  res.sendFile('index.html', { root });
});
app.listen(Number(process.env.PORT), '0.0.0.0');
