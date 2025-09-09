import { Router } from "express";
import swaggerUi from "swagger-ui-express";
import { getHealthStatusCTRL } from "../controllers/util.controllers";
import * as YAML from "yaml";
import * as fs from "fs";
import * as path from "path";

const router = Router();

/**
 * Rotas para utilitários
 */

// Parse the swagger.yml file
const swaggerFile = fs.readFileSync(path.resolve(__dirname, "../../../swagger.yml"), "utf8");
const swaggerDocument = YAML.parse(swaggerFile);

// Swagger UI route - no authentication required
router.use("/docs", swaggerUi.serve);
router.get("/docs", swaggerUi.setup(swaggerDocument));

// Health check route
router.get("/health", getHealthStatusCTRL);

export default router;
