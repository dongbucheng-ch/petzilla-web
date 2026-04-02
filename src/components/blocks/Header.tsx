import { Button } from "@/components/primitives/Button";

const navItems = ["服务", "咨询", "产品", "训练", "FAQ"];

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--color-border)] bg-white/85 backdrop-blur">
      <div className="container-base flex h-[72px] items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-[var(--color-primary)]/20 ring-2 ring-[var(--color-primary)]/30" />
          <p className="font-[var(--font-heading)] text-lg font-bold tracking-tight">MawCare</p>
        </div>

        <nav className="hidden items-center gap-7 text-sm text-[var(--color-text-muted)] md:flex">
          {navItems.map((item) => (
            <a key={item} href="#" className="transition hover:text-[var(--color-text)]">
              {item}
            </a>
          ))}
        </nav>

        <Button size="sm">立即预约</Button>
      </div>
    </header>
  );
}
