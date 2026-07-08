import { Router } from "express";
import {
  getTrainer,
  getTrainers,
  patchTrainerStatus,
  postTrainer,
  putTrainer,
} from "../controllers/trainer.controller.js";
import { asyncHandler } from "../utils/async-handler.js";

const router = Router();

router.get("/", asyncHandler(getTrainers));
router.get("/:id", asyncHandler(getTrainer));
router.post("/", asyncHandler(postTrainer));
router.put("/:id", asyncHandler(putTrainer));
router.patch("/:id/status", asyncHandler(patchTrainerStatus));

export default router;
