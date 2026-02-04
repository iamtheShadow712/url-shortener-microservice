import { cookieOptions } from "../config/cookieOptions.js";
import userRepository from "../repository/user.repository.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { BadRequestError, NotFoundError, UnauthorizedError } from "../utils/errorHandler.js";
import { generateToken, hashPassword, verifyPassword, verifyToken } from "../utils/helper.js";

export const register = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        throw new BadRequestError("All Fields are required!!!");
    }
    const user = await userRepository.findUserByEmail(email);
    if (user) {
        throw new BadRequestError("Email already taken!!!");
    }
    const hashedPassword = await hashPassword(password);
    const newUser = await userRepository.createUser(username, email, hashedPassword);
    res.status(201).json({
        message: "User Successfully Registered",
        data: newUser
    })
})

export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        throw new BadRequestError("All fields are required!!!")
    }
    const user = await userRepository.findUserByEmail(email);
    if (!user) {
        throw new BadRequestError("Invalid Credentials")
    }
    const isValidPassword = await verifyPassword(password, user.password);
    if (!isValidPassword) {
        throw new BadRequestError("Invalid Credentials")
    }

    const token = generateToken({ id: user._id });
    res.cookie("token", token, cookieOptions);
    res.status(200).json({
        message: "Login Successfull"
    })
})

export const logout = asyncHandler(async (req, res) => {
    res.clearCookie("token", cookieOptions)
    res.status(200).json({
        message: "Logout Successfull"
    })
})

export const authenticate = asyncHandler(async (req, res) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : null;

    if (!token) {
        throw new UnauthorizedError("Access token missing");
    }

    const payload = verifyToken(token);
    if (!payload) {
        throw new UnauthorizedError("Invalid or expired token");
    }

    const user = await userRepository.findUserById(payload.id);
    if (!user) {
        throw new NotFoundError("User not found");
    }

    res.status(200).json({ user });
});
