import { Link } from "react-router";
import { ComponentDocs } from "@/components/component-docs";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import testCode from "@/twd-tests/collapsible.twd.test.ts?raw";

const CollapsiblePage = () => {
  const componentCode = `import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export function CollapsibleDemo() {
  return (
    <Collapsible>
      <CollapsibleTrigger asChild>
        <Button variant="outline">Toggle content</Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-4 p-4 border rounded-md">
          Here is some hidden content
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/" className="mb-6 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Back to Home
      </Link>

      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Collapsible</h1>

      <div className="mb-8">
        <h2 className="mb-4 text-lg font-medium tracking-tight">Preview</h2>
        <div className="border rounded-lg p-8 bg-background flex items-center justify-center">
          <Collapsible>
            <CollapsibleTrigger asChild>
              <Button variant="outline">Toggle content</Button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="mt-4 p-4 border rounded-md">
                Here is some hidden content
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>

      <ComponentDocs
        testCode={testCode}
        testDescription="Tests toggling visibility for a simple Collapsible using query checks and click interactions."
        componentCode={componentCode}
        componentDescription="A minimal Collapsible with a trigger button and hidden content that appears when opened."
      />
    </div>
  );
};

export default CollapsiblePage;
