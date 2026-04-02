import type { ProductItem } from "@/types/ui";

import { Button } from "@/components/primitives/Button";
import { SectionContainer } from "@/components/primitives/SectionContainer";

interface ProductSectionProps {
  items: ProductItem[];
}

export function ProductSection({ items }: ProductSectionProps) {
  return (
    <SectionContainer id="products">
      <h2 className="section-title">Healthy Cat Food Options</h2>
      <p className="section-subtitle">针对不同成长阶段的营养方案。</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <article key={item.id} className="surface-card overflow-hidden">
            <div className="h-36 bg-[linear-gradient(135deg,#ffd3bf_0%,#ff7a3d_100%)]" />
            <div className="space-y-3 p-4">
              <h3 className="font-[var(--font-heading)] text-lg font-semibold">{item.name}</h3>
              <p className="text-sm leading-6 text-[var(--color-text-muted)]">{item.summary}</p>
              <p className="text-sm font-semibold text-[var(--color-text)]">{item.priceText}</p>
              <Button size="sm" className="w-full">
                立即查看
              </Button>
            </div>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
