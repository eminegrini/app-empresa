import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
};

export function Button({ href, children, variant = "primary", className, type = "button", onClick }: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300",
    "disabled:cursor-not-allowed disabled:opacity-60",
    variant === "primary" && "bg-mint text-ink shadow-glow hover:-translate-y-0.5 hover:bg-[#7af1dc]",
    variant === "secondary" && "border border-white/15 bg-white/8 text-white hover:-translate-y-0.5 hover:border-mint/50 hover:bg-white/12",
    variant === "ghost" && "text-white/78 hover:text-white",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
