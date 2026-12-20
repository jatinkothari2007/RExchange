import type { Request, Response } from 'express';
import { createApp } from '../src/app';

const app = createApp();

export default (req: Request, res: Response) => {
  req.url = (req.url || '/').replace(/^\/api(?=\/|$)/, '') || '/';
  return app(req, res);
};
