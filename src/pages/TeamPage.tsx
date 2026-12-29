import { Link } from "react-router";
import { ComponentDocs } from "@/components/component-docs";
import { TeamMembers } from "@/components/team/team-members";
import componentCode from "@/components/team/team-members.tsx?raw";
import { Toaster } from "@/components/ui/sonner";
import testCode from "@/twd-tests/team.twd.test.ts?raw";

const TeamPage = () => (
  <div className="container mx-auto max-w-4xl px-4 py-8">
    <Link
      to="/"
      className="mb-6 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      ← Back to Home
    </Link>

    <h1 className="text-3xl font-semibold tracking-tight">Team members</h1>
    <p className="mt-2 mb-8 text-muted-foreground">
      Invite people, change their role and remove them. Several components working together, backed
      by an API.
    </p>

    <div className="mb-8 rounded-lg border bg-background p-4 sm:p-6">
      <TeamMembers />
    </div>
    <Toaster theme="dark" />

    <ComponentDocs
      testCode={testCode}
      testDescription="Mocks the API, follows each flow through its menus and dialogs, and checks the requests the page sends."
      componentCode={componentCode}
      componentDescription="The table and its state. The columns and the invite dialog are in their own files, next to this one."
    />
  </div>
);

export default TeamPage;
