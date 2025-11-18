import { Hono } from "hono";
import { PromptParser } from "../services/prompt-parser.js";
import { LootGenerator } from "../services/loot-generator.js";
import type { GenerateLootRequest } from "../types/loot.js";

const generateLoot = new Hono();

const promptParser = new PromptParser();
const lootGenerator = new LootGenerator();

generateLoot.post("/", async (c) => {
  try {
    const body = await c.req.json<GenerateLootRequest>();

    if (!body.prompt || typeof body.prompt !== "string") {
      return c.json({ error: "Missing or invalid 'prompt' field in request body" }, 400);
    }

    // Parse the natural language prompt
    const parsed = await promptParser.parse(body.prompt);

    // Generate loot based on parsed information
    const loot = lootGenerator.generateLoot(parsed);

    return c.json(loot, 200);
  } catch (error) {
    console.error("Error generating loot:", error);
    return c.json(
      {
        error: "Failed to generate loot",
        message: error instanceof Error ? error.message : String(error),
      },
      500
    );
  }
});

export default generateLoot;

