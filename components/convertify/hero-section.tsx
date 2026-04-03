"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { LoadingState } from "@/components/convertify/loading-state";
import { ResultsSection } from "@/components/convertify/results-section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { analyzer } from "@/services/analysis/analyzer";
import type { LandingAnalysis } from "@/types/analysis";

const DEFAULT_INPUT =
  "A premium SaaS landing page for an AI analytics tool that helps product teams find conversion leaks and prioritize experiments faster.";

export function HeroSection() {
  const [input, setInput] = useState(DEFAULT_INPUT);
  const [analysis, setAnalysis] = useState<LandingAnalysis | null>(null);
  const [isPending, startTransition] = useTransition();
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const runAnalysis = () => {
    if (!input.trim()) {
      return;
    }

    startTransition(async () => {
      const nextAnalysis = await analyzer.analyze(input.trim());
      setAnalysis(nextAnalysis);
    });
  };

  useEffect(() => {
    if (analysis && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [analysis]);

  return (
    <main className="relative overflow-hidden">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 pb-20 pt-8 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-sky-300/15 bg-sky-300/8 p-2 shadow-[0_0_30px_rgba(56,189,248,0.2)]">
              <Sparkles className="h-5 w-5 text-sky-200" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold tracking-tight text-white">
                Convertify
              </p>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                Landing teardown engine
              </p>
            </div>
          </div>
        </header>

        <section className="flex flex-1 items-center py-14 sm:py-20">
          <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="space-y-8">
              <SectionHeading
                eyebrow="Sharper conversion critique"
                title="Get brutally honest feedback on your landing"
                description="Paste a landing page concept, product idea, or rough positioning draft and Convertify returns structured feedback on UX clarity, conversion friction, design decisions, and what to fix next."
              />
              <div className="flex flex-wrap gap-3 text-sm text-slate-300">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                  Structured teardown
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                  UX + conversion lens
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                  Premium design critique
                </span>
              </div>
            </div>

            <Card className="relative overflow-hidden p-5 sm:p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(125,211,252,0.18),transparent_40%)]" />
              <div className="relative space-y-5">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">
                    Input your landing
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-white">
                    Describe the offer, audience, and promise
                  </h2>
                </div>
                <label className="block">
                  <span className="sr-only">Landing description</span>
                  <textarea
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    rows={8}
                    placeholder="Explain your landing page, product idea, or positioning..."
                    className="min-h-56 w-full resize-none rounded-[28px] border border-white/10 bg-slate-950/65 px-5 py-4 text-base leading-7 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-sky-300/40 focus:bg-slate-950"
                  />
                </label>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-md text-sm leading-6 text-slate-400">
                    Mock insights for now. The service layer is already isolated for a later
                    OpenAI integration.
                  </p>
                  <Button
                    type="button"
                    onClick={runAnalysis}
                    disabled={isPending || !input.trim()}
                    className="min-w-48"
                  >
                    Analyze landing
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <div ref={resultsRef} className="space-y-8">
          <AnimatePresence mode="wait">
            {isPending ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
              >
                <LoadingState />
              </motion.div>
            ) : analysis ? (
              <ResultsSection key={analysis.id} analysis={analysis} onRegenerate={runAnalysis} />
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="p-8 sm:p-10">
                  <p className="text-sm uppercase tracking-[0.28em] text-sky-200/70">
                    Preview
                  </p>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                    Submit a landing description and Convertify will return a crisp first
                    impression, UX issues, conversion risks, design feedback, and specific next
                    moves.
                  </p>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
