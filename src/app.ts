import express, { type Express, type Request, type Response } from 'express';
import cors from 'cors';
import hpp from 'hpp';
import logger from 'morgan';
import helmet from 'helmet';
import cookiesParser from 'cookie-parser';
import { corsOpt } from './config/index.ts';
import path from 'node:path';
import { errorHandler } from '#middleware/errorHandler';
import router from '#router/index';

const app: Express = express();
app.disable('x-powered-by');
app.use(
  helmet({
    xPoweredBy: false,
  }),
);
app.use(cors(corsOpt));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookiesParser());
app.use(hpp());
app.use(logger('dev'));

app.use('/', express.static(path.join(import.meta.dirname, 'public')));


app.use("/api/v1/crm",router);
app.use(errorHandler);

app.get('/', (_req: Request, res: Response) => {
  res.send('hello');
});

export default app;
