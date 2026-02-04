import express from "express";
import authRouter from "./routes/auth.route.js";
import { errorHandler } from "./utils/errorHandler.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.set("trust proxy", 1);
app.use("/api/v1/auth", authRouter);

app.use("/live", (req, res, next) => {
    res.status(200).json({
        status: "live"
    })
});

app.use(errorHandler);

export default app;