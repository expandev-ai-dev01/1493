# Catálogo de Bolos - Backend API

Backend API for the digital bakery catalog application.

## Features

- RESTful API architecture
- TypeScript for type safety
- Express.js framework
- In-memory data storage (no database)
- Comprehensive error handling
- Request validation with Zod
- CORS support for frontend integration

## Project Structure

```
src/
├── api/                    # API controllers
│   └── v1/                 # API version 1
│       ├── external/       # Public endpoints
│       └── internal/       # Authenticated endpoints
├── routes/                 # Route definitions
│   └── v1/                 # Version 1 routes
├── middleware/             # Express middleware
├── services/               # Business logic
├── utils/                  # Utility functions
├── constants/              # Application constants
├── instances/              # Service instances
├── tests/                  # Global test utilities
├── config/                 # Configuration
└── server.ts               # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Configuration

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

### Testing

```bash
npm test
```

### Linting

```bash
npm run lint
npm run lint:fix
```

## API Documentation

### Base URL

- Development: `http://localhost:3000/api/v1`
- Production: `https://api.yourdomain.com/api/v1`

### Health Check

```
GET /health
```

Returns server health status.

## Architecture

### No Database Policy

This project uses **in-memory storage only** for simplicity:

- All data stored in arrays/objects/Maps
- No persistence between server restarts
- Perfect for frontend-focused projects
- Easy to mock and test

### API Versioning

The API uses URL path versioning:

- `/api/v1/external/*` - Public endpoints
- `/api/v1/internal/*` - Authenticated endpoints

## Development Guidelines

- Follow TypeScript strict mode
- Use Zod for validation
- Implement proper error handling
- Write tests for business logic
- Document complex functions with TSDoc
- Keep controllers thin, services fat

## License

ISC
