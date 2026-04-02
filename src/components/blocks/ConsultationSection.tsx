import { Button } from "@/components/primitives/Button";
import { SectionContainer } from "@/components/primitives/SectionContainer";

const steps = [
  "提交猫咪症状与基础信息",
  "医生在 30 分钟内给出初步诊断",
  "基于反馈继续跟踪与复诊",
];

export function ConsultationSection() {
  return (
    <SectionContainer className="bg-white">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="section-title">Virtual Consultation</h2>
          <p className="section-subtitle">把线下复杂流程压缩为 3 个简单步骤。</p>
          <ul className="mt-6 grid gap-3">
            {steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3 rounded-[var(--radius-sm)] bg-[var(--color-bg)] px-4 py-3">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-bold text-white">
                  {index + 1}
                </span>
                <span className="text-sm leading-6 text-[var(--color-text)]">{step}</span>
              </li>
            ))}
          </ul>
          <Button className="mt-6" size="lg">
            预约咨询时段
          </Button>
        </div>

        <aside className="surface-card relative overflow-hidden p-6">
          <div className="absolute -bottom-10 -right-8 h-40 w-40 rounded-full bg-[var(--color-peach)]" />
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-primary-active)]">
            Why MawCare
          </p>
          <h3 className="mt-3 font-[var(--font-heading)] text-2xl font-bold">专业团队 + 数据化回访</h3>
          <p className="mt-3 max-w-md text-sm leading-6 text-[var(--color-text-muted)]">
            每次咨询都会自动沉淀健康记录，生成阶段报告，帮助你持续观察猫咪状态变化。
          </p>
        </aside>
      </div>
    </SectionContainer>
  );
}
