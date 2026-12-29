import { Link } from "react-router";
import { ComponentDocs } from "@/components/component-docs";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import testCode from "@/twd-tests/checkbox.twd.test.ts?raw";

const CheckboxPage = () => {
  const [terms, setTerms] = useState(false);
  const [newsletter, setNewsletter] = useState(true);

  const componentCode = `import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export function CheckboxDemo() {
  const [terms, setTerms] = useState(false);
  const [newsletter, setNewsletter] = useState(true);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center space-x-2">
        <Checkbox 
          id="terms" 
          checked={terms}
          onCheckedChange={(checked) => setTerms(checked as boolean)}
          aria-label="Accept terms and conditions"
        />
        <Label htmlFor="terms">Accept terms and conditions</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox 
          id="newsletter" 
          checked={newsletter}
          onCheckedChange={(checked) => setNewsletter(checked as boolean)}
          aria-label="Subscribe to newsletter"
        />
        <Label htmlFor="newsletter">Subscribe to newsletter</Label>
      </div>
    </div>
  );
}`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/" className="mb-6 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Back to Home
      </Link>
      
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Checkbox</h1>
      
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-medium tracking-tight">Preview</h2>
        <div className="border rounded-lg p-8 bg-background flex items-center justify-center">
          <div className="flex flex-col gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="terms" 
                checked={terms}
                onCheckedChange={(checked) => setTerms(checked as boolean)}
                aria-label="Accept terms and conditions"
              />
              <Label htmlFor="terms">Accept terms and conditions</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="newsletter" 
                checked={newsletter}
                onCheckedChange={(checked) => setNewsletter(checked as boolean)}
                aria-label="Subscribe to newsletter"
              />
              <Label htmlFor="newsletter">Subscribe to newsletter</Label>
            </div>
          </div>
        </div>
      </div>

      <ComponentDocs
        testCode={testCode}
        testDescription="This test demonstrates how to test checkbox interactions with TWD, verifying checked states and toggle functionality."
        componentCode={componentCode}
        componentDescription="Simple checkbox implementation showing checked and unchecked states with toggle functionality."
      />
    </div>
  );
};

export default CheckboxPage;
