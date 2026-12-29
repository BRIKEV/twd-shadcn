# TWD + shadcn/ui: a mini tutorial

A showcase of [shadcn/ui](https://ui.shadcn.com/) components for React, each one tested with [TWD (Test While Developing)](https://twd.dev/). Use it to see what TWD gives you, one step at a time, or to copy the test of the component you need.

![TWD sidebar in a React and shadcn/ui app: a test fills in the invite dialog and a new member appears in the team table, and then all the tests run](docs/twd-sidebar.gif)

Those are real tests, clicking through the real components in the browser. The team members page calls an API, and TWD mocks every request.

The site is live at [brikev.github.io/twd-shadcn](https://brikev.github.io/twd-shadcn/). Every page has the component, its code and its test. The sidebar only runs in the dev server.

| Step | What you get |
|---|---|
| [1. Watch tests in the browser](#1-watch-tests-in-the-browser) | A sidebar next to your app that runs tests while you code |
| [2. Read a test](#2-read-a-test) | Open the page, use it, check the result |
| [3. Test shadcn/ui components](#3-test-shadcnui-components) | Portals, closing animations, toasts and lazy pages |
| [4. Run them headlessly](#4-run-them-headlessly) | The same tests in the terminal, ready for CI |
| [5. Contract testing](#5-contract-testing) | Mocks that cannot drift from your OpenAPI spec |
| [6. Code coverage](#6-code-coverage) | Which lines your tests never reach |
| [7. Video of a test](#7-video-of-a-test) | A clip for whoever reviews your pull request |
| [8. All of it in CI](#8-all-of-it-in-ci) | GitHub Actions workflows for tests and videos |

## Start

```sh
npm install
npm run dev
```

Open <http://localhost:5173>. The TWD sidebar is on the left. To use the team members page by hand there is a small in-memory API in [`dev-api.ts`](dev-api.ts), which starts with the dev server.

## 1. Watch tests in the browser

In the sidebar:

- Press **Run All**, or the play button next to one test.
- Type in the filter box to find the tests of one component.
- Set **Speed** to 300 or 600 ms to follow each step.
- Click through the log of a test to see every query, event and assertion.

Now edit [`src/twd-tests/button.twd.test.ts`](src/twd-tests/button.twd.test.ts) and save. The page reloads with your change, ready to run again.

All it takes is one plugin in [`vite.config.ts`](vite.config.ts), and it only runs in the dev server:

```ts
twd({
  open: true,
  position: 'left',
  search: true,
  pace: true,
}),
```

## 2. Read a test

This is a shorter version of the test of the Select page, [`select.twd.test.ts`](src/twd-tests/select.twd.test.ts):

```ts
it('should render select and allow choosing options', async () => {
  // 1. Open the page
  await twd.visit('/select');

  // 2. Use it as a person would
  const selectTrigger = await screenDom.findByRole('combobox', { name: 'Select a fruit' });
  twd.should(selectTrigger, 'have.text', 'Select a fruit');
  await userEvent.click(selectTrigger);
  const appleOption = await screenDomGlobal.findByRole('option', { name: 'Apple' });
  await userEvent.click(appleOption);

  // 3. Check what happened
  const updatedSelectTrigger = await screenDom.findByRole('combobox', { name: 'Select a fruit' });
  twd.should(updatedSelectTrigger, 'have.text', 'Apple');
});
```

The queries come from [Testing Library](https://testing-library.com/docs/queries/about/), so they find elements by role, label or text. shadcn/ui is built on Radix UI, which sets the ARIA roles for you: `dialog`, `combobox`, `menuitem`, `switch`, `tab` and so on.

Each page shows the source of its own test. It imports the test file with Vite's `?raw`, so the code you read there is the code that runs.

More: [writing tests](https://twd.dev/writing-tests).

## 3. Test shadcn/ui components

**Portals.** Dialogs, menus, selects, popovers and tooltips are rendered outside the app container. `screenDom` only looks inside it, so use `screenDomGlobal` for them.

**Closing animations.** Radix keeps a dialog or menu in the page until its closing animation ends. Do not wait a fixed time. Wait for it to go away:

```ts
await twd.waitFor(() => {
  expect(screenDomGlobal.queryByRole('heading', { name: 'Edit profile' })).to.equal(null);
});
```

**Toasts.** Sonner keeps its toasts in a store outside React, and `twd.visit` does not reload the page. Clear them before each test:

```ts
beforeEach(() => {
  toast.dismiss();
});
```

**Lazy pages.** The pages are loaded with `React.lazy`, and React Router keeps the previous page on screen until the next one is ready. A broad query such as `findAllByRole('button')` can match the old page. Ask for something only the new page has.

**Repeated text.** These pages show the source of their own test, so an email in the Data Table can appear twice. The Data Table tests look inside the table:

```ts
const table = within(await screenDom.findByRole('table'));
await table.findByText('ken99@example.com');
```

## 4. Run them headlessly

```sh
npm run test:ci
```

[`twd-cli`](https://twd.dev/ci-execution) starts the dev server, runs the tests in headless Chrome and stops the server. It writes a report to `.twd/report/index.html`.

Some useful options:

```sh
# Only the tests whose name matches
npx twd-cli run --test "Data Table"

# Look for flaky tests: slow down the CPU and repeat
npx twd-cli run --test "Dialog" --cpu-throttle 6 --repeat 5
```

With `"warmup": true` in [`twd.config.json`](twd.config.json), `twd-cli` loads every lazy page once before the tests. Without it, the first test of each page also waits for the dev server to compile that page.

Lint the tests in seconds, without a browser:

```sh
npm run lint:twd
```

## 5. Contract testing

A mock can be wrong and the test still passes. To avoid that, `twd-cli` checks every mock of the team members page against [`contracts/team-3.0.json`](contracts/team-3.0.json), the OpenAPI spec of its API.

Try it. In [`src/twd-tests/mocks/members.json`](src/twd-tests/mocks/members.json), add a field to the first member that the API does not have:

```diff
- { "id": "1", "name": "Ada Lovelace", "email": "ada@example.com", "role": "owner", "status": "active" },
+ { "id": "1", "rocket": true, "name": "Ada Lovelace", "email": "ada@example.com", "role": "owner", "status": "active" },
```

Run `npm run test:ci`. The tests still pass, but the run now fails:

```
MOCK ✗ GET /members (200) — mock "getMembers" — in "Team members > invites a member with a role"
  → response[0].rocket: unexpected property "rocket"
```

The setup is in [`twd.config.json`](twd.config.json):

```json
"contracts": [
  {
    "source": "./contracts/team-3.0.json",
    "baseUrl": "/api",
    "mode": "error",
    "strict": true
  }
]
```

You will also see a warning (⚠) for the 204 response, which the spec describes without content. It does not fail the run.

More: [contract testing](https://twd.dev/contract-testing).

## 6. Code coverage

`npm run test:ci` also collects coverage. Print it, or open it as a page:

```sh
npm run collect:coverage:text
npm run collect:coverage:html   # then open coverage/index.html
```

If `npm run dev` is still running, stop it first. `twd-cli` would use that server, which has no coverage turned on.

More: [coverage](https://twd.dev/coverage).

## 7. Video of a test

```sh
npx twd-cli run --record --test "sorts table by email column"
```

This needs [ffmpeg](https://ffmpeg.org/) 8 or later. You get one clip per test in `.twd/report/recordings/`, without the sidebar.

In a pull request, add the `record` label. The recording workflow then records the tests the branch added and comments a link to the videos. See it in [#2](https://github.com/BRIKEV/twd-shadcn/pull/2).

The size and speed of the clips are under `record` in `twd.config.json`.

More: [recording](https://twd.dev/recording).

## 8. All of it in CI

| Workflow | When it runs | What it does |
|---|---|---|
| [`ci.yml`](.github/workflows/ci.yml) | Pushes and pull requests to `main` | Lints and runs the tests, comments the contract report on the pull request and prints the coverage |
| [`twd-record.yml`](.github/workflows/twd-record.yml) | A pull request gets the `record` label | Records the tests the branch added and comments a link to the videos |
| [`deploy-gh.yml`](.github/workflows/deploy-gh.yml) | Pushes to `main` | Builds the showcase and publishes it to GitHub Pages |

## Components

Accordion, Alert Dialog, Breadcrumb, Button, Calendar, Checkbox, Collapsible, Command, Context Menu, Data Table (TanStack Table), Dialog, Drawer, Dropdown Menu, Pagination, Popover, Radio Group, Select, Slider, Sonner, Switch, Table, Tabs and Tooltip. The team members page combines several of them. Range Calendar is not ready yet.

## Project structure

```
contracts/               # OpenAPI spec the mocks are checked against
src/
├── api/                 # API client of the team members page
├── components/ui/       # shadcn/ui components
├── components/          # Team members, data table demo, code viewer and site layout
├── pages/               # One page per component, and the team members page
├── routes.tsx           # React Router routes, one lazy page each
└── twd-tests/           # TWD tests and their mocks
twd.config.json          # twd-cli: dev server, warm-up, contracts, coverage and recording
```

## Other commands

| Command | What it does |
|---|---|
| `npm run build` | Type-checks and builds for GitHub Pages, without TWD |
| `npm run preview` | Serves the production build at <http://localhost:4173/twd-shadcn/> |
| `npm run lint` | Lints the whole project, tests included |

## Learn more

- [TWD documentation](https://twd.dev/)
- [shadcn/ui documentation](https://ui.shadcn.com/docs)
- The same idea in other frameworks: [Vue](https://github.com/BRIKEV/twd-vue-example), [Angular](https://github.com/BRIKEV/twd-angular-example), [Solid](https://github.com/BRIKEV/twd-solid-example) and [VanJS](https://github.com/BRIKEV/twd-vanjs-example)

## License

MIT
