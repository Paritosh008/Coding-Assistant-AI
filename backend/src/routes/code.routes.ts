import { Router } from "express";
import { generateCodeController } from "../controllers/code.controller.js";

const router = Router();

router.post("/generate", generateCodeController);

export default router;