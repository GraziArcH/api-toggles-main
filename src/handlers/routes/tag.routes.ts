import { Router } from "express";
import {
    listTagsCTRL,
    createTagCTRL,
    getTagDetailsCTRL,
    updateTagCTRL,
    deleteTagCTRL
} from "../controllers/tag.controllers";

import { createTagSchema, updateTagSchema } from "../../core/schemas/tag.schemas";
import schemaValidatorMiddleware from "../middlewares/schemaValidator.middleware";

const tagRouter = Router();

/**
 * Rotas para gerenciamento de tags
 */

tagRouter.get("/", listTagsCTRL);
tagRouter.post("/", schemaValidatorMiddleware(createTagSchema), createTagCTRL);
tagRouter.get("/:id", getTagDetailsCTRL);
tagRouter.put("/:id", schemaValidatorMiddleware(updateTagSchema), updateTagCTRL);
tagRouter.delete("/:id", deleteTagCTRL);

export default tagRouter;
