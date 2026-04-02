import Image from "next/image";

import { Button } from "@/components/primitives/Button";
import { SectionContainer } from "@/components/primitives/SectionContainer";

export function HeroSection() {
  return (
    <SectionContainer className="pt-9 md:pt-14">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          <p className="inline-flex items-center rounded-[var(--radius-pill)] bg-[var(--color-peach)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary-active)]">
            Caring Better
          </p>
          <h1 className="font-[var(--font-heading)] text-[var(--font-size-display)] leading-[var(--line-height-display)] font-bold tracking-tight">
            MawCare
            <span className="mt-2 block text-xl font-medium text-[var(--color-text-muted)] md:text-2xl">
              专业猫咪护理与线上咨询平台
            </span>
          </h1>
          <p className="max-w-xl text-[var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-text-muted)]">
            从日常问诊、营养管理到行为训练，提供完整且可持续的宠物健康服务体系。
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg">开始咨询</Button>
            <Button variant="secondary" size="lg">
              查看服务
            </Button>
          </div>
        </div>

        <div className="relative rounded-[var(--radius-lg)] bg-white p-3 shadow-[var(--shadow-2)]">
          <div className="absolute -left-6 -top-6 h-20 w-20 rounded-full bg-[radial-gradient(circle,#ffb88f_0%,#ff7a3d_65%,#f05d1f_100%)]" />
          <Image
            src="/images/cat-hero.svg"
            alt="MawCare 猫咪主视觉"
            width={720}
            height={860}
            priority
            className="relative w-full rounded-[calc(var(--radius-lg)-4px)]"
          />
          <div className="absolute bottom-6 right-6 rounded-[var(--radius-md)] bg-white px-4 py-3 shadow-[var(--shadow-1)]">
            <p className="text-xs text-[var(--color-text-muted)]">Active Clients</p>
            <p className="text-xl font-bold tracking-tight">13k+</p>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
