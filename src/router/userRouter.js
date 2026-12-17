import express from 'express';
import { createUser, loginUser } from '../controllers/userController.js';

export const userRouter = express.Router();

userRouter.post('/', createUser)
userRouter.post('/login', loginUser)

// userRouter.get('/', )

// Este es nuestro middleware integrado para las rutas de user.