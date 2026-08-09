import dotenv from "dotenv";

dotenv.config();

if (!process.env.OPENAI_API_KEY) {
  throw new Error(
    "OPENAI_API_KEY is missing. Check backend/.env"
  );
}

export const env = {
  port: Number(process.env.PORT) || 5000,
  openaiApiKey: process.env.OPENAI_API_KEY,
};