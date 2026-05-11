import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';
import { notFound } from './middleware/notFound';

const app: Application = express();

app.use(helmet());
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));


app.get('/health', (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});//// Health check for UptimeRobot to keep Render warm




app.use(notFound);
app.use(errorHandler);

export default app;