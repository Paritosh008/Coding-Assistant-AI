import { Request, Response } from "express";
import { generateCode } from "../services/code.service.js";

export async function generateCodeController(
  req: Request,
  res: Response
) {
  try {
    const { language, prompt } = req.body;

    if (!language || !prompt) {
      return res.status(400).json({
        success: false,
        error: "language and prompt are required",
      });
    }

    const result = await generateCode(language, prompt);

    return res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      error: "Code generation failed",
    });
  }
}