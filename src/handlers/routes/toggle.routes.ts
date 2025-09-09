import { Router } from "express";
import {
    listTogglesCTRL,
    createToggleCTRL,
    getToggleDetailsCTRL,
    getToggleByNameCTRL,
    deleteToggleCTRL,
    createToggleVersionCTRL,
    getToggleValueCTRL,
    getToggleValueDetailsCTRL,
    setToggleValueCTRL,
    deactivateToggleValueCTRL,
    evaluateToggleCTRL,
    getToggleHistoryCTRL,
    getActiveTogglesCTRL
} from "../controllers/toggle.controllers";
import schemaValidatorMiddleware from "../middlewares/schemaValidator.middleware";
import {
    createToggleSchema,
    createToggleVersionSchema,
    setToggleValueSchema,
    getToggleValueSchema,
    evaluateToggleSchema,
    toggleHistorySchema,
    getActiveTogglesSchema,
    deactivateToggleValueSchema
} from "../../core/schemas/toggle.schemas";

const toggleRouter = Router();

/**
 * Toggle management routes
 */
toggleRouter.get("/", listTogglesCTRL);
toggleRouter.post("/", schemaValidatorMiddleware(createToggleSchema), createToggleCTRL);

/**
 * Fixed routes (must come before parameter routes)
 */
toggleRouter.get("/active", schemaValidatorMiddleware(getActiveTogglesSchema), getActiveTogglesCTRL);
toggleRouter.get("/history", schemaValidatorMiddleware(toggleHistorySchema), getToggleHistoryCTRL);
toggleRouter.get("/evaluate", schemaValidatorMiddleware(evaluateToggleSchema), evaluateToggleCTRL);
toggleRouter.get("/value", schemaValidatorMiddleware(getToggleValueSchema), getToggleValueCTRL);
toggleRouter.get("/name/:name", getToggleByNameCTRL);

/**
 * Toggle management routes with parameters
 */
toggleRouter.get("/:id", getToggleDetailsCTRL);
toggleRouter.delete("/:id", deleteToggleCTRL);

/**
 * Toggle version routes
 */
toggleRouter.post("/versions", schemaValidatorMiddleware(createToggleVersionSchema), createToggleVersionCTRL);

/**
 * Toggle value routes
 */
toggleRouter.get("/value/details", schemaValidatorMiddleware(getToggleValueSchema), getToggleValueDetailsCTRL);
toggleRouter.post("/value", schemaValidatorMiddleware(setToggleValueSchema), setToggleValueCTRL);
toggleRouter.post(
    "/value/deactivate",
    schemaValidatorMiddleware(deactivateToggleValueSchema),
    deactivateToggleValueCTRL
);

export default toggleRouter;
