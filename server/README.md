# Windfall Go Backend

REST API server for Windfall application.

## Structure

```
server/
├── cmd/
│   └── api/
│       └── main.go          # Application entry point
├── internal/
│   ├── handlers/            # HTTP handlers
│   ├── services/            # Business logic
│   ├── models/              # Data models
│   ├── middleware/          # HTTP middleware
│   └── database/            # Database connection and queries
├── pkg/
│   └── utils/               # Shared utilities
├── config/                  # Configuration files
└── go.mod
```

## Getting Started

```bash
# Initialize Go module
go mod init windfall/server

# Install dependencies
go get -u github.com/gin-gonic/gin
go get -u gorm.io/gorm
go get -u gorm.io/driver/postgres

# Run server
go run cmd/api/main.go
```

## API Endpoints (Planned)

- `POST /api/auth/email` - Initiate email OAuth flow
- `GET /api/cards` - Get user's connected cards
- `POST /api/claims` - Create new claim
- `GET /api/claims` - List user's claims
- `GET /api/claims/:id` - Get claim details
- `POST /api/events` - Report an event (delay, damage, etc.)
