import { OpenAIProvider } from "../providers/openai.provider.js";

const llmProvider = new OpenAIProvider();

export async function generateCode(
  language: string,
  prompt: string
) {
  return llmProvider.generateCode({
    language,
    prompt,
  });
}