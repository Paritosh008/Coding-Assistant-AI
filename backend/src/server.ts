import "./config/env.js";

import express from "express";
import cors from "cors";
import codeRoutes from "./routes/code.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    success: true,
    message: "CodePilot AI backend is running",
  });
});

app.use("/api/code", codeRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.logg(`CodePilot AI backend running on port ${PORT}`);
});
