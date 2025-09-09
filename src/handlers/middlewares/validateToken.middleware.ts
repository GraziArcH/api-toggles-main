import { Request, Response, NextFunction } from "express";
import { ArchFramework } from "versatus-arch-framework/arch-framework";
import { GlobalError } from "../../core/errors";
import jwt from "jsonwebtoken";
import { DecodedToken } from "../../core/interfaces";
import { userFacade } from "@archoffice/domain-infraestructure";

/**
 * Middleware para validar o token de autenticação.
 *
 * Este middleware verifica a validade do token JWT, decodifica-o e valida se o escopo do token é permitido.
 *
 * @param {Request} req - Objeto de requisição do Express.
 * @param {Response} res - Objeto de resposta do Express.
 * @param {NextFunction} next - Função para passar o controle para o próximo middleware.
 * @throws {GlobalError} - Lança um erro global se o token for inválido ou se o escopo não for permitido.
 */
const validateTokenMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // Extrai o token do cabeçalho de autorização da requisição
        const token = req.headers["authorization"]?.split(" ")[1];

        // Verifica se o token foi fornecido, caso contrário lança um erro
        if (!token) {
            throw new GlobalError("Token não fornecido", 401);
        }

        // Valida o token usando uma instância do ArchFramework
        const isValid = await ArchFramework.getTokenInstance().validateToken(token);
        if (!isValid) {
            throw new GlobalError("Token inválido", 401);
        }

        // Decodifica o token para obter os dados contidos nele
        const decodedToken = jwt.decode(token) as DecodedToken;
        console.log("Decoded Token:", decodedToken);

        // Verifica se o token contém o escopo necessário para a API
        if (!decodedToken.scope.includes("api-toggles")) {
            throw new GlobalError("Token não possui escopo necessário", 401);
        }

        const userId = await userFacade.getUserIdByIDPUserId(decodedToken.sub);

        if (!userId.value) {
            throw new GlobalError("ID de usuário não encontrado no PGDB.", 404);
        }

        req.userId = userId.value;

        // Se o token for válido e o escopo estiver correto, passa o controle para o próximo middleware
        next();
    } catch (error) {
        // Lança um GlobalError com uma mensagem genérica
        throw new GlobalError(`Erro ao validar o token de autenticação: ${error.message}`, error.statusCode || 500);
    }
};

export default validateTokenMiddleware;
