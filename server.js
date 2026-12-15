import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const ALLOWED_ROOT_FILES = new Set([
  'index.html',
  'edits.html',
  'shop.html',
  'config.js',
  'script.js',
  'style.css',
  'bg1.png',
  'new_bg.jpg',
  'favicon.svg',
]);

for (const dir of ['assets', 'avatars', 'fonts', 'thumbnails']) {
  app.use(`/${dir}`, express.static(path.join(__dirname, dir)));
}

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/:file', (req, res, next) => {
  const { file } = req.params;
  if (ALLOWED_ROOT_FILES.has(file)) {
    return res.sendFile(path.join(__dirname, file));
  }
  return next();
});

app.use((_req, res) => {
  res.status(404).send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`Static portfolio server running at http://${HOST}:${PORT}`);
});
