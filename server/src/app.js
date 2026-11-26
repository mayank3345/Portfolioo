import express from 'express';
import cors from 'cors';
import router from './routes/api.js';

const app = express();
const productionOrigins = [
  'https://portfolioo-public.vercel.app',
  'https://portfolioo-admin.vercel.app'
];
const configuredOrigins = (process.env.ALLOWED_ORIGINS ?? '').split(',').map(value => value.trim()).filter(Boolean);
const allowedOrigins = new Set([...productionOrigins, ...configuredOrigins]);
app.use(cors({ origin(origin, callback) {
  if (!origin || allowedOrigins.has(origin)) return callback(null, true);
  return callback(new Error('Origin is not allowed by CORS'));
} }));
app.use(express.json({ limit: '1mb' }));
app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api', router);
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: 'Files must be 4 MB or smaller' });
  res.status(500).json({ error: 'Internal server error' });
});

export default app;
