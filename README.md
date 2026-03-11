# Project Recommender

AI-powered project recommender backend: users ask in natural language and the API converts queries to MongoDB filters using **Google Gemini**, then returns matching real estate projects.

## Tech Stack

- **NestJS** (latest) + TypeScript
- **MongoDB** with Mongoose
- **Google Gemini API** for natural language → MongoDB filter
- **@nestjs/config** for environment variables (loads `.env`)

## Requirements

- **Node.js** >= 18
- MongoDB instance
- [Gemini API key](https://aistudio.google.com/app/apikey)

## Setup

1. **Install dependencies**

```bash
yarn install
```

2. **Environment variables**

Copy the example env and set your values:

```bash
cp .env.example .env
```

Edit `.env`:

- `GEMINI_API_KEY` – from [Google AI Studio](https://aistudio.google.com/app/apikey)
- `MONGO_URI` – e.g. `mongodb://localhost:27017/projects`
- `PORT` (optional) – default `3000`

3. **Run**

```bash
# Development (watch)
yarn start:dev

# Production build + run
yarn build && yarn start:prod
```

## API

### POST `/projects/search`

Accepts a natural language query and returns matching projects.

**Request**

```json
{
  "query": "Suggest projects in Gurgaon with rooftop swimming pool under 2 crore"
}
```

**Response**

```json
{
  "projects": [
    {
      "name": "DLF Crest",
      "price": 19000000,
      "city": "Gurgaon",
      "address": "...",
      "displayAddress": "..."
    }
  ]
}
```

Flow: **query** → **Gemini** (NL → MongoDB filter JSON) → **MongoDB** → **projects** (name, price, city, address).

## Project Structure

```
src/
├── project/
│   ├── project.controller.ts   # POST /projects/search
│   ├── project.service.ts      # Orchestrates AI + DB
│   ├── project.schema.ts       # Mongoose schema (projects collection)
│   ├── project.module.ts
│   └── dto/
│       ├── search-query.dto.ts
│       └── project-response.dto.ts
├── ai/
│   ├── ai.service.ts           # Gemini API: NL → MongoDB filter
│   └── ai.module.ts
├── database/
│   └── database.module.ts      # MongoDB connection
├── common/
│   └── filters/
│       └── http-exception.filter.ts  # Global error format
├── app.module.ts
└── main.ts
```

## Error Handling

- **Validation**: Invalid or missing `query` → `400` with validation messages.
- **Gemini**: API/network or invalid JSON from model → `400` or `503` with a clear message.
- **Other errors**: Logged and returned as `500` with a generic message.

## Compile and run

```bash
# Development
yarn start:dev

# Build
yarn build

# Production
yarn start:prod
```

## Run tests

```bash
yarn test
yarn test:e2e
yarn test:cov
```

## License

UNLICENSED (private).
