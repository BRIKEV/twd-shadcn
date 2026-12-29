# TWD Project Patterns

## Project Configuration

- **Framework**: React 19
- **Vite base path**: `/` (dev) / `/twd-shadcn/` (build)
- **Dev server port**: `5173`
- **App URL**: `http://localhost:5173`
- **Dev command**: `npm run dev`
- **Default branch**: `main`
- **Entry point**: `src/main.tsx`
- **Public folder**: `public/`
- **Closing run**: full suite

### Runner Commands

twd-cli drives its own headless browser and starts the dev server from `webServer` in `twd.config.json` (`npm run dev:ci -- --strictPort`) when `http://localhost:5173` is not already serving.

```bash
# Run all tests
npm run test:ci

# Run specific tests by name (matches "suite > test", case-insensitive; repeatable)
npx twd-cli run --test "should render the list"
npx twd-cli run --test "should create" --test "should show the error"

# Only the tests this branch added or changed
npx twd-cli run --changed-since origin/main

# Record a run to video (one clip per matched test, needs ffmpeg)
npx twd-cli run --record --test "should render the list"
```

Every run writes `.twd/report/`: `run.json` (the result), `summary.md` and `index.html`. The folder is replaced on each run.

## Standard Imports

```typescript
import { twd, userEvent, screenDom, expect } from "twd-js";
import { describe, it, beforeEach, afterEach } from "twd-js/runner";
```

## Visit Paths

All `twd.visit()` calls use the dev base path `/`:

```typescript
await twd.visit("/");
await twd.visit("/some-page");
```

Pages are lazy (`React.lazy`), and React Router keeps the previous page on screen until the next one is ready. Every page has a "← Back to Home" link and shared controls, so wait for something only the new page has (its level 1 heading, for example) before a broad query such as `findAllByRole("button")`.

## Standard beforeEach / afterEach

Only the team members page (`/team`) calls an API. Component state is reset by `twd.visit()`. Sonner keeps toasts in a store outside React:

```typescript
import { toast } from "sonner";

beforeEach(async () => {
  twd.clearRequestMockRules();
  toast.dismiss();
  await twd.mockRequest("getMembers", { /* GET /api/members */ });
});
```

After an invite, a role change or a removal the page uses the response and does not load the list again.

## API and Contract

API types and calls are in `src/api/members.ts`, JSON mocks in `src/twd-tests/mocks/`. `twd.config.json` validates every mock under `/api` against `contracts/team-3.0.json` in strict `error` mode: a mock that does not match the spec fails the run. `dev-api.ts` is an in-memory API for `npm run dev`. It is off in CI, so a request without a mock fails there.

## CSS / Component Library

- **Library**: shadcn/ui (Radix UI + Tailwind CSS)
- **Docs**: https://ui.shadcn.com

When writing tests, refer to library docs for correct ARIA roles and component structure. shadcn/ui components are built on Radix UI primitives, so use Radix ARIA roles (e.g., `dialog`, `combobox`, `checkbox`, `switch`, `slider`, `tablist`).

## Portals and Dialogs

Use `screenDomGlobal` instead of `screenDom` for elements rendered in portals (modals, dropdowns, tooltips, popovers, select menus, context menus):

```typescript
import { screenDomGlobal } from "twd-js";
const modal = screenDomGlobal.getByRole("dialog");
```

After a dialog or menu closes, wait for its exit animation with `twd.waitFor`, never with a fixed `twd.wait`:

```typescript
await twd.waitFor(() => {
  expect(screenDomGlobal.queryByRole("dialog")).to.equal(null);
});
```

## Page Text Appears Twice

Each page shows the source of its own test file (`import testCode from "@/twd-tests/<name>.twd.test.ts?raw"`). A test can match its own code on screen: use exact strings instead of regular expressions, or scope the query with `within()`.

## Lint

`npm run lint` covers the app and the tests. `npm run lint:twd` checks only the TWD tests.
