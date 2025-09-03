import Router from 'express';
import * as indexController from '../controllers/indexController.js';

export const indexRouter = Router();

indexRouter.get("/{index.html}", indexController.getUsernames);
