"use client";

import { useState } from "react";
import { Badge, Button, Card, ProgressBar, QuizCard, type QuizOption } from "@/components/ui";

const quizOptions: QuizOption[] = [
  { id: "1", text: "Python FastAPI backend" },
  { id: "2", text: "Node.js route middleware" },
  { id: "3", text: "Redis session cache" },
  { id: "4", text: "Next.js static page" },
];

export default function ComponentsDemo() {
  const [value, setValue] = useState(52);
  const [selectedOption, setSelectedOption] = useState<string | undefined>();
  const [showFeedback, setShowFeedback] = useState(false);

  return (
    <div className="w-full page-enter space-y-5 pb-24 md:pb-0">
      <section className="panel-strong rounded-3xl p-6 md:p-8">
        <p className="pill">Design System</p>
        <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight">Reusable Components</h1>
        <p className="subtle mt-2">Preview core UI building blocks used across the redesigned platform.</p>
      </section>

      <Card variant="elevated" className="space-y-4">
        <h2 className="text-2xl font-bold">Buttons + Badges</h2>
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="success">Success</Button>
          <Button variant="error">Error</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>New</Badge>
          <Badge variant="success">Connected</Badge>
          <Badge variant="warning">Review</Badge>
        </div>
      </Card>

      <Card variant="elevated" className="space-y-4">
        <h2 className="text-2xl font-bold">Progress</h2>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => setValue((v) => Math.max(v - 10, 0))}>-10%</Button>
          <Button size="sm" onClick={() => setValue((v) => Math.min(v + 10, 100))}>+10%</Button>
        </div>
        <ProgressBar value={value} label="Quarter objective" />
      </Card>

      <Card variant="elevated" className="space-y-4">
        <h2 className="text-2xl font-bold">Quiz Card</h2>
        <QuizCard
          question="Which backend handles quiz generation via embeddings?"
          options={quizOptions}
          selectedOption={selectedOption}
          correctOption="1"
          onSelectOption={setSelectedOption}
          showFeedback={showFeedback}
          questionNumber={1}
        />
        <div className="flex gap-2">
          <Button onClick={() => setShowFeedback(true)} disabled={!selectedOption}>Submit</Button>
          <Button variant="secondary" onClick={() => { setShowFeedback(false); setSelectedOption(undefined); }}>Reset</Button>
        </div>
      </Card>
    </div>
  );
}
