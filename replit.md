# Garden Center Website (Gärtnerei Fritz)

## Overview

This is a modern German garden center website built with React and Express.js. The application serves as a comprehensive platform for Gärtnerei Fritz, showcasing their plant inventory, landscaping services, and garden consultation offerings. The site features a botanical-themed design with earth tones and emphasizes sustainability and quality. It includes plant categories, service descriptions, company information, and a contact system with integrated Google Maps and email functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with custom color palette based on forest/botanical theme
- **UI Components**: Radix UI component library with shadcn/ui design system
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **Form Handling**: React Hook Form with Zod validation schemas
- **Typography**: Google Fonts (Averia Serif) for elegant, handcrafted aesthetic

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with JSON responses
- **Data Validation**: Zod schemas for request/response validation
- **Error Handling**: Centralized error middleware with structured error responses

### Database and Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (configured via DATABASE_URL environment variable)
- **Migrations**: Drizzle Kit for schema migrations
- **In-Memory Storage**: Fallback memory storage for development/testing

### Design System
- **Color Scheme**: Forest green primary (#150 60% 25%), sage green secondary, warm earth tones
- **Component Library**: Custom components built on Radix UI primitives
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: Focus management and ARIA compliance through Radix UI

### Development Tools
- **Build System**: Vite for fast development and optimized production builds
- **Type Safety**: Full TypeScript coverage across client, server, and shared code
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)
- **Hot Reload**: Vite HMR for rapid development iteration

## External Dependencies

### Core Runtime Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection for serverless environments
- **drizzle-orm**: Type-safe ORM for database operations and schema management
- **@sendgrid/mail**: Email service integration for contact form submissions
- **@tanstack/react-query**: Server state management and data fetching

### Google Services Integration
- **Google Maps API**: Interactive maps for business location display
- **Google Fonts**: Averia Serif font family served via CDN

### Email Service
- **SendGrid**: Transactional email service for contact form processing
- Requires SENDGRID_API_KEY environment variable for functionality

### UI and Design Libraries
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework with custom design tokens
- **class-variance-authority**: Type-safe variant management for components
- **lucide-react**: Modern icon library for consistent iconography

### Development and Build Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking and enhanced developer experience
- **@replit/vite-plugin-***: Replit-specific development tools and error handling