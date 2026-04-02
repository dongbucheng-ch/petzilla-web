import { SectionContainer } from "@/components/primitives/SectionContainer";

const trainingItems = [
  {
    title: "Behavior Assessment",
    description: "行为基线评估，定位压力源与触发场景。",
  },
  {
    title: "Action Plan",
    description: "输出逐日训练动作清单与奖惩建议。",
  },
  {
    title: "Weekly Review",
    description: "每周复盘训练效果，滚动调整下一阶段目标。",
  },
];

export function TrainingSection() {
  return (
    <SectionContainer className="bg-white">
      <h2 className="section-title">Behavior Training</h2>
      <p className="section-subtitle">让训练可量化、可复盘、可持续。</p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {trainingItems.map((item) => (
          <article key={item.title} className="surface-card p-5">
            <h3 className="font-[var(--font-heading)] text-xl font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-[var(--color-text-muted)]">{item.description}</p>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
