# CSMS PLN

**Contractor Safety Management System**

## Overview

**CSMS PLN (Contractor Safety Management System)** is an internal web-based application designed to manage **Occupational Health and Safety (K3)** aspects within **PT PLN (Persero)**.
This system ensures that all contractors and vendors comply with K3 standards aligned with **ISO 45001**, supporting the organization’s commitment to achieving **Zero Accident** across all operational units.

> This repository is intended for **internal use only** by authorized PLN and ICON+ teams.

---

## Key Features

The CSMS application digitizes the end-to-end contractor safety workflow through the following stages:

### 1. Risk Assessment

- Definition of work activities
- Risk value calculation
- Job hazard level classification

### 2. Pre-Qualification (PQ)

- Vendor registration
- K3 self-assessment
- Document verification
- CSMS certificate issuance

### 3. Selection

- Work package creation based on contracts
- HSE (Health, Safety, and Environment) plan management

### 4. Work In Progress (WIP)

- Safety performance evaluation during active work
- Enforcement of **Stop Work Authority (SWA)** for safety violations

### 5. Final Evaluation

- Final contractor performance assessment
- KPI realization analysis
- Blacklist and penalty management

---

## Technical Stack

The application is built using a modern and scalable web technology stack:

- **Framework**: Next.js `16.1.1` (App Router)
- **Programming Language**: TypeScript
- **State Management**: Zustand
- **Data Fetching**: TanStack Query v5 (React Query)
- **Styling**: Tailwind CSS v4,
- **Form Handling & Validation**: React Hook Form, Zod
- **Testing**: Vitest, React Testing Library

---

## Project Structure

```
├── app/           # Next.js routes, layouts, and page components
├── components/    # Reusable UI components (Atoms, Molecules, Organisms)
├── features/      # Feature-based business logic modules
├── services/      # API configuration, Axios interceptors, Query Client
├── hooks/         # Custom reusable React hooks
├── lib/           # Shared utilities and configurations
```

---

## Local Development

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Copy the example environment file and configure the required variables:

```bash
cp .env.example .env
```

### 3. Start Development Server

```bash
npm run dev
```

### 4. Run Test Suite

```bash
npm run test
```

---

## Documentation & Code Quality

### Storybook

UI component documentation and preview:

```bash
npm run storybook
```

### Linting & Formatting

- ESLint for code quality enforcement
- Prettier for consistent formatting

### Git Hooks

- Husky & lint-staged are used to run automated checks before commits

---

## Access & Usage Policy

This project is classified as **internal** and intended exclusively for:

- PT PLN (Persero)
- PT Indonesia Comnets Plus (ICON+)

Unauthorized distribution or external usage is strictly prohibited.

---

**Developed by**
PT Indonesia Comnets Plus (ICON+)
