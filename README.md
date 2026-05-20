# NexusProperty — Smart Building Command Center

A premium, production-quality Smart Building and Property Management Dashboard UI styled as a futuristic enterprise IoT control center. Built using Vue 3, Vite, Tailwind CSS, Pinia, TypeScript, and Lucide icons.

## Features

- **Dark Mode first premium aesthetics** with clean harmonious palettes (Google Sans typography, sleek transitions, neon accent touches).
- **Comprehensive Smart Building IoT controls** with real-time analytics, charts (ApexCharts), and equipment status trackers.
- **Enterprise-ready UI Components**:
  - Full-featured Navigation Sidebar (collapsible with teleported hover tooltips).
  - Modern Header with Command Palette search, alerts, notifications, and profile details.
  - Interactive Property, Tenant, Unit, and Booking tables.
  - Smart Building HVAC, Security, Lighting, and Elevator status dashboards.
- **Developer-first Quality Tooling**:
  - **Prettier**: Clean automated code formatting.
  - **Husky**: Automated Git hooks running pre-commit formatting.
  - **Commitlint**: Ensures commit messages match standard Conventional Commit conventions.

## Tech Stack

- **Framework**: Vue 3 (Composition API, `<script setup>`)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: Vue Router 4
- **State Management**: Pinia
- **Charts**: ApexCharts / Vue3-ApexCharts
- **Icons**: Lucide Vue Next

## Getting Started

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Mochrks/web-dashboard-smart-building.git
   cd web-dashboard-smart-building
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the local development server:
```bash
npm run dev
```

### Production

Build the application for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Formatting

To format all files manually using Prettier:
```bash
npm run format
```

## Commit Message Conventions

Commit messages must follow the [Conventional Commits](https://www.conventionalcommits.org/) specification (enforced via Commitlint and Husky):
- `feat: add light mode`
- `fix: resolve sidebar scrolling issue`
- `docs: update readme details`
- `chore: add prettier quality tools`
