"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Section from "./Section";
import { suggestedQuestions } from "@/lib/bio";

type Source = "ai" | "fallback" | "blocked";
type Msg = { id: number; role: "user" | "assistant"; content: string; source?: Source };

const sourceLabel: Record<Source, string> = {
  ai: "model answer",
  fallback: "prewritten answer",
  blocked: "out of scope",
};

export default function AskAI() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [clearing, setClearing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const reduce = useReducedMotion();

  function scrollToEnd() {
    requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    });
  }

  async function ask(question: string) {
    const q = question.trim();
    if (!q || loading) return;
    setError("");
    setInput("");
    setMessages((m) => [...m, { id: ++nextId.current, role: "user", content: q }]);
    setLoading(true);
    scrollToEnd();

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Something went wrong.");
      setMessages((m) => [...m, { id: ++nextId.current, role: "assistant", content: data.answer, source: data.source }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
      scrollToEnd();
    }
  }

  function clear() {
    if (messages.length === 0) return;
    setError("");
    setClearing(true);
    setMessages([]);
  }

  const hasTranscript = messages.length > 0 || loading || Boolean(error) || clearing;

  return (
    <Section id="ask" number="04" label="Ask" title="Ask about my work.">
      <div className="grid gap-8 md:grid-cols-12 md:gap-x-8">
        <p className="text-pretty text-sm leading-relaxed text-ink-muted md:col-span-3">
          Answers come from a written brief of my experience. Each reply is marked as a model answer
          or a prewritten one, and questions outside the brief are declined.
        </p>

        <div className="border border-rule-strong bg-paper-raised md:col-span-9">
          <div
            ref={scrollRef}
            aria-live="polite"
            className={`max-h-[26rem] overflow-y-auto ${hasTranscript ? "px-4 py-5 md:px-6" : ""}`}
          >
            {messages.length > 0 ? (
              <div className="mb-3 flex justify-end">
                <button
                  type="button"
                  onClick={clear}
                  disabled={loading}
                  className="link-rule font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted hover:text-ink disabled:opacity-40"
                >
                  Clear transcript
                </button>
              </div>
            ) : null}

            <AnimatePresence initial={false} onExitComplete={() => setClearing(false)}>
              {messages.map((m, i) => (
                <motion.div
                  key={m.id}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={
                    reduce
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          height: 0,
                          x: -16,
                          transition: { duration: 0.32, delay: (messages.length - 1 - i) * 0.05, ease: [0.4, 0, 0.2, 1] },
                        }
                  }
                  transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-1.5 pb-5 md:grid-cols-[7.5rem_1fr] md:gap-4">
                    <p className="pt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                      {m.role === "user" ? "You" : m.source ? sourceLabel[m.source] : "Answer"}
                    </p>
                    <p className={`max-w-2xl text-pretty leading-relaxed ${m.role === "user" ? "font-medium text-ink" : "text-ink-soft"}`}>
                      {m.content}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {loading ? (
              <p className="font-mono text-xs text-ink-muted" role="status">
                Thinking<span className="animate-pulse">…</span>
              </p>
            ) : null}
            {error ? <p className="text-sm text-signal">{error}</p> : null}
          </div>

          <div className={`p-4 md:p-5 ${hasTranscript ? "border-t border-rule" : ""}`}>
            <p id="ask-suggestions" className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Try one
            </p>
            <ul aria-labelledby="ask-suggestions" className="mb-4 flex flex-wrap gap-2">
              {suggestedQuestions.map((q) => (
                <li key={q}>
                  <button
                    type="button"
                    onClick={() => ask(q)}
                    disabled={loading}
                    className="border border-rule px-3 py-1.5 text-left text-sm text-ink-soft transition-colors hover:border-ink hover:text-ink disabled:opacity-40"
                  >
                    {q}
                  </button>
                </li>
              ))}
            </ul>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-stretch border border-ink focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-signal"
            >
              <label htmlFor="ask-input" className="sr-only">
                Ask a question about Nakul
              </label>
              <input
                id="ask-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Or ask your own question"
                autoComplete="off"
                maxLength={500}
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex items-center gap-2 bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-signal disabled:cursor-not-allowed disabled:opacity-40"
              >
                Ask <ArrowRight aria-hidden="true" weight="bold" className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
}
