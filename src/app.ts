import "express-async-errors";
import express from "express";
import dotenv from "dotenv";
import { Request, Response, NextFunction } from "express";
import { GlobalError } from "./core/errors";
import router from "./handlers/routes";
import errorHandler from "./handlers/middlewares/errorHandler.middleware";
import { getEnvVariables } from "./core/configuration/ensure-envs";

dotenv.config();

const port = process.env.API_TOGGLES_PORT;

const app = express();

// Desativa o cabeçalho "x-powered-by" para aumentar a segurança
app.disable("x-powered-by");

// Configura o middleware para processar JSON
app.use(express.json());

app.use((err: SyntaxError | Error, _req: Request, _res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError) {
        throw new GlobalError("JSON inválido no corpo da requisição", 400);
    }
    next();
});

app.use((req, res, next) => {
    console.log(`Received ${req.method} request for ${req.originalUrl}`);
    next();
});

// Adiciona as rotas definidas na aplicação
app.use(router);

// Adiciona o middleware de tratamento de erros
app.use(errorHandler);

// Inicia o servidor
app.listen(port, async () => {
    await getEnvVariables();
    console.log("A API de toggles foi iniciada com sucesso");
});
