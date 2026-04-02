import { InputField } from "@/components/primitives/InputField";
import { SectionContainer } from "@/components/primitives/SectionContainer";

export function FooterSection() {
  return (
    <SectionContainer className="bg-[var(--color-navy)] text-white">
      <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="font-[var(--font-heading)] text-2xl font-bold">MawCare</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
            构建猫咪护理新体验：咨询、营养、训练与长期健康档案一体化管理。
          </p>
        </div>

        <form className="surface-card space-y-4 p-5 text-[var(--color-text)]">
          <h3 className="font-[var(--font-heading)] text-lg font-semibold">订阅健康资讯</h3>
          <InputField label="邮箱" placeholder="name@example.com" />
          <button type="submit" className="btn-primary h-11 w-full cursor-pointer font-semibold">
            订阅
          </button>
        </form>
      </div>
      <p className="mt-10 text-center text-xs text-white/65">© 2026 MawCare. All rights reserved.</p>
    </SectionContainer>
  );
}
