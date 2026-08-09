# 🚀 CodePilot AI

> **AI-powered coding assistant that converts natural-language prompts into clean, structured, and compilable source code.**

CodePilot AI is a full-stack AI coding assistant built with **Next.js, Node.js, Express, TypeScript, and OpenAI**.

Users can describe what they want to build in natural language—for example:

> "Write a C++ program that performs addition, subtraction, multiplication and division of two numbers."

CodePilot sends the request to the backend, uses an LLM to generate the code, and displays the generated source code and explanation in the frontend.

---

## ✨ Features

### Current Features

* 🤖 Natural-language code generation
* 💻 C++ code generation
* 🦀 Rust support
* 🐍 Python support
* 🟨 JavaScript support
* 🔷 TypeScript support
* 🔌 REST API for code generation
* ⚡ Next.js frontend
* 🚀 Express.js backend
* 🔐 Environment-variable based API key configuration
* 📝 AI-generated code explanation
* 🛡️ Division-by-zero handling in generated examples
* 🔄 Development hot reload with `tsx` and Next.js



# 🏗️ Architecture

```text
                         ┌──────────────────────┐
                         │      User            │
                         │ Natural Language     │
                         │ Prompt               │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │   Next.js Frontend   │
                         │                      │
                         │ Prompt Input         │
                         │ Language Selection   │
                         │ Generated Code       │
                         └──────────┬───────────┘
                                    │
                                    │ HTTP POST
                                    ▼
                         ┌──────────────────────┐
                         │   Express Backend    │
                         │      Port 5000       │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │    Code Service      │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │   OpenAI Provider    │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │     OpenAI API       │
                         │   Code Generation    │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │ Generated Code +     │
                         │ Explanation          │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │   Next.js UI         │
                         │ Display Result       │
                         └──────────────────────┘
```

---

# 📁 Project Structure

```text
CodePilotAI/
│
├── backend/
│   │
│   ├── src/
│   │   ├── server.ts
│   │   │
│   │   ├── config/
│   │   │   └── env.ts
│   │   │
│   │   ├── controllers/
│   │   │   └── code.controller.ts
│   │   │
│   │   ├── services/
│   │   │   └── code.service.ts
│   │   │
│   │   ├── providers/
│   │   │   ├── llm.provider.ts
│   │   │   └── openai.provider.ts
│   │   │
│   │   ├── routes/
│   │   │   └── code.routes.ts
│   │   │
│   │   ├── prompts/
│   │   │
│   │   └── validators/
│   │
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── frontend/
│   │
│   ├── src/
│   │   └── app/
│   │       ├── page.tsx
│   │       ├── layout.tsx
│   │       └── globals.css
│   │
│   ├── public/
│   ├── package.json
│   ├── package-lock.json
│   ├── next.config.ts
│   └── tsconfig.json
│
└── README.md
```

---

# 🛠️ Tech Stack

## Frontend

| Technology    | Purpose             |
| ------------- | ------------------- |
| Next.js       | Frontend framework  |
| React         | UI development      |
| TypeScript    | Type safety         |
| Tailwind CSS  | UI styling          |
| Monaco Editor | Planned code editor |

## Backend

| Technology | Purpose                       |
| ---------- | ----------------------------- |
| Node.js    | Runtime                       |
| Express.js | REST API                      |
| TypeScript | Backend development           |
| OpenAI SDK | AI integration                |
| dotenv     | Environment configuration     |
| tsx        | TypeScript development server |

## Planned Infrastructure

| Technology       | Purpose                      |
| ---------------- | ---------------------------- |
| Docker           | Secure code execution        |
| PostgreSQL       | User/project/history storage |
| Redis            | Caching and job management   |
| JWT/Auth         | Authentication               |
| GitHub Actions   | CI/CD                        |
| Cloud deployment | Production hosting           |

---

# ⚙️ Prerequisites

Make sure you have installed:

* Node.js 22+ recommended
* npm
* Git
* OpenAI API key

Check Node.js:

```bash
node --version
```

Check npm:

```bash
npm --version
```

---

# 🚀 Installation

## 1. Clone the repository

```bash
git clone <your-github-repository-url>
cd CodePilotAI
```

---

# 🔧 Backend Setup

Go to the backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

---

## Configure Environment Variables

Create:

```text
backend/.env
```

Add:

```env
PORT=5000
OPENAI_API_KEY=your_openai_api_key
```

### ⚠️ Security

Never commit `.env` to GitHub.

Your `.gitignore` should contain:

```gitignore
node_modules/
.env
.env.local
dist/
```

---

# ▶️ Start Backend

From:

```text
CodePilotAI/backend
```

run:

```bash
npm run dev
```

Expected output:

```text
CodePilot AI backend running on port 5000
```

---

# 🎨 Frontend Setup

Open another terminal.

From the project root:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Expected output:

```text
▲ Next.js
- Local: http://localhost:3000
✓ Ready
```

Open:

```text
http://localhost:3000
```

---

# 🔍 API Health Check

The backend provides:

```http
GET /health
```

Test:

