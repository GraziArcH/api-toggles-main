import { JwtPayload } from "jsonwebtoken";
import { Request } from "express";

declare global {
    namespace Express {
        interface Request {
            baseSchema: object;
            decoded: string | JwtPayload;
            newInput: object;
            userId: number;
        }
    }
}

export {};
