"use client";

import { useState } from "react";

interface GeneratedCode {
  language: string;
  code: string;
  explanation: string;
}

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState("cpp");
  const [result, setResult] = useState<GeneratedCode | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateCode() {
    if (!prompt.trim()) {
      setError("Please describe what you want to build.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        "http://localhost:5000/api/code/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            language,
            prompt,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Code generation failed");
      }

      setResult(data.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold mb-2">
          Paritosh Coding Assistant!
        </h1>

        <p className="text-slate-400 mb-8">
          AI-powered coding assistant
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

          <label className="block mb-2 font-medium">
            Programming Language
          </label>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 mb-6 w-full"
          >
            <option value="cpp">C++</option>
            <option value="rust">Rust</option>
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="python">Python</option>
          </select>

          <label className="block mb-2 font-medium">
            What do you want to build?
          </label>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Example: Write a C++ program for addition, subtraction, multiplication and division of two numbers."
            className="w-full h-40 bg-slate-800 border border-slate-700 rounded-lg p-4 outline-none focus:border-blue-500"
          />

          <button
            onClick={generateCode}
            disabled={loading}
            className="mt-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 px-6 py-3 rounded-lg font-medium"
          >
            {loading ? "Generating..." : "Generate Code"}
          </button>

          {error && (
            <div className="mt-4 bg-red-900/30 border border-red-800 text-red-300 p-4 rounded-lg">
              {error}
            </div>
          )}

        </div>

        {result && (
          <div className="mt-8">

            <h2 className="text-2xl font-semibold mb-4">
              Generated Code
            </h2>

            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">

              <div className="flex justify-between items-center px-4 py-3 border-b border-slate-800">
                <span className="text-sm text-slate-400">
                  {result.language}
                </span>
              </div>

              <pre className="p-6 overflow-x-auto text-sm">
                <code>{result.code}</code>
              </pre>

            </div>

            <div className="mt-6 bg-slate-900 border border-slate-800 rounded-xl p-6">

              <h2 className="text-xl font-semibold mb-3">
                Explanation
              </h2>

              <p className="text-slate-300">
                {result.explanation}
              </p>

            </div>

          </div>
        )}

      </div>
    </main>
  );
}