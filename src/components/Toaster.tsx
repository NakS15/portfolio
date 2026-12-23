"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import AnimatedCheck from "./AnimatedCheck";

type Toast = { id: number; title: string; detail?: string };
type Notify = (title: string, detail?: string) => void;

const ToastContext = createContext<Notify>(() => {});
const LIFETIME = 3600;
const VISIBLE = 3;

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [expanded, setExpanded] = useState(false);
  const nextId = useRef(0);
  const timers = useRef(new Map<number, number>());
  const reduce = useReducedMotion();

  const dismiss = useCallback((id: number) => {
    setToasts((all) => all.filter((t) => t.id !== id));
    window.clearTimeout(timers.current.get(id));
    timers.current.delete(id);
  }, []);

  const notify = useCallback<Notify>(
    (title, detail) => {
      const id = ++nextId.current;
      setToasts((all) => [...all, { id, title, detail }].slice(-6));
      timers.current.set(id, window.setTimeout(() => dismiss(id), LIFETIME));
    },
    [dismiss]
  );

  useEffect(() => {
    const map = timers.current;
    return () => map.forEach((t) => window.clearTimeout(t));
  }, []);

  const shown = toasts.slice(-VISIBLE);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <section
        aria-label="Notifications"
        aria-live="polite"
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        className="pointer-events-none fixed bottom-5 right-5 z-[90] w-[min(22rem,calc(100vw-2.5rem))]"
      >
        <ol className="relative">
          <AnimatePresence initial={false}>
            {shown.map((t, i) => {
              const depth = shown.length - 1 - i;
              const y = expanded ? -depth * 72 : -depth * 10;
              const scale = expanded ? 1 : 1 - depth * 0.05;
              return (
                <motion.li
                  key={t.id}
                  layout={!reduce}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: depth > 2 ? 0 : 1, y, scale }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: 40, transition: { duration: 0.2 } }}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  style={{ zIndex: 10 - depth, transformOrigin: "bottom center" }}
                  className="pointer-events-auto absolute inset-x-0 bottom-0 flex items-start gap-3 border border-rule-strong bg-paper-raised px-4 py-3 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.45)]"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center bg-signal text-paper">
                    <AnimatedCheck className="h-3 w-3" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{t.title}</span>
                    {t.detail ? <span className="mt-0.5 block truncate font-mono text-xs text-ink-muted">{t.detail}</span> : null}
                  </span>
                  <button
                    type="button"
                    onClick={() => dismiss(t.id)}
                    className="-mr-1 px-1 font-mono text-xs text-ink-muted hover:text-ink"
                    aria-label={`Dismiss: ${t.title}`}
                  >
                    ✕
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ol>
      </section>
    </ToastContext.Provider>
  );
}
