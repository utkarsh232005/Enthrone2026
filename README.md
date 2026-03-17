<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Enthrone 2025

Enthrone 2025 is a standalone Angular 21 web application for managing and showcasing a campus event experience. It includes public event content, live voting, leaderboard views, and a guarded admin panel for event operators.

## Project Overview

The app is built using Angular standalone components and Angular Signals for local state management. It focuses on real-time style event interactions such as:

- Hero and event landing page content
- Schedule and speaker highlights
- Registration and contact sections
- Live voting and leaderboard tracking
- Admin tools to manage event participants and points

## Tech Stack

- Angular 21
- TypeScript 5.9
- Angular Router
- Angular Signals (state management)
- RxJS

## App Routes

- `/` -> Home page
- `/leaderboard` -> Leaderboard view
- `/voting` -> Live voting page
- `/admin` -> Admin panel (protected by route guard)

## Authentication Notes

The admin route uses a simple guard with prompt-based key entry.

- Guard: `src/guards/auth.guard.ts`
- Demo admin key in current code: `ENTHRONE2025`

For production use, replace this with a secure authentication system.

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm start
```

Then open:

`http://localhost:4200`

## Available Scripts

- `npm start` -> Runs Angular dev server
- `npm run build` -> Builds the production bundle
- `npm run watch` -> Builds in watch mode using development configuration

## Project Structure

```text
src/
   app.component.ts
   routes.ts
   components/
      admin/
      contact/
      countdown/
      footer/
      header/
      hero/
      home/
      leaderboard/
      registration/
      schedule/
      speakers/
      voting/
   directives/
   guards/
   pipes/
   services/
```

## Core State Service

`src/services/event-state.service.ts` maintains app state for:

- Live voting status
- Section points
- Participant list and scores
- Admin authenticated state

## Build

To create a production build:

```bash
npm run build
```

Build output will be generated in the Angular dist output directory.

## Future Improvements

- Move admin authentication to a proper backend auth flow
- Persist votes and leaderboard data in a database
- Add API-driven event and speaker content
- Add automated tests (unit and e2e)
