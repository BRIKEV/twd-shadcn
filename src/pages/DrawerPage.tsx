import { Link } from "react-router";
import { ComponentDocs } from "@/components/component-docs";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import testCode from "@/twd-tests/drawer.twd.test.ts?raw";

const DrawerPage = () => {
  const componentCode = `import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

export function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open Drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Drawer Title</DrawerTitle>
          <DrawerDescription>This is a drawer sidebar component.</DrawerDescription>
        </DrawerHeader>
        <div className="p-4 space-y-4">
          <p className="text-sm text-muted-foreground">
            Drawers are a side panel that slides in from the edge of the screen.
            Perfect for navigation, filters, or additional content.
          </p>
        </div>
        <div className="p-4 flex justify-end">
          <DrawerClose asChild>
            <Button>Close</Button>
          </DrawerClose>
        </div>
      </DrawerContent>
    </Drawer>
  )
}`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/" className="mb-6 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Back to Home
      </Link>
      
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Drawer</h1>
      
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-medium tracking-tight">Preview</h2>
        <div className="border rounded-lg p-8 bg-background flex items-center justify-center">
          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="outline">Open Drawer</Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Drawer Title</DrawerTitle>
                <DrawerDescription>This is a drawer sidebar component.</DrawerDescription>
              </DrawerHeader>
              <div className="p-4 space-y-4">
                <p className="text-sm text-muted-foreground">
                  Drawers are a side panel that slides in from the edge of the screen.
                  Perfect for navigation, filters, or additional content.
                </p>
              </div>
              <div className="p-4 flex justify-end">
                <DrawerClose asChild>
                  <Button>Close</Button>
                </DrawerClose>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>

      <ComponentDocs
        testCode={testCode}
        testDescription="This test demonstrates how to test drawer components with TWD using screenDomGlobal for portal-rendered content. It verifies drawer opening, content visibility, and closing behavior."
        componentCode={componentCode}
        componentDescription="A drawer component that slides in from the edge with a title, description, and content. Useful for side navigation, filters, or additional information panels."
      />
    </div>
  );
};

export default DrawerPage;
