# Overview

This is a full-stack web application built with React and Express, designed as a solar energy company website. The project showcases solar products and services including solar panel installation, solar water heating, and solar lighting solutions. It features a modern, responsive design with multiple sections covering services, product showcases, company information, technology highlights, and a contact form.

The application uses a monolithic architecture with a React frontend and Express backend, all contained within a single repository structure that supports both development and production environments.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Components**: Extensive use of Radix UI primitives with custom shadcn/ui components
- **Styling**: Tailwind CSS with custom design system including solar-themed colors
- **Build Tool**: Vite for development server and production builds
- **Component Structure**: Modular component architecture with reusable UI components

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Server Setup**: Custom server configuration with middleware for JSON parsing, CORS, and request logging
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage) that can be extended to database backends
- **Development Integration**: Vite middleware integration for development hot reloading
- **Error Handling**: Centralized error handling middleware
- **Static Serving**: Production-ready static file serving

## Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: PostgreSQL with Neon Database serverless driver
- **Schema**: User management schema with username/password authentication
- **Validation**: Zod schema validation integrated with Drizzle
- **Migrations**: Drizzle Kit for database schema migrations

## Authentication & Session Management
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **User Model**: Basic user entity with ID, username, and password fields
- **Storage Interface**: Abstracted user operations (getUser, getUserByUsername, createUser)

## Development & Build System
- **TypeScript Configuration**: Strict TypeScript setup with path mapping for clean imports
- **Module System**: ESM modules throughout the application
- **Build Process**: Separate client and server build processes using Vite and esbuild
- **Development**: Hot reloading with Vite dev server and Express middleware integration
- **Production**: Optimized builds with static asset generation

## Design System
- **Theme**: Solar energy focused design with custom color palette (solar-green, solar-blue, solar-amber)
- **Typography**: Inter font family with multiple weights
- **Components**: Comprehensive UI component library with consistent styling
- **Responsive**: Mobile-first responsive design with Tailwind breakpoints
- **Accessibility**: Radix UI primitives provide built-in accessibility features

# External Dependencies

## Database & Storage
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database operations and schema management
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI & Frontend Libraries
- **Radix UI**: Comprehensive set of low-level UI primitives for complex components
- **TanStack React Query**: Server state management and caching
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Modern icon library
- **class-variance-authority**: Type-safe CSS class composition
- **Wouter**: Lightweight client-side routing

## Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

## Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx & tailwind-merge**: Conditional CSS class composition
- **nanoid**: Unique ID generation
- **zod**: Runtime type validation and schema validation

## External Services Integration
- **Unsplash & Pixabay**: External image services for hero backgrounds and product images
- **Google Fonts**: Web font loading for typography
- **Replit Integration**: Development environment specific tooling and error overlays

# Recent Changes
- December 1, 2025: Added admin functionality for uploading product photos/descriptions and "Why Choose Solar Energy" content (photos and videos)
  - Created Product and SolarContent interfaces in schema
  - Implemented file-based JSON persistence for products and solar content
  - Added multer file upload support for product images and solar media
  - Created comprehensive admin page with tabs for Quote Requests, Products, and Why Solar content
  - Updated product showcase to display dynamic content from admin uploads
  - Created Why Choose Solar section with photo/video display support
- November 29, 2025: Project setup and website running successfully