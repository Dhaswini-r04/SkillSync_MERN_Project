import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { setServers } from "node:dns";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";

setServers(["8.8.8.8", "1.1.1.1"]);
dotenv.config();

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", message: "SkillSync API is running." }));
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "An unexpected server error occurred." });
});

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`SkillSync API listening on port ${PORT}`)))
  .catch(error => {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  });
