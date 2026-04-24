import { ChatAssistant } from "@/components/ChatAssistant";
import { Timeline } from "@/components/Timeline";
import { Checklist } from "@/components/Checklist";
import { StepsGuide } from "@/components/StepsGuide";
import { MythVsFact } from "@/components/MythVsFact";
import { DoubtSolver } from "@/components/DoubtSolver";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Vote, Sparkles } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-hero text-primary-foreground shadow-soft">
              <Vote className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold leading-tight sm:text-lg">
                Smart Election Guide
              </h1>
              <p className="text-[11px] text-muted-foreground">
                Your friendly voting mentor 🇮🇳
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>
        <div className="h-1 bg-gradient-tricolor" />
      </header>

      {/* Hero */}
      <section className="container py-8 sm:py-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-semibold shadow-soft">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>For first-time voters • Hindi + English</span>
          </div>
          <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Vote with{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              confidence
            </span>
            , step by step.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
            Chat with your friendly election guide, follow a simple checklist,
            and become 100% ready to cast your vote — bilkul aasan tarike se.
          </p>
        </div>
      </section>

      {/* Main grid: chat + checklist side by side */}
      <section className="container pb-10">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <ChatAssistant />
          <Checklist />
        </div>
      </section>

      {/* Tabs section */}
      <section className="container pb-16">
        <Tabs defaultValue="steps" className="w-full">
          <TabsList className="mx-auto flex h-auto w-full max-w-2xl flex-wrap justify-center gap-1 rounded-full bg-muted p-1.5">
            <TabsTrigger value="steps" className="rounded-full data-[state=active]:bg-gradient-hero data-[state=active]:text-primary-foreground">
              📋 Step Guide
            </TabsTrigger>
            <TabsTrigger value="timeline" className="rounded-full data-[state=active]:bg-gradient-hero data-[state=active]:text-primary-foreground">
              📅 Timeline
            </TabsTrigger>
            <TabsTrigger value="doubts" className="rounded-full data-[state=active]:bg-gradient-hero data-[state=active]:text-primary-foreground">
              ❓ Doubts
            </TabsTrigger>
            <TabsTrigger value="myths" className="rounded-full data-[state=active]:bg-gradient-hero data-[state=active]:text-primary-foreground">
              🧪 Myth vs Fact
            </TabsTrigger>
          </TabsList>

          <div className="mt-6">
            <TabsContent value="steps" className="mt-0">
              <StepsGuide />
            </TabsContent>
            <TabsContent value="timeline" className="mt-0">
              <Timeline />
            </TabsContent>
            <TabsContent value="doubts" className="mt-0">
              <DoubtSolver />
            </TabsContent>
            <TabsContent value="myths" className="mt-0">
              <MythVsFact />
            </TabsContent>
          </div>
        </Tabs>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card/50 py-6">
        <div className="container text-center text-xs text-muted-foreground">
          <p>Made with ❤️ for every Indian voter. Information based on Election Commission of India guidelines.</p>
          <p className="mt-1">Your vote, your voice. 🗳️</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
