import { Link } from "react-router";
import { useState } from "react";
import { ComponentDocs } from "@/components/component-docs";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import testCode from "@/twd-tests/pagination.twd.test.ts?raw";

const PaginationPage = () => {
  const [page, setPage] = useState(2);
  const pages = [1, 2, 3, 4, 5];

  const componentCode = `import { useState } from 'react';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export function PaginationDemo() {
  const [page, setPage] = useState(2);
  const pages = [1, 2, 3, 4, 5];

  return (
    <div className="space-y-4">
      <div className="text-sm font-medium">Page: {page}</div>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); setPage((p) => Math.max(1, p - 1)); }} />
          </PaginationItem>
          {pages.map((p) => (
            <PaginationItem key={p}>
              <PaginationLink
                href="#"
                isActive={p === page}
                onClick={(e) => { e.preventDefault(); setPage(p); }}
              >
                {p}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext href="#" onClick={(e) => { e.preventDefault(); setPage((p) => Math.min(5, p + 1)); }} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/" className="mb-6 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Back to Home
      </Link>

      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Pagination</h1>

      <div className="mb-8">
        <h2 className="mb-4 text-lg font-medium tracking-tight">Preview</h2>
        <div className="border rounded-lg p-8 bg-background flex items-center justify-center">
          <div className="space-y-4">
            <div className="text-sm font-medium">Page: {page}</div>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); setPage((p) => Math.max(1, p - 1)); }} />
                </PaginationItem>
                {pages.map((p) => (
                  <PaginationItem key={p}>
                    <PaginationLink
                      href="#"
                      isActive={p === page}
                      onClick={(e) => { e.preventDefault(); setPage(p); }}
                    >
                      {p}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext href="#" onClick={(e) => { e.preventDefault(); setPage((p) => Math.min(5, p + 1)); }} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </div>

      <ComponentDocs
        testCode={testCode}
        testDescription="Tests navigating through pagination using page links and next/previous controls."
        componentCode={componentCode}
        componentDescription="A simple stateful pagination demonstrating active page styling and next/previous navigation."
      />
    </div>
  );
};

export default PaginationPage;
