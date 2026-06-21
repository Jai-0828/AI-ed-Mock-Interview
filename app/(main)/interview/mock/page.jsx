"use client";

import { useMemo, useState } from "react";
import { Brain, BriefcaseBusiness, Clock3, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const focusQuestions = {
  technical: [
    "Walk me through a complex technical problem you solved recently.",
    "How would you debug a production issue with limited logs?",
    "Explain a tradeoff you made between performance and maintainability.",
  ],
  behavioral: [
    "Tell me about a time you handled unclear requirements.",
    "Describe a conflict with a teammate and how you resolved it.",
    "What feedback changed the way you work?",
  ],
  system: [
    "Design a scalable notification system for millions of users.",
    "How would you model reliability for a high-traffic API?",
    "What metrics would you use to detect system degradation?",
  ],
};

const MockInterviewPage = () => {
  const [role, setRole] = useState("Frontend Developer");
  const [level, setLevel] = useState("Mid-level");
  const [focus, setFocus] = useState("technical");

  const questions = useMemo(() => focusQuestions[focus], [focus]);

  return (
    <main className="container mx-auto px-4 py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[360px_1fr]">
        <section className="rounded-lg border bg-card p-6 text-card-foreground">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Brain className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">Mock setup</h1>
              <p className="text-sm text-muted-foreground">
                Shape this round before you begin.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="role">Target role</Label>
              <Input
                id="role"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Seniority</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Entry-level">Entry-level</SelectItem>
                  <SelectItem value="Mid-level">Mid-level</SelectItem>
                  <SelectItem value="Senior">Senior</SelectItem>
                  <SelectItem value="Lead">Lead</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Focus area</Label>
              <Select value={focus} onValueChange={setFocus}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose focus" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technical">Technical</SelectItem>
                  <SelectItem value="behavioral">Behavioral</SelectItem>
                  <SelectItem value="system">System design</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button className="w-full">
              <Play className="h-4 w-4" />
              Begin practice
            </Button>
          </div>
        </section>

        <section className="space-y-6">
          <div className="rounded-lg border bg-muted/30 p-6">
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <BriefcaseBusiness className="h-4 w-4" />
                {role || "Target role"}
              </span>
              <span>{level}</span>
              <span className="inline-flex items-center gap-2">
                <Clock3 className="h-4 w-4" />
                15 minute round
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight">
              Practice questions
            </h2>
          </div>

          <div className="grid gap-4">
            {questions.map((question, index) => (
              <article key={question} className="rounded-lg border bg-card p-5">
                <div className="mb-3 text-sm font-medium text-muted-foreground">
                  Question {index + 1}
                </div>
                <p className="text-lg font-medium">{question}</p>
                <div className="mt-4 rounded-md bg-background p-4 text-sm text-muted-foreground">
                  Answer goal: give context, describe your decision, explain the
                  result, and name one thing you would improve.
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default MockInterviewPage
