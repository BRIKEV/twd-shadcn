import { Link } from "react-router";
import { toast } from "sonner";
import { ComponentDocs } from "@/components/component-docs";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import testCode from "@/twd-tests/sonner.twd.test.ts?raw";

const SonnerPage = () => {
  const componentCode = `import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"

export function SonnerDemo() {
  return (
    <>
      <Button
        variant="outline"
        onClick={() =>
          toast.success("Event has been created", {
            description: "Sunday, December 03, 2023 at 9:00 AM",
            action: {
              label: "Undo",
              onClick: () => toast.info("Event has been undone"),
            },
          })
        }
      >
        Show Toast
      </Button>
      <Toaster theme="dark" />
    </>
  )
}`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/" className="mb-6 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Back to Home
      </Link>
      
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Sonner</h1>
      
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-medium tracking-tight">Preview</h2>
        <div className="border rounded-lg p-8 bg-background flex items-center justify-center">
          <Button
            variant="outline"
            onClick={() =>
              toast.success("Event has been created", {
                description: "Sunday, December 03, 2023 at 9:00 AM",
                action: {
                  label: "Undo",
                  onClick: () => toast.info("Event has been undone"),
                },
              })
            }
          >
            Show Toast
          </Button>
          <Toaster theme="dark" />
        </div>
      </div>

      <ComponentDocs
        testCode={testCode}
        testDescription="Finds the toast by its text and clicks its action. Toasts live in a store outside React, so the test dismisses them before it starts."
        componentCode={componentCode}
        componentDescription="A toast with a description and an action. Render <Toaster /> once, then call toast() from anywhere."
      />
    </div>
  );
};

export default SonnerPage;
