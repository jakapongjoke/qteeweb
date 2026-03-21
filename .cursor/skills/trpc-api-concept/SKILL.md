---
name: trpc-api-concept
description: Enforces tRPC-only client-server data fetching architecture with modular typed routers and hook-based calls. Use when creating or reviewing API calls, frontend data fetching, server routers, or component-level networking patterns.
---

# tRPC API Concept

## Data Fetching Standard

- Use tRPC for all client-server communication.
- Do not use `fetch` or `axios` directly unless absolutely necessary and explicitly justified.

## tRPC Rules

1. Use typed procedures only; avoid `any`.
2. Keep routers modular and feature-based.
3. Call procedures via hooks such as `useQuery` and `useMutation`.
4. Do not call backend logic directly inside components.

## Preferred Structure

- `server/api/routers/*`
- `server/api/root.ts`
- `utils/trpc.ts` (client)

## Forbidden Patterns

- Direct REST calls inside components.
- Mixing tRPC with random `fetch` calls.
- Business logic inside frontend components.

## Agent Behavior

When applying this skill:

1. Detect direct client-side REST usage and replace with tRPC procedures and hooks.
2. Keep API logic in server routers and schema-validated procedure inputs.
3. Preserve strict typing end-to-end from router to UI.
4. Keep changes minimal and scoped to migration toward tRPC patterns.
