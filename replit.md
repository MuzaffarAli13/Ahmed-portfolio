# Ahmed ur Rehman Portfolio Website

## Overview

This is a modern, performance-focused personal portfolio website for Ahmed ur Rehman, a tech enthusiast specializing in full-stack development and AI engineering. The application is built as a Progressive Web App (PWA) featuring a client-side React frontend with an Express.js backend foundation. The website showcases skills, projects, and provides contact information with smooth animations and professional design.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with Vite**: Modern development setup with fast hot module replacement
- **TypeScript**: Full type safety across the application
- **Client-Side Routing**: Uses Wouter for lightweight routing without server-side rendering
- **Component Architecture**: Modular components with shadcn/ui design system integration
- **Styling**: TailwindCSS with custom design tokens for consistent theming
- **Animations**: Framer Motion for page transitions, hover effects, and smooth interactions
- **State Management**: TanStack Query for server state management

### Backend Architecture
- **Express.js Server**: Lightweight REST API foundation with middleware support
- **Development Integration**: Vite development server integration for seamless development experience
- **Storage Interface**: Abstracted storage layer supporting both in-memory and database implementations
- **Route Registration**: Modular route organization with centralized registration

### Design System
- **Color Scheme**: Primary white/blue theme with colorful accents (cyan, purple, lime)
- **Typography**: Inter and Poppins fonts for modern, readable text
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Responsive Design**: Mobile-first approach with TailwindCSS breakpoints
- **Accessibility**: Proper ARIA labels, keyboard navigation, and focus management

### Performance Optimizations
- **Code Splitting**: Route-based code splitting for optimal loading
- **PWA Features**: Service worker registration and offline capabilities
- **Asset Optimization**: Image lazy loading and optimized asset delivery
- **Smooth Scrolling**: Custom Lenis-like implementation for enhanced user experience

### Data Architecture
- **Skills Data**: Structured skill information with categories, proficiency levels, and descriptions
- **Projects Data**: Portfolio projects with metadata, tags, and external links
- **Static Content**: Component-based content management for easy updates

## External Dependencies

### Core Framework Dependencies
- **@vitejs/plugin-react**: React plugin for Vite development server
- **express**: Node.js web application framework
- **typescript**: Type checking and compilation

### UI and Styling Dependencies
- **tailwindcss**: Utility-first CSS framework
- **@radix-ui/react-***: Accessible UI primitives for components
- **framer-motion**: Animation library for React
- **lucide-react**: Icon library for consistent iconography
- **class-variance-authority**: Utility for managing component variants

### Database and ORM
- **drizzle-orm**: TypeScript ORM for database operations
- **@neondatabase/serverless**: Serverless PostgreSQL database adapter
- **drizzle-kit**: Database migration and management tools

### State Management and Networking
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight client-side routing library

### Development and Build Tools
- **vite**: Build tool and development server
- **esbuild**: JavaScript bundler for production builds
- **tsx**: TypeScript execution environment
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development debugging tools

### PWA and Performance
- **vite-plugin-pwa**: Progressive Web App features and service worker generation
- Service worker registration for offline functionality and caching