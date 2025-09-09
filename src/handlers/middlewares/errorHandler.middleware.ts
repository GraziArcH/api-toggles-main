import { GlobalError } from "../../core/errors";
import { NextFunction, Request, Response } from "express";
import { logInstance } from "../../core/framework";

/**
 * Middleware de tratamento de erros para a aplicação.
 *
 * @param {Error} err - O erro que ocorreu.
 * @param {Request} req - O objeto de solicitação HTTP.
 * @param {Response} res - O objeto de resposta HTTP.
 * @param {NextFunction} _ - A próxima função de middleware.
 * @returns {Response} A resposta HTTP com o status e a mensagem de erro apropriados.
 */
const errorHandler = (
    err: Error,

    req: Request,
    res: Response,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _: NextFunction
) => {
    // Verifica se o erro é uma instância de GlobalError
    if (err instanceof GlobalError) {
        // Loga o erro diretamente se a propriedade error não estiver presente
        logInstance.setError(err, err.message);

        // Retorna a resposta com o status code e a mensagem de erro
        return res.status(err.statusCode).json({
            sucess: false,
            message: err.message
        });
    }

    // Tratamento genérico de erro
    if (err.message) {
        // Loga o erro com a mensagem se disponível
        logInstance.setError(err, err.message);
    } else {
        // Loga o erro com uma mensagem genérica
        logInstance.setError(err, "Internal server error");
    }

    // Retorna uma resposta com status 500 para erros internos do servidor
    console.log("Error:", err);
    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};

export default errorHandler;
