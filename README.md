# GraphQL Training Project (Course by Mirko Nasato)

## Overview

- Full-stack GraphQL app with **queries, mutations, subscriptions**.
- **Backend**: Apollo Server v4 + Express, WebSocket support via `graphql-ws`.
- **Frontend**: React + Apollo Client (HTTP + WS), type-safe with Codegen.

## Features

- Authentication & authorization
- Real-time updates (PubSub + subscriptions)
- Typed hooks with Codegen
- Cache updates for queries/mutations

## Setup and Commands

Navigate to one of the projects, run `npm install` in both backend and frontend, and start applications:

- Backend: `cd backend && npm start`
- Frontend: `cd frontend && npm run dev`
- Generate types/hooks: `npm run codegen` (Only available in job-board-typescript)
