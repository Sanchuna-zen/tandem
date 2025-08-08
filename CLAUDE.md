# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server (http://localhost:3000)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Architecture Overview

This is a Next.js 15 application using the App Router with TypeScript and Tailwind CSS. The project is built on shadcn/ui components with Radix UI primitives.

**Key Technologies:**
- Next.js 15 with App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui component library
- Radix UI primitives
- Supabase for backend services
- next-themes for theme switching

**Project Structure:**
- `src/app/` - App Router pages and layouts
- `src/components/ui/` - shadcn/ui components
- `src/lib/utils.ts` - Utility functions (cn helper for Tailwind classes)
- `src/hooks/` - Custom React hooks
- `components.json` - shadcn/ui configuration

**Import Aliases:**
- `@/components` - src/components
- `@/lib` - src/lib
- `@/hooks` - src/hooks
- `@/utils` - src/lib/utils

**Styling Approach:**
- Uses Tailwind CSS with CSS variables for theming
- shadcn/ui components follow the "new-york" style variant
- Theme provider supports system/dark/light modes
- cn() utility function combines clsx and tailwind-merge

**Component Conventions:**
- UI components are in `src/components/ui/`
- All components use TypeScript
- shadcn/ui components use Radix UI primitives
- Forms use react-hook-form with zod validation