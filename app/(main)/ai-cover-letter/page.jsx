
import { PenLine, Sparkles, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const AICoverLettersPage = () => {
  return (
    <main className="container mx-auto px-4 py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[420px_1fr]">
        <section className="rounded-lg border bg-card p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <PenLine className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">Cover letter builder</h1>
              <p className="text-sm text-muted-foreground">
                Draft a focused letter for one role.
              </p>
            </div>
          </div>

          <form className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" placeholder="Acme Corp" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="jobTitle">Job title</Label>
              <Input id="jobTitle" placeholder="Product Engineer" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="jobDescription">Job description</Label>
              <Textarea
                id="jobDescription"
                className="min-h-40"
                placeholder="Paste the role description here..."
              />
            </div>
            <Button className="w-full">
              <Sparkles className="h-4 w-4" />
              Generate draft
            </Button>
          </form>
        </section>

        <section className="rounded-lg border bg-muted/30 p-6">
          <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Target className="h-4 w-4" />
            Draft preview
          </div>
          <div className="rounded-lg border bg-background p-6 text-muted-foreground">
            Your generated cover letter will appear here. Next enhancement:
            connect this form to Gemini and save drafts to Prisma.
          </div>
        </section>
      </div>
    </main>
  );
};

export default AICoverLettersPage;
