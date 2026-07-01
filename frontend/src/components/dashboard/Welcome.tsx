"use client";

import { Button } from "@nextui-org/react";
import { useEffect, useState } from "react";
import { ChevronRight, Sparkles } from "lucide-react";

interface WelcomeSectionProps {
  userName?: string;
}

export function WelcomeSection({ userName }: WelcomeSectionProps) {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  return (
    <div className="relative space-y-6 text-center py-16 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-sm text-slate-400">
          <Sparkles className="w-3 h-3 text-accent" />
          Welcome back
        </div>
        <h1 className="text-5xl font-extrabold text-white tracking-tight">
          {greeting}, <span className="text-gradient">{userName ? userName : "there"}</span>!
        </h1>
        <p className="text-slate-400 text-xl">
          Ready to book your perfect vehicle?
        </p>
      </div>

      <Button
        as="a"
        href="/dashboard/vehicles"
        size="lg"
        className="bg-gradient-accent text-white font-bold shadow-lg shadow-primary/25"
        radius="full"
        endContent={<ChevronRight className="w-4 h-4" />}>
        Book a Vehicle Now
      </Button>
    </div>
  );
}
