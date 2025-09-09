import { Request, Response } from "express";

/**
 * Controller para verificar o status da API.
 */
export const getHealthStatusCTRL = (req: Request, res: Response) => {
    return res.status(200).json({
        status: "OK",
        timestamp: new Date()
    });
};
