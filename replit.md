# Overview

NIDAN AI is an AI-powered preliminary diagnostic healthcare system designed to make healthcare accessible and affordable. The application provides health screening capabilities across multiple domains including eye health, posture analysis, skin conditions, and mental health assessments. Users can upload files, record symptoms, and receive AI-generated health reports with risk assessments and recommendations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client application is built using React with TypeScript and follows a component-based architecture:

- **UI Framework**: React 18 with TypeScript, using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: TanStack Query for server state management and local React state for UI state
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Animations**: Framer Motion for smooth transitions and animations

The application structure follows a page-based routing pattern with shared components organized into logical groups (UI, layout, health-specific components).

## Backend Architecture

The server follows a REST API architecture using Express.js:

- **Runtime**: Node.js with TypeScript using ESM modules
- **Web Framework**: Express.js with middleware for JSON parsing, logging, and error handling
- **API Design**: RESTful endpoints for authentication, health analysis, and report management
- **Storage**: In-memory storage implementation with interface abstraction for future database integration
- **Schema Validation**: Zod schemas shared between client and server for type safety

The server implements a layered architecture with separate concerns for routing, storage, and business logic.

## Data Storage Solutions

Currently implements an in-memory storage system with a well-defined interface:

- **Current Implementation**: MemStorage class with in-memory Maps for users and health reports
- **Database Ready**: Drizzle ORM configured for PostgreSQL with complete schema definitions
- **Schema Design**: Normalized tables for users and health reports with JSON fields for flexible data storage
- **Migration Support**: Drizzle Kit configured for database migrations

The storage layer uses an interface-based design allowing easy swapping between implementations.

## Authentication and Authorization

Basic authentication system using email/password:

- **Registration/Login**: Standard email/password authentication with validation
- **Client-Side Auth**: AuthService class managing user state and localStorage persistence
- **Session Management**: User data stored in localStorage for persistence across sessions
- **Protection**: Route-level authentication checks redirecting unauthenticated users

Note: Currently implements basic password storage without hashing - production would require proper password hashing and session management.

# External Dependencies

## Database Infrastructure

- **Neon Database**: PostgreSQL serverless database service for production data storage
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **Connection Pooling**: @neondatabase/serverless for optimized database connections

## UI and Design System

- **Radix UI**: Comprehensive set of accessible, unstyled UI components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind
- **Lucide React**: Icon library for consistent iconography

## Development and Build Tools

- **Vite**: Fast build tool and development server with React plugin
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer

## Additional Libraries

- **React Hook Form**: Efficient form handling with minimal re-renders
- **Zod**: Schema validation for runtime type checking
- **Framer Motion**: Animation library for smooth user interactions
- **Date-fns**: Date manipulation and formatting utilities
- **Wouter**: Lightweight routing library for React

The application is designed with modern web development practices, emphasizing type safety, accessibility, and developer experience while maintaining a clear separation of concerns between frontend and backend systems.