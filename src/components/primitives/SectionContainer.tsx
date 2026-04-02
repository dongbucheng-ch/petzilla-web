import { cn } from "@/lib/cn";

interface SectionContainerProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function SectionContainer({ id, className, children }: SectionContainerProps) {
  return (
    <section id={id} className={cn("py-14 md:py-20", className)}>
      <div className="container-base">{children}</div>
    </section>
  );
}
