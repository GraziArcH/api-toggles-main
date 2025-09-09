import { NextFunction, Request, Response } from "express";
import { Schema } from "joi";
import { GlobalError } from "../../core/errors";

const schemaValidatorMiddleware = (schema: Schema) => async (req: Request, _res: Response, next: NextFunction) => {
    const data = req.method === "GET" ? { ...req.query } : { ...req.body };

    if (req.method === "GET") {
        Object.keys(data).forEach((key) => {
            const value = data[key];
            if (typeof value === "string" && !isNaN(Number(value))) {
                data[key] = Number(value);
            }
        });
    }

    const { error, value } = schema.validate(data, {
        abortEarly: false, // Continue validating all fields
        stripUnknown: true // Remove unknown properties
    });

    if (error) {
        const message = error.details.map((detail) => detail.message).join(", ");
        throw new GlobalError(message, 400);
    }

    req.newInput = value;
    return next();
};

export default schemaValidatorMiddleware;
