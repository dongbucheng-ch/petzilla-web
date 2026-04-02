import type { ServiceItem } from "@/types/ui";

import { SectionContainer } from "@/components/primitives/SectionContainer";

interface ServiceSectionProps {
  items: ServiceItem[];
}

export function ServiceSection({ items }: ServiceSectionProps) {
  return (
    <SectionContainer id="services">
      <h2 className="section-title">Our Services</h2>
      <p className="section-subtitle">覆盖线上问诊、营养建议和长期训练支持。</p>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <article key={item.id} className="surface-card p-5 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-2)]">
            <div className="mb-4 h-10 w-10 rounded-[var(--radius-sm)] bg-[var(--color-peach)]" />
            <h3 className="font-[var(--font-heading)] text-[var(--font-size-h3)] leading-[var(--line-height-h3)] font-semibold">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">{item.description}</p>
            <p className="mt-4 text-sm font-semibold text-[var(--color-primary-active)]">{item.bullet}</p>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
