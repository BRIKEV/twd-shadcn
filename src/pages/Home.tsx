import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";

const components = [
  { name: "Accordion", path: "/accordion" },
  { name: "Alert Dialog", path: "/alert-dialog" },
  { name: "Breadcrumb", path: "/breadcrumb" },
  { name: "Button", path: "/button" },
  { name: "Calendar", path: "/calendar" },
  { name: "Checkbox", path: "/checkbox" },
  { name: "Collapsible", path: "/collapsible" },
  { name: "Command", path: "/command" },
  { name: "Context Menu", path: "/context-menu" },
  { name: "Data Table", path: "/data-table" },
  { name: "Dialog", path: "/dialog" },
  { name: "Drawer", path: "/drawer" },
  { name: "Dropdown Menu", path: "/dropdown-menu" },
  { name: "Pagination", path: "/pagination" },
  { name: "Popover", path: "/popover" },
  { name: "Radio Group", path: "/radio-group" },
  { name: "Select", path: "/select" },
  { name: "Slider", path: "/slider" },
  { name: "Sonner", path: "/sonner" },
  { name: "Switch", path: "/switch" },
  { name: "Table", path: "/table" },
  { name: "Tabs", path: "/tabs" },
  { name: "Tooltip", path: "/tooltip" },
];

const Homepage = () => (
  <div className="container mx-auto max-w-5xl px-4 pb-16">
    <section className="flex flex-col items-center gap-4 py-14 text-center md:py-20">
      <h1 className="max-w-2xl text-4xl font-semibold tracking-tighter text-balance md:text-5xl">
        Tests for your shadcn/ui components
      </h1>
      <p className="max-w-2xl text-balance text-muted-foreground md:text-lg">
        Every page shows a component, its code, and the TWD (Test While Developing) test that runs
        against it in the browser. Open one, run its test and copy the pattern.
      </p>
      <div className="flex flex-wrap justify-center gap-2 pt-2">
        <Button asChild size="sm">
          <a href="#components">Browse components</a>
        </Button>
        <Button asChild size="sm" variant="ghost">
          <a href="https://twd.dev/writing-tests" target="_blank" rel="noopener noreferrer">
            How to write a test
          </a>
        </Button>
      </div>
    </section>

    <Link
      to="/team"
      className="group mb-10 flex items-center justify-between gap-4 rounded-lg border bg-card p-5 transition-colors outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <span className="grid gap-1">
        <span className="font-medium">Example: team members</span>
        <span className="text-sm text-muted-foreground">
          A table, menus, a form and dialogs working together, with a mocked API and an OpenAPI
          contract.
        </span>
      </span>
      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
      />
    </Link>

    <section id="components" aria-labelledby="components-title" className="scroll-mt-20">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 id="components-title" className="text-lg font-medium tracking-tight">
          Components
        </h2>
        <p className="text-sm text-muted-foreground">{components.length} tested</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {components.map((component) => (
          <li key={component.path}>
            <Link
              to={component.path}
              className="group flex items-center justify-between rounded-lg border bg-card px-4 py-3 text-sm font-medium transition-colors outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {component.name}
              <ArrowRight
                aria-hidden="true"
                className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </li>
        ))}
        <li className="flex items-center justify-between rounded-lg border border-dashed px-4 py-3 text-sm text-muted-foreground">
          Range Calendar
          <span className="text-xs">Coming soon</span>
        </li>
      </ul>
    </section>
  </div>
);

export default Homepage;
