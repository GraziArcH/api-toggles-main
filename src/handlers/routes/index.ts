import { Router } from "express";
import toggleRouter from "./toggle.routes";
import environmentRouter from "./environment.routes";
import tagRouter from "./tag.routes";
import utilRouter from "./util.routes";
import validateTokenMiddleware from "../middlewares/validateToken.middleware";

const router = Router();

// Public routes (no authentication required)
router.use("/docs", utilRouter);
router.use("/health", utilRouter);

// Protected routes (require authentication)
router.use(validateTokenMiddleware);
router.use("/toggles", toggleRouter);
router.use("/environments", environmentRouter);
router.use("/tags", tagRouter);

export default router;
