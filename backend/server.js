import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import http from 'http';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db.js';
import routes from './routes/index.js';
import { errorHandler, notFound } from './middleware/error.js';
import { initSocket } from './socket/socket.js';
import { corsOrigins } from './utils/corsOrigins.js';

const app = express();
// Render/Railway terminate TLS in front of the app, so trust their proxy header.
app.set('trust proxy', 1);
app.use(cors({ origin: corsOrigins(), credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(rateLimit({ windowMs: 60 * 1000, max: 300 }));

app.get('/api/health', (_, res) => res.json({ ok: true, service: 'BlueAttend' }));
app.use('/api', routes);
app.use(notFound);
app.use(errorHandler);

const server = http.createServer(app);
initSocket(server);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  server.listen(PORT, () => console.log(`🚀 BlueAttend API on http://localhost:${PORT}`));
});