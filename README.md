# News Detail UI

A modular, high-performance news detail UI built with Next.js (App Router), focusing on clean architecture, DRY principles, and comprehensive testing.

## Features

- **Modular Components**: Each element (Header, Footer, Article, Sidebar, etc.) is its own component with isolated CSS Modules.
- **Configurable API**: Uses environment variables for API endpoints.
- **Responsive Design**: Designed to work seamlessly on Mobile and Desktop.
- **Unit Testing**: Powered by Vitest and React Testing Library.

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

### Environment Configuration

- `.env.local`: For local development API URL (default: `http://localhost:8080/api`).
- `.env.production`: For production API URL.

### Testing

```bash
# Run tests
npm run test

# Run tests once
npm run test -- --run
```

## Project Structure

- `src/components`: UI components.
- `src/services`: Data fetching logic.
- `src/types`: TypeScript definitions.
- `src/app`: Routing and page layouts.
