import OpenAI from "openai";
import { env } from "../config/env.js";
import {
  GenerateCodeRequest,
  GenerateCodeResponse,
  LLMProvider,
} from "./llm.provider.js";

export class OpenAIProvider implements LLMProvider {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({
      apiKey: env.openaiApiKey,
    });
  }

  async generateCode(
    request: GenerateCodeRequest
  ): Promise<GenerateCodeResponse> {
    const response = await this.client.responses.create({
      model: "gpt-5.6",
      input: [
        {
          role: "system",
          content: `
You are CodePilot AI, an expert programming assistant.

Generate correct, clean and compilable code.

Return ONLY valid JSON:

{
  "language": "string",
  "code": "string",
  "explanation": "string"
}

Do not use Markdown code fences.
          `,
        },
        {
          role: "user",
          content: `
Programming language:
${request.language}

User request:
${request.prompt}
          `,
        },
      ],
    });

    return JSON.parse(response.output_text) as GenerateCodeResponse;
  }
}