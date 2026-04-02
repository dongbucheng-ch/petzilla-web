"use client";

import { useState } from "react";

import type { FaqItem } from "@/types/ui";

import { SectionContainer } from "@/components/primitives/SectionContainer";
import { cn } from "@/lib/cn";

interface FaqSectionProps {
  items: FaqItem[];
}

export function FaqSection({ items }: FaqSectionProps) {
  const [openId, setOpenId] = useState(items[0]?.id ?? "");

  return (
    <SectionContainer id="faq" className="bg-white">
      <h2 className="section-title text-center">FAQ</h2>
      <p className="section-subtitle text-center">常见问题快速查看</p>

      <div className="mx-auto mt-8 max-w-3xl space-y-3">
        {items.map((item) => {
          const isOpen = openId === item.id;

          return (
            <article key={item.id} className="surface-card overflow-hidden">
              <button
                type="button"
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                onClick={() => setOpenId(isOpen ? "" : item.id)}
                aria-expanded={isOpen}
              >
                <span className="font-medium text-[var(--color-text)]">{item.question}</span>
                <span
                  className={cn(
                    "inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--color-border)] text-sm transition-transform",
                    isOpen && "rotate-45"
                  )}
                  aria-hidden
                >
                  +
                </span>
              </button>
              {isOpen ? <p className="border-t border-[var(--color-border)] px-5 py-4 text-sm leading-6 text-[var(--color-text-muted)]">{item.answer}</p> : null}
            </article>
          );
        })}
      </div>
    </SectionContainer>
  );
}
