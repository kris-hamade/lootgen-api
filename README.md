# lootgen-api

D&D 5e Loot Generation API - A REST API that processes natural language descriptions of treasure chests and encounters, returning structured JSON loot payloads based on D&D 5e 2014 rules.

## Features

- Natural language processing using LangChain and OpenAI
- D&D 5e 2014 compliant loot generation
- Supports treasure chests (small, medium, large) and encounter-based loot
- Uses DMG treasure tables for accurate loot generation
- Consistent JSON payload structure

## Prerequisites

- Node.js 18+ 
- OpenAI API key

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```
OPENAI_API_KEY=your_openai_api_key_here
PORT=3000
```

3. Build the project:
```bash
npm run build
```

## Usage

### Development

Run the development server with hot reload:
```bash
npm run dev
```

### Production

Build and run:
```bash
npm run build
npm start
```

## API Endpoints

### GET `/api/v1/health`

Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "lootgen-api",
  "version": "1.0.0"
}
```

### POST `/api/v1/generate-loot`

Generate loot based on a natural language prompt.

**Request Body:**
```json
{
  "prompt": "6 Level 5 adventurers 1 small treasure chest"
}
```

**Response:**
```json
{
  "party": {
    "size": 6,
    "average_level": 5
  },
  "context": {
    "type": "chest",
    "chest_size": "small"
  },
  "treasure": {
    "currency": {
      "cp": 0,
      "sp": 85,
      "gp": 120,
      "pp": 0
    },
    "gems": [...],
    "art": [...],
    "consumables": [...],
    "magic_items": [...],
    "mundane_items": [...]
  },
  "loot_id": "6xL5_small_chest_v1"
}
```

## Example Prompts

- `"6 Level 5 adventurers 1 small treasure chest"`
- `"6 Level 5 adventurers 1 Medium treasure chest"`
- `"6 Level 5 adventurers 1 Large treasure chest"`
- `"6 Level 5 adventurers killed 4 1/8CR enemies, 2 CR 1 Enemies, and a CR 5 enemy"`

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Hono
- **NLP**: LangChain + OpenAI
- **Language**: TypeScript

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

## License

ISC
