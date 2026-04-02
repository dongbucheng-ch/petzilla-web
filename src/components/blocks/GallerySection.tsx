import { SectionContainer } from "@/components/primitives/SectionContainer";

const galleryItems = [
  "Recovery Journey",
  "Healthy Daily Routine",
  "Happy Interaction",
];

export function GallerySection() {
  return (
    <SectionContainer>
      <h2 className="section-title">The Reflection of Groomed Cats</h2>
      <p className="section-subtitle">精选护理案例，展示阶段性改善结果。</p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {galleryItems.map((title, index) => (
          <article key={title} className="surface-card overflow-hidden">
            <div
              className="h-52"
              style={{
                background:
                  index % 2 === 0
                    ? "linear-gradient(135deg, #fff1e8 0%, #ffd3bf 100%)"
                    : "linear-gradient(135deg, #ffe0d1 0%, #ffb88f 100%)",
              }}
            />
            <div className="p-4">
              <h3 className="font-[var(--font-heading)] text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">Case #{index + 1}</p>
            </div>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
