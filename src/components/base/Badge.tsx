import type { ReactNode } from "react";

const variants = {
  neutral: "border-border bg-secondary text-secondary-foreground",
  strong: "border-gold bg-accent text-accent-foreground",
};

interface BadgeProps {
  variant?: keyof typeof variants;
  children: ReactNode;
}

const Badge = ({ variant = "neutral", children }: BadgeProps) => (
  <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium ${variants[variant]}`}>
    {children}
  </span>
);

export default Badge;
