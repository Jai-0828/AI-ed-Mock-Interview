import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Clock3,
  MessageSquareText,
  Target,
} from "lucide-react";

const InterviewPage = () => {
  return (
    <main className="container mx-auto px-4 py-24">
      <div className="mx-auto max-w-5xl space-y-10">
        <section className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-md border px-3 py-1 text-sm text-muted-foreground">
            <Brain className="h-4 w-4" />
            AI interview workspace
          </div>
          <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-end">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Practice interviews with sharper feedback.
              </h1>
              <p className="max-w-2xl text-muted-foreground md:text-lg">
                Start a focused mock session, answer realistic questions, and
                turn the results into a clear improvement plan.
              </p>
            </div>
            <Link
              href="/interview/mock"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              Start mock interview
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Target,
              title: "Role-specific rounds",
              text: "Tune the session around the job title, seniority, and focus area.",
            },
            {
              icon: MessageSquareText,
              title: "Answer framework",
              text: "Practice concise answers using STAR, tradeoff, and project-story prompts.",
            },
            {
              icon: Clock3,
              title: "Session rhythm",
              text: "Keep each round scoped so practice feels intense without becoming messy.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-lg border bg-card p-6 text-card-foreground"
            >
              <item.icon className="mb-4 h-6 w-6 text-primary" />
              <h2 className="mb-2 text-lg font-semibold">{item.title}</h2>
              <p className="text-sm text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
};

export default InterviewPage
