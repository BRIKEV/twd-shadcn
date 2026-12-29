import { Link } from "react-router";
import { useState } from "react";
import { ComponentDocs } from "@/components/component-docs";
import { Slider } from "@/components/ui/slider";
import testCode from "@/twd-tests/slider.twd.test.ts?raw";

const SliderPage = () => {
  const [value, setValue] = useState([50]);

  const componentCode = `import { useState } from 'react';
import { Slider } from "@/components/ui/slider";

export function SliderDemo() {
  const [value, setValue] = useState([50]);

  return (
    <div className="w-full max-w-sm space-y-4">
      <Slider 
        value={value} 
        onValueChange={setValue}
        max={100}
        step={1}
        className="w-full"
      />
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Value: {value[0]}</span>
      </div>
    </div>
  );
}`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/" className="mb-6 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Back to Home
      </Link>
      
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Slider</h1>
      
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-medium tracking-tight">Preview</h2>
        <div className="border rounded-lg p-8 bg-background flex items-center justify-center">
          <div className="w-full max-w-sm space-y-4">
            <Slider 
              value={value} 
              onValueChange={setValue}
              max={100}
              step={1}
              className="w-full"
            />
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Value: {value[0]}</span>
            </div>
          </div>
        </div>
      </div>

      <ComponentDocs
        testCode={testCode}
        testDescription="This test demonstrates how to test slider inputs with TWD. It verifies slider rendering, initial value, and value changes through user interaction."
        componentCode={componentCode}
        componentDescription="A simple range slider component that displays and updates a numeric value. Common use case for forms requiring numeric input like volume controls or range selection."
      />
    </div>
  );
};

export default SliderPage;
