import express from 'express';
import { authenticate, login, logout, register } from '../controllers/auth.controller.js';
import { requireServiceAuth } from '../middleware/auth.middleware.js';

const authRouter = express.Router();


authRouter.post("/register", register)
authRouter.post("/login", login)
authRouter.post("/logout", logout);
authRouter.post("/authenticate", requireServiceAuth, authenticate);


export default authRouter;