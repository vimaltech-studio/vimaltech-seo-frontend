"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface FaqAccordionItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqAccordionItem[];
  numbered?: boolean;
}

export function FaqAccordion({ items, numbered = false }: FaqAccordionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggleItem(index: number) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <div className="space-y-3">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div
            key={faq.question}
            className="rounded-lg border border-[var(--color-border)] bg-white transition-colors hover:border-slate-300"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(idx)}
                className="flex w-full items-center justify-between gap-4 rounded-lg px-5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] sm:px-6 sm:py-5"
              >
                <span className="flex items-baseline gap-3">
                  {numbered && (
                    <span className="shrink-0 font-mono text-xs font-semibold text-[var(--color-primary)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  )}
                  <span className="text-sm font-bold text-[var(--color-text-main)] sm:text-base">
                    {faq.question}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-5 w-5 shrink-0 text-[var(--color-text-secondary)] transition-transform duration-200",
                    isOpen && "rotate-180 text-[var(--color-primary)]"
                  )}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t border-[var(--color-border)] px-5 pb-5 pt-4 sm:px-6 sm:pb-6"
            >
              <p
                className={cn(
                  "max-w-3xl text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base",
                  numbered && "pl-7"
                )}
              >
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
