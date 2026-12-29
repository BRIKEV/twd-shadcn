import { Button } from "@/components/ui/button";
import { ComponentDocs } from "@/components/component-docs";
import { useState } from "react";
import { Link } from "react-router";
import testCode from "@/twd-tests/button.twd.test.ts?raw";

const ButtonPage = () => {
  const [clickCount, setClickCount] = useState(0);
  const handleClick = () => {
    setClickCount(clickCount + 1);
  };

  const componentCode = `import { Button } from "@/components/ui/button";
import { useState } from "react";

const ButtonExample = () => {
  const [clickCount, setClickCount] = useState(0);
  const handleClick = () => {
    setClickCount(clickCount + 1);
  };

  return (
    <Button onClick={handleClick}>
      Click Me {clickCount}
    </Button>
  );
};`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/" className="mb-6 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Back to Home
      </Link>
      
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Button</h1>
      
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-medium tracking-tight">Preview</h2>
        <div className="border rounded-lg p-8 bg-background flex items-center justify-center">
          <Button onClick={handleClick}>Click Me {clickCount}</Button>
        </div>
      </div>

      <ComponentDocs
        testCode={testCode}
        testDescription="This test demonstrates how to test button interactions with TWD, including clicks and text updates."
        componentCode={componentCode}
        componentDescription="Component implementation showing a button with click counter functionality."
      />
    </div>
  );
};

export default ButtonPage;
