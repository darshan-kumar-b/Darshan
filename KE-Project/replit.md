# Overview

This is a full-stack solar energy marketing website built with React and Express. The application serves as a comprehensive platform for a solar products company (Kanaka Enterprises/SolarTech Solutions), showcasing solar panel installations, solar water heating systems, and solar lighting solutions. It includes customer-facing pages for information and quote requests, plus an administrative dashboard for managing products, content, and customer inquiries.

The application uses a monolithic architecture with a React frontend and Express backend, supporting both development (with hot reloading) and production deployments.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework & Routing**: React 18 with TypeScript, using Wouter for lightweight client-side routing instead of React Router.

**State Management**: TanStack React Query (v5) handles all server state management, data fetching, and cache invalidation. No global state management library (Redux/Zustand) is used.

**UI Component System**: Built on Radix UI primitives with shadcn/ui components. This provides accessible, unstyled base components that are customized with Tailwind CSS. The design system includes a solar energy theme with custom colors (solar-green, solar-blue, solar-amber).

**Styling Approach**: Tailwind CSS with a custom configuration including theme extensions for solar-specific colors and design tokens. CSS variables are used for theming flexibility.

**Build System**: Vite handles all frontend bundling, dev server, and hot module replacement. The setup includes custom plugins for Replit integration and error handling.

**Component Organization**: Page components are separated from reusable UI components. Major sections (Hero, Services, Products, Contact) are modularized into their own components for maintainability.

## Backend Architecture

**Server Framework**: Express.js with TypeScript running in ESM mode. The server includes custom middleware for JSON parsing, CORS handling, and request logging.

**Development vs Production**: In development, Vite middleware is integrated directly into Express for seamless hot reloading. In production, Express serves pre-built static files from the dist directory.

**Storage Strategy**: The application uses a dual-storage approach:
- **File-based storage** (current implementation): JSON files stored in `Hello/server/data/` directory for products, solar content, and quote requests
- **Database-ready interface**: The `IStorage` interface is designed to be swapped with a PostgreSQL implementation using Drizzle ORM

This allows easy migration from file storage to database without changing application logic.

**API Design**: RESTful API endpoints under `/api` namespace with proper HTTP methods (GET, POST, PUT, DELETE). File uploads are handled through Multer middleware with separate storage configurations for different content types.

**Error Handling**: Centralized error middleware catches and formats errors with appropriate HTTP status codes.

## Data Layer

**ORM Configuration**: Drizzle ORM is configured for PostgreSQL with Neon Database serverless driver. Schema definitions use Drizzle's type-safe column definitions.

**Database Schema**: 
- Users table with UUID primary keys and unique username constraints
- Quote requests table tracking customer inquiries with response status
- Schema validation integrated with Zod for runtime type safety

**Current Storage**: File-based JSON storage in development with the structure ready for PostgreSQL migration. The storage interface abstracts the implementation details.

**Validation**: Drizzle-Zod integration generates Zod schemas from database schema definitions, ensuring consistency between database structure and runtime validation.

## File Upload System

**Upload Handling**: Multer configured with disk storage for two content categories:
- Product images: Stored in `Hello/public/uploads/products/`
- Solar content media: Stored in `Hello/public/uploads/solar-content/`

**File Constraints**: 10MB file size limit with validation for image types (jpeg, jpg, png, gif, webp). Unique filenames generated using timestamps and random numbers to prevent collisions.

**Storage Organization**: Uploaded files are organized in subdirectories and served as static assets, with URLs stored in the database/storage layer.

## External Dependencies

**Email Service**: SendGrid integration for sending quote request notifications to administrators and confirmation emails to customers. The service gracefully degrades when API keys are not configured, logging emails instead of failing.

**Image Hosting**: Unsplash is used for placeholder images in the UI. The application is designed to transition to uploaded images through the admin panel.

**Social Media Integration**: Fixed social media links (WhatsApp, Instagram, Facebook) with a sticky sidebar for easy customer contact.

**Database Provider**: Configured for Neon Database (PostgreSQL serverless) but currently using file storage. The DATABASE_URL environment variable controls the connection.

## Development & Build Process

**TypeScript Setup**: Strict TypeScript configuration with path aliases (`@/`, `@shared/`, `@assets/`) for clean imports across the application.

**Module System**: Pure ESM throughout - no CommonJS. This affects how imports and configurations are structured.

**Build Pipeline**:
- Client: Vite builds React app to `dist/public/`
- Server: esbuild bundles Express server to `dist/index.js`
- Both support source maps for debugging

**Development Workflow**: Single command (`npm run dev`) starts both Vite dev server and Express backend with hot reloading for both frontend and backend changes.

**Database Migrations**: Drizzle Kit handles schema migrations with a `db:push` command that applies changes directly to the database.

## Environment Configuration

**Required Environment Variables**:
- `DATABASE_URL`: PostgreSQL connection string (currently optional due to file storage)
- `SENDGRID_API_KEY`: SendGrid API key for email functionality (optional, degrades gracefully)
- `NODE_ENV`: Controls development vs production behavior

**Configuration Files**: Separate configs for Vite, TypeScript, Tailwind, PostCSS, and Drizzle, all using ESM syntax.