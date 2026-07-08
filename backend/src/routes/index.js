import { Router } from "express";
import healthRoutes from "./health.routes.js";
import trainerRoutes from "./trainer.routes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/trainers", trainerRoutes);

export default router;
