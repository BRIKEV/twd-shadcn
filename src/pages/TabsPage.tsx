import { Link } from "react-router";
import { ComponentDocs } from "@/components/component-docs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import testCode from "@/twd-tests/tabs.twd.test.ts?raw";

const TabsPage = () => {
  const componentCode = `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function TabsDemo() {
  return (
    <Tabs defaultValue="account">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Account Settings</h3>
          <p className="text-sm text-muted-foreground">
            Make changes to your account here. Click save when you're done.
          </p>
        </div>
      </TabsContent>
      <TabsContent value="password">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Password Settings</h3>
          <p className="text-sm text-muted-foreground">
            Change your password here. After saving, you'll be logged out.
          </p>
        </div>
      </TabsContent>
    </Tabs>
  );
}`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/" className="mb-6 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Back to Home
      </Link>
      
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Tabs</h1>
      
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-medium tracking-tight">Preview</h2>
        <div className="border rounded-lg p-8 bg-background flex items-center justify-center">
          <Tabs defaultValue="account">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
            </TabsList>
            <TabsContent value="account">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Account Settings</h3>
                <p className="text-sm text-muted-foreground">
                  Make changes to your account here. Click save when you're done.
                </p>
              </div>
            </TabsContent>
            <TabsContent value="password">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Password Settings</h3>
                <p className="text-sm text-muted-foreground">
                  Change your password here. After saving, you'll be logged out.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <ComponentDocs
        testCode={testCode}
        testDescription="This test demonstrates how to test tab navigation with TWD, verifying aria-selected attributes and content visibility."
        componentCode={componentCode}
        componentDescription="Simple tabs implementation with multiple panels and navigation."
      />
    </div>
  );
};

export default TabsPage;
