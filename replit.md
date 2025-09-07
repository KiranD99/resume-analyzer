# Overview

The Resume Analyzer is a full-stack web application that provides AI-powered resume analysis capabilities. Users can upload PDF resumes to receive detailed feedback, ratings, and upskilling recommendations. The application features a modern React frontend with a Node.js/Express backend, utilizing Google's Gemini AI for intelligent resume parsing and analysis.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client-side application is built using **React with TypeScript** and modern development practices:

- **Build System**: Vite for fast development and optimized production builds
- **UI Framework**: Shadcn/UI components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **File Structure**: Organized with clear separation between components, pages, hooks, and utilities

The frontend follows a component-based architecture with reusable UI components, custom hooks for business logic, and a clean separation of concerns.

## Backend Architecture

The server-side application uses **Node.js with Express** in an ESM (ES Modules) setup:

- **API Design**: RESTful API with clear endpoint structure
- **File Upload**: Multer middleware for handling PDF file uploads with validation
- **Database Access**: Drizzle ORM for type-safe database operations
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Logging**: Custom request/response logging middleware
- **Development**: Hot reload support with Vite integration

The backend follows a modular structure with separate concerns for routing, database operations, and external service integrations.

## Data Storage

**PostgreSQL** database with **Drizzle ORM** for schema management:

- **Schema Definition**: Type-safe schema definitions using Drizzle
- **Migration System**: Drizzle Kit for database migrations
- **Connection**: Neon Database serverless PostgreSQL with connection pooling
- **Data Structure**: JSONB columns for flexible storage of complex analysis data

The database schema supports storing complete resume analysis results including personal information, skills, work experience, and AI-generated feedback.

## AI Integration

**Google Gemini AI** integration for resume analysis:

- **Text Extraction**: PDF parsing to extract raw text content
- **Structured Analysis**: AI-powered extraction of personal details, skills, experience, and education
- **Intelligent Feedback**: Automated rating system and improvement recommendations
- **Upskilling Suggestions**: AI-generated skill recommendations based on profile analysis
- **JSON Response**: Structured output format for consistent data handling

## Authentication and Security

- **File Validation**: Strict PDF file type and size validation
- **Input Sanitization**: Proper validation of uploaded content
- **Error Boundaries**: Graceful error handling for failed uploads or AI processing
- **CORS Configuration**: Proper cross-origin request handling

# External Dependencies

## Core Technologies
- **Neon Database**: Serverless PostgreSQL hosting
- **Google Gemini AI**: Large language model for resume analysis
- **Shadcn/UI**: Component library built on Radix UI
- **Drizzle ORM**: Type-safe database toolkit

## Development Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Type safety across the entire application
- **TanStack Query**: Server state management and caching
- **Tailwind CSS**: Utility-first CSS framework

## File Processing
- **Multer**: Multipart form data handling for file uploads
- **PDF Parser**: Text extraction from PDF documents (placeholder implementation)

## UI Components
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon library
- **React Hook Form**: Form state management and validation
- **Wouter**: Lightweight routing solution