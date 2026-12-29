import { Link } from "react-router";
import { ComponentDocs } from "@/components/component-docs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import testCode from "@/twd-tests/switch.twd.test.ts?raw";

const SwitchPage = () => {
  const [airplaneMode, setAirplaneMode] = useState(false);

  const componentCode = `import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export function SwitchDemo() {
  const [airplaneMode, setAirplaneMode] = useState(false);

  return (
    <div className="flex items-center space-x-2">
      <Switch 
        id="airplane-mode"
        checked={airplaneMode}
        onCheckedChange={setAirplaneMode}
        aria-label="Airplane Mode"
      />
      <Label htmlFor="airplane-mode">Airplane Mode</Label>
    </div>
  );
}`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/" className="mb-6 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Back to Home
      </Link>
      
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Switch</h1>
      
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-medium tracking-tight">Preview</h2>
        <div className="border rounded-lg p-8 bg-background flex items-center justify-center">
          <div className="flex items-center space-x-2">
            <Switch 
              id="airplane-mode"
              checked={airplaneMode}
              onCheckedChange={setAirplaneMode}
              aria-label="Airplane Mode"
            />
            <Label htmlFor="airplane-mode">Airplane Mode</Label>
          </div>
        </div>
      </div>

      <ComponentDocs
        testCode={testCode}
        testDescription="This test demonstrates how to test switch toggle functionality with TWD, verifying aria-checked states."
        componentCode={componentCode}
        componentDescription="Simple switch implementation with on/off toggle functionality."
      />
    </div>
  );
};

export default SwitchPage;
