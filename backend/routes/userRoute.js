import express from 'express';
import { signUpUser, loginUser } from '../controllers/userController.js';
export const userRouter = express.Router();

userRouter.post('/signup', signUpUser );
userRouter.post('/login', loginUser );