```bash
curl http://localhost:5000/health
```

Expected:

```json
{
  "success": true,
  "message": "CodePilot AI backend is running"
}
```

---

# 🤖 Code Generation API

## Endpoint

```http
POST /api/code/generate
```

## Request

```json
{
  "language": "cpp",
  "prompt": "Write a C++ program that performs addition, subtraction, multiplication and division of two numbers."
}
```

## Example PowerShell Request

```powershell
$body = @{
    language = "cpp"
    prompt = "Write a C++ program that performs addition, subtraction, multiplication and division of two numbers."
} | ConvertTo-Json

Invoke-RestMethod `
    -Uri "http://localhost:5000/api/code/generate" `
    -Method Post `
    -ContentType "application/json" `
    -Body $body |
    ConvertTo-Json -Depth 10
```

---

# 📤 Example Response

```json
{
  "success": true,
  "data": {
    "language": "cpp",
    "code": "#include <iostream>\n\nint main() {...}",
    "explanation": "This program reads two numbers and performs arithmetic operations."
  }
}
```

---

# 🔄 Request Flow

When a user enters:

```text
Write a C++ program for addition, subtraction,
multiplication and division of two numbers.
```

the request follows:

```text
User
 │
 ▼
Next.js
 │
 │ POST /api/code/generate
 ▼
Express
 │
 ▼
Controller
 │
 ▼
Code Service
 │
 ▼
OpenAI Provider
 │
 ▼
OpenAI API
 │
 ▼
Generated JSON
 │
 ▼
Frontend
 │
 ▼
Code + Explanation
```



# 🐛 Planned AI Debugging

One of the main features planned for CodePilot is automatic debugging.

```text
Generated Code
      │
      ▼
Compile
      │
      ▼
Compiler Error
      │
      ▼
AI Debugger
      │
      ▼
Analyze Error
      │
      ▼
Generate Fix
      │
      ▼
Compile Again
```

Example:

```text
Compiler Error:

error: expected ';' before '}'
```

CodePilot will send the error and source code back to the AI and generate a corrected version.

---

# 📈 Future Architecture

The long-term architecture is:

```text
                       CodePilot AI
                            │
             ┌──────────────┼──────────────┐
             │              │              │
             ▼              ▼              ▼
          Frontend        Backend       Database
          Next.js         Express       PostgreSQL
             │              │
             │              ▼
             │          AI Gateway
             │              │
             │      ┌───────┼────────┐
             │      │       │        │
             │      ▼       ▼        ▼
             │   OpenAI  Gemini  Anthropic
             │
             ▼
        Monaco Editor
             │
             ▼
       Code Execution
             │
             ▼
          Docker
             │
             ▼
       Compile / Run
```

---

# 🗺️ Development Roadmap

## Phase 1 — Foundation

* [x] Create project
* [x] Create backend
* [x] Create frontend
* [x] Configure environment variables
* [x] Configure Express
* [x] Integrate OpenAI
* [x] Create code generation API
* [x] Test C++ generation

## Phase 2 — Developer Experience

* [ ] Monaco Editor
* [ ] Syntax highlighting
* [ ] Copy code button
* [ ] Download code
* [ ] Code formatting
* [ ] Loading states
* [ ] Error handling

## Phase 3 — Code Execution

* [ ] Docker sandbox
* [ ] C++ compiler
* [ ] Rust compiler
* [ ] Python runtime
* [ ] JavaScript runtime
* [ ] Execution timeout
* [ ] Resource limits
* [ ] Network isolation

## Phase 4 — AI Coding Agent

* [ ] Debug code
* [ ] Fix compiler errors
* [ ] Explain code
* [ ] Refactor code
* [ ] Optimize code
* [ ] Generate tests
* [ ] Generate documentation

## Phase 5 — Project Generation

* [ ] Multi-file generation
* [ ] Folder structure generation
* [ ] Project templates
* [ ] File explorer
* [ ] Workspace management

## Phase 6 — Persistence

* [ ] Authentication
* [ ] PostgreSQL
* [ ] User projects
* [ ] Chat history
* [ ] Code history
* [ ] Saved prompts

## Phase 7 — Production

* [ ] Dockerize application
* [ ] CI/CD
* [ ] Monitoring
* [ ] Logging
* [ ] Rate limiting
* [ ] Production deployment

---

# 🎯 Project Goals

The ultimate goal of CodePilot AI is to provide a developer-focused AI environment capable of:

```text
Natural Language
       │
       ▼
Understand Requirement
       │
       ▼
Generate Code
       │
       ▼
Compile Code
       │
       ▼
Run Tests
       │
       ▼
Analyze Errors
       │
       ▼
Automatically Fix
       │
       ▼
Optimize
       │
       ▼
Explain
```

This moves CodePilot from a simple **AI code generator** toward a complete **AI coding agent**.

---

# 👨‍💻 Author

**Paritosh Chaudhary**

Blockchain Developer | Rust | Solidity | AI Engineering

---

# 📄 License

This project is currently intended for learning and development purposes.

Add an appropriate open-source license before public distribution.
