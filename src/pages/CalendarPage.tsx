import { Link } from "react-router";
import * as React from "react";
import { Calendar } from "@/components/ui/calendar";
import { ComponentDocs } from "@/components/component-docs";
import testCode from "@/twd-tests/calendar.twd.test.ts?raw";

const CalendarPage = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  const componentCode = `"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"

export function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <div className="space-y-4">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md border shadow-sm"
        captionLayout="dropdown"
      />
      <p className="text-sm text-muted-foreground">
        Selected: {date ? date.toLocaleDateString() : 'None'}
      </p>
    </div>
  )
}`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/" className="mb-6 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Back to Home
      </Link>

      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Calendar</h1>

      <div className="mb-8">
        <h2 className="mb-4 text-lg font-medium tracking-tight">Preview</h2>
        <div className="border rounded-lg p-6 bg-background">
          <div className="space-y-4">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border shadow-sm"
              captionLayout="dropdown"
            />
            <p className="text-sm text-muted-foreground">
              Selected: {date ? date.toLocaleDateString() : 'None'}
            </p>
          </div>
        </div>
      </div>

      <ComponentDocs
        testCode={testCode}
        testDescription="Find a day by its accessible name, which is the full date. Verify the selection with the `data-selected-single` attribute of the day button."
        componentCode={componentCode}
        componentDescription="Simple single-date calendar demo with dropdown month/year caption."
      />
    </div>
  );
};

export default CalendarPage;
