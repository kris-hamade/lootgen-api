import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { JsonOutputParser } from "@langchain/core/output_parsers";

export interface ParsedPrompt {
  party: {
    size: number;
    average_level: number;
  };
  context: {
    type: "chest" | "encounter";
    chest_size?: "small" | "medium" | "large";
    encounter?: {
      enemies: Array<{
        cr: number;
        count: number;
        notes?: string;
      }>;
    };
  };
}

const parser = new JsonOutputParser<ParsedPrompt>();

const promptTemplate = ChatPromptTemplate.fromMessages([
  [
    "system",
    `You are a D&D 5e loot generation assistant. Parse the following natural language prompt and extract structured information about the party and loot context.

Extract:
1. Party size (number of adventurers)
2. Party average level
3. Context type: either "chest" (with size: small/medium/large) OR "encounter" (with enemy CRs and counts)

For chest sizes:
- "small" = small treasure chest
- "medium" = medium treasure chest  
- "large" = large treasure chest

For encounters, extract each enemy's CR (challenge rating) and count. CR can be fractional like 0.125 (1/8), 0.25 (1/4), 0.5 (1/2).

Return ONLY valid JSON matching this structure:
{{
  "party": {{
    "size": number,
    "average_level": number
  }},
  "context": {{
    "type": "chest" | "encounter",
    "chest_size": "small" | "medium" | "large" (only if type is "chest"),
    "encounter": {{
      "enemies": [
        {{
          "cr": number,
          "count": number,
          "notes": "optional string"
        }}
      ]
    }} (only if type is "encounter")
  }}
}}

{format_instructions}`,
  ],
  ["human", "{prompt}"],
]);

export class PromptParser {
  private llm: ChatOpenAI;

  constructor(apiKey?: string) {
    this.llm = new ChatOpenAI({
      modelName: "gpt-4o-mini",
      temperature: 0,
      openAIApiKey: apiKey || process.env.OPENAI_API_KEY,
    });
  }

  async parse(prompt: string): Promise<ParsedPrompt> {
    const chain = promptTemplate.pipe(this.llm).pipe(parser);

    try {
      const result = await chain.invoke({
        prompt,
        format_instructions: parser.getFormatInstructions(),
      });

      // Validate and normalize the result
      if (!result.party || !result.context) {
        throw new Error("Invalid parsed result: missing party or context");
      }

      if (!result.party.size || !result.party.average_level) {
        throw new Error("Invalid parsed result: missing party size or level");
      }

      if (result.context.type === "chest" && !result.context.chest_size) {
        throw new Error("Invalid parsed result: chest type missing size");
      }

      if (result.context.type === "encounter" && !result.context.encounter) {
        throw new Error("Invalid parsed result: encounter type missing enemies");
      }

      return result as ParsedPrompt;
    } catch (error) {
      console.error("Error parsing prompt:", error);
      throw new Error(`Failed to parse prompt: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
}

