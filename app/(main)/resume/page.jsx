import { FileText, ListChecks, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const ResumePage = () => {
  return (
    <main className="container mx-auto px-4 py-24">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-end">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-md border px-3 py-1 text-sm text-muted-foreground">
              <FileText className="h-4 w-4" />
              Resume workspace
            </div>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Build a resume that fits the role.
            </h1>
            <p className="max-w-2xl text-muted-foreground md:text-lg">
              Start with your experience, then turn it into stronger bullets,
              cleaner structure, and an ATS-friendly story.
            </p>
          </div>
          <Button>
            <Sparkles className="h-4 w-4" />
            Improve resume
          </Button>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-lg border bg-card p-6">
            <Textarea
              className="min-h-[420px] resize-none"
              placeholder="Paste your current resume or draft your experience here..."
            />
          </div>
          <aside className="rounded-lg border bg-muted/30 p-6">
            <div className="mb-5 flex items-center gap-2">
              <ListChecks className="h-5 w-5" />
              <h2 className="font-semibold">ATS checklist</h2>
            </div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>Use role-specific keywords from the job description.</li>
              <li>Lead bullets with impact and measurable outcomes.</li>
              <li>Keep formatting simple and easy to parse.</li>
              <li>Group skills by category when the list grows long.</li>
            </ul>
          </aside>
        </section>
      </div>
    </main>
  );
};

export default ResumePage;
