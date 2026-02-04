import { SERVICE_TOKENS } from "../config/serviceTokens.js";
import { UnauthorizedError } from "../utils/errorHandler.js";

export const requireServiceAuth = (req, _, next) => {
    try {
        const token = req.headers["x-service-token"];
        const serviceName = req.headers["x-service-name"];
        if (!serviceName || !token) {
            throw new UnauthorizedError("Service credentials missing");
        }
        const validToken = SERVICE_TOKENS[serviceName];
        if (!validToken || validToken !== token) {
            throw new UnauthorizedError("Unauthorized service");
        }
        req.service = serviceName;
        next();
    } catch (err) {
        next(err);
    }
};