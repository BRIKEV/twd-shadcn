import { Suspense } from "react";
import { Link, Outlet } from "react-router";

const externalLinks = [
  { name: "TWD docs", href: "https://twd.dev/" },
  { name: "shadcn/ui docs", href: "https://ui.shadcn.com/docs" },
  { name: "GitHub", href: "https://github.com/BRIKEV/twd-shadcn" },
];

export function SiteLayout() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="container mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4">
          <Link to="/" className="text-sm font-semibold tracking-tight">
            TWD + shadcn/ui
          </Link>
          <div className="flex items-center gap-4 text-sm text-muted-foreground sm:gap-6">
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors last:hidden hover:text-foreground sm:last:inline"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </header>
      <main>
        <Suspense
          fallback={
            <p className="py-24 text-center text-sm text-muted-foreground">Loading...</p>
          }
        >
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
