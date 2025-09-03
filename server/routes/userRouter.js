import Router from 'express';
import * as userController from '../controllers/userController.js';

export const userRouter = Router();

userRouter.get('/new', userController.createUsernameGet);

userRouter.post('/new', userController.createUsernamePost);

userRouter.get('/:id', userController.getUser);