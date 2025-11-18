<!-- c0959d22-d719-4f4d-bdd9-428e35893465 78339fbe-baa5-46b0-8c3a-234d4d77eb3c -->
# D&D 5e Loot Generation API

## Overview

Create a REST API that processes natural language descriptions of treasure chests and encounters, returning structured JSON loot payloads based on D&D 5e 2014 rules.

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Hono (lightweight, fast)
- **NLP**: LangChain + OpenAI API
- **Data**: Embedded DMG treasure tables + D&D 5e data package

## Data Source Recommendation

**Recommended approach**: Embed DMG treasure tables directly in code for maximum reliability and consistency. Use `dnd-data` npm package or similar for item catalogs (magic items, consumables). This avoids:

- Web scraping reliability issues
- External API dependencies
- Database setup complexity

The DMG treasure tables (Individual Treasure, Treasure Hoards) are well-defined and can be encoded as data structures. For items, we'll use a package like `dnd-data` or embed SRD item data.

## API Endpoints

### POST `/api/v1/generate-loot`

- Accepts: Natural language prompt in request body
- Returns: JSON payload matching the provided schema
- Uses LangChain + OpenAI to parse prompt and generate loot

### GET `/api/v1/health`

- Returns: API health status

## Project Structure

```
lootgen-api/
├── src/
│   ├── index.ts              # Hono app setup, routes
│   ├── routes/
│   │   ├── generate-loot.ts  # Main loot generation endpoint
│   │   └── health.ts         # Health check endpoint
│   ├── services/
│   │   ├── loot-generator.ts # Core loot generation logic
│   │   └── prompt-parser.ts  # LangChain prompt parsing
│   ├── data/
│   │   ├── dmg-tables.ts     # Embedded DMG treasure tables
│   │   └── items.ts          # Item catalogs (magic items, consumables)
│   └── types/
│       └── loot.ts           # TypeScript types for loot schema
├── package.json
├── tsconfig.json
└── README.md
```

## Implementation Steps

1. **Project Setup**

   - Initialize Node.js project with TypeScript
   - Install dependencies: Hono, LangChain, OpenAI SDK, dnd-data (or similar)
   - Configure TypeScript and build setup

2. **Data Layer**

   - Embed DMG Individual Treasure tables (by level)
   - Embed DMG Treasure Hoard tables (by challenge rating)
   - Create item catalogs for magic items, consumables, gems, art objects
   - Define TypeScript interfaces matching the JSON schema

3. **NLP Integration**

   - Set up LangChain with OpenAI
   - Create prompt template to extract: party size/level, chest size, or encounter details
   - Parse natural language into structured parameters

4. **Loot Generation Logic**

   - Implement treasure table rolling based on party level/CR
   - Currency calculation from tables
   - Gem/art object selection
   - Magic item selection (rarity based on level/CR)
   - Consumable selection
   - Generate consistent loot_id format

5. **API Endpoints**

   - Implement POST `/api/v1/generate-loot` with error handling
   - Implement GET `/api/v1/health`
   - Add request validation and error responses

6. **Testing**

   - Test with provided example prompts
   - Verify JSON schema consistency
   - Validate loot values match D&D 5e expectations

### To-dos

- [ ] Initialize Node.js project with TypeScript, install Hono, LangChain, OpenAI SDK, and D&D 5e data dependencies
- [ ] Define TypeScript interfaces for loot schema (party, context, treasure, loot_id)
- [ ] Embed DMG Individual Treasure and Treasure Hoard tables as data structures
- [ ] Create catalogs for magic items, consumables, gems, and art objects from D&D 5e data
- [ ] Build LangChain prompt parser to extract party info, chest size, or encounter details from natural language
- [ ] Create core loot generation logic that uses DMG tables and item catalogs to generate treasure
- [ ] Implement POST /api/v1/generate-loot and GET /api/v1/health endpoints with Hono
- [ ] Test API with provided example prompts and verify JSON schema consistency