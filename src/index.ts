import "dotenv/config";
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import health from "./routes/health.js";
import generateLoot from "./routes/generate-loot.js";

const app = new Hono();

// Health check endpoint
app.route("/api/v1/health", health);

// Loot generation endpoint
app.route("/api/v1/generate-loot", generateLoot);

// Root endpoint
app.get("/", (c) => {
  return c.json({
    message: "D&D 5e Loot Generation API",
    version: "1.0.0",
    endpoints: {
      health: "/api/v1/health",
      generateLoot: "POST /api/v1/generate-loot",
    },
  });
});

const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;

console.log(`Server is running on port ${port}`);

serve({
  fetch: app.fetch,
  port,
});

