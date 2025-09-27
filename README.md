# edufund-frontend

This project uses React + TypeScript + Vite with zod, zustand, TanStack Query, and axios.

## Quick Start

```powershell
pnpm install
pnpm dev
```

## Environment Configuration

Create a `.env` file in the root directory (copy from `.env.example`):

```bash
cp .env.example .env
```

### Environment Variables

- `VITE_BASE_URL`: API base URL (default: http://localhost:5000/api)
- `VITE_APP_URL`: Frontend URL (default: http://localhost:3000)
- `VITE_AUTH_STORE_KEY`: Authentication storage key
- `VITE_NODE_ENV`: Environment mode (development/production)

### Switching Environments

For **development**:
```bash
# Uses .env file
npm run dev
```

For **production**:
```bash
# Update .env with production URLs
VITE_BASE_URL=https://api.edufund.com/api
VITE_APP_URL=https://partner.edufund.com
VITE_NODE_ENV=production
npm run build
```

## Architecture Overview

- Feature-first structure under `src/features/<feature>` keeps types, services, hooks, and UI together.
- `axios` instance in `src/utils/api.ts` centralizes base URL, auth header, and error handling.
- `zod` schemas in each feature validate and type API inputs/outputs at the boundaries.
- `@tanstack/react-query` manages server state (`useQuery`/`useMutation`) and cache.
- `zustand` manages client state like auth (`src/store/useAuthStore.ts`) with localStorage persistence.

```
src/
  config/
    constant.ts          # ENV + base urls
    queryClient.ts       # React Query client defaults
  store/
    useAuthStore.ts      # zustand auth store (persisted)
  utils/
    api.ts               # axios instance + interceptors
  features/
    example/
      types/schema.ts    # zod schemas + types
      services/...       # API calls using axios + zod
      hooks/...          # React Query hooks wrapping services
      pages/ExamplePage  # Example usage (UI)
  routes/AppRoutes.tsx   # Central routes
  App.tsx                # Renders routes
  main.tsx               # Providers (Router, QueryClient)
```

## Example Flow

1) Define schemas (zod)

```ts
// src/features/example/types/schema.ts
export const TodoSchema = z.object({ id: z.number(), title: z.string() });
export type Todo = z.infer<typeof TodoSchema>;
```

2) Call API with axios and validate

```ts
// src/features/example/services/example.service.ts
const res = await api.get("/todos");
return z.array(TodoSchema).parse(res);
```

3) Expose hooks with React Query

```ts
// src/features/example/hooks/useExample.ts
export const useTodos = () => useQuery({ queryKey: ["example","todos"], queryFn: exampleService.listTodos });
```

4) Use in UI

```tsx
const { data, isLoading, error } = useTodos();
```

## Environment

- Configure `VITE_BASE_URL` in `.env` (defaults to `http://localhost:5000/api`).
- To see React Query devtools, install `@tanstack/react-query-devtools` and uncomment in `src/main.tsx`.

## Notes

- Services should only accept/return validated data (zod). UI and other layers benefit from strict types.
- Keep query keys centralized per feature. Use `invalidateQueries` after mutations.
- Use the auth store to keep token/user; axios reads `auth_token` from localStorage for Authorization.
