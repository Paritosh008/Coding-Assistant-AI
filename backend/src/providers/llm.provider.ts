export interface GenerateCodeRequest {
  language: string;
  prompt: string;
}

export interface GenerateCodeResponse {
  language: string;
  code: string;
  explanation: string;
}

export interface LLMProvider {
  generateCode(
    request: GenerateCodeRequest
  ): Promise<GenerateCodeResponse>;
}