# Windfall Backend

REST API server for Windfall application. Built with Node.js, TypeScript, and Fastify.

## Structure

```
server/
├── src/
│   ├── index.ts             # Application entry point
│   ├── routes/              # HTTP route handlers
│   ├── services/            # Business logic
│   ├── models/              # Data models (Prisma schema)
│   ├── middleware/          # HTTP middleware
│   └── db/                  # Database client and queries
├── prisma/                  # Prisma schema and migrations
├── config/                  # Configuration files
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server (with hot reload)
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

## API Endpoints (Planned)

- `POST /api/auth/email` - Initiate email OAuth flow
- `GET /api/cards` - Get user's connected cards
- `POST /api/claims` - Create new claim
- `GET /api/claims` - List user's claims
- `GET /api/claims/:id` - Get claim details
- `POST /api/events` - Report an event (delay, damage, etc.)

## Communication with Python Services

The Node backend calls the Python ML/AI services (OCR, NLP, rules engine) over HTTP (FastAPI). Long-running jobs are handed off via a queue (e.g. BullMQ on Redis).
