import express from "express";
import {
    listEnvironmentsCTRL,
    createEnvironmentCTRL,
    deleteEnvironmentCTRL,
    getEnvironmentDetailsCTRL,
    updateEnvironmentCTRL
} from "../controllers/environment.controllers";
import schemaValidatorMiddleware from "../middlewares/schemaValidator.middleware";
import { createEnvironmentSchema, updateEnvironmentSchema } from "../../core/schemas/environment.schemas";

const environmentRouter = express.Router();

/**
 * Rotas para gerenciamento de ambientes
 */

environmentRouter.get("/", listEnvironmentsCTRL);
environmentRouter.post("/", schemaValidatorMiddleware(createEnvironmentSchema), createEnvironmentCTRL);
environmentRouter.get("/:id", getEnvironmentDetailsCTRL);
environmentRouter.put("/:id", schemaValidatorMiddleware(updateEnvironmentSchema), updateEnvironmentCTRL);
environmentRouter.delete("/:id", deleteEnvironmentCTRL);

export default environmentRouter;
