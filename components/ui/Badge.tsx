import { cn } from "@/lib/utils";

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex rounded-full border border-mint/20 bg-mint/10 px-3 py-1 text-xs font-semibold text-mint", className)}>
      {children}
    </span>
  );
}
