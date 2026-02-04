import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import CONFIG from "../config/env.config.js";

export const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword
}

export const verifyPassword = async (password, hashedPassword) => {
    return bcrypt.compare(password, hashedPassword);
}

export const generateToken = (payload, secret, options) => {
    return jwt.sign(payload, CONFIG.TOKEN_SECRET, { expiresIn: "2d" })
}

export const verifyToken = (token) => {
    return jwt.verify(token, CONFIG.TOKEN_SECRET)
}