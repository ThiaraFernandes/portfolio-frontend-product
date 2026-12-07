import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-lg border px-5 py-2 text-base font-medium transition-colors duration-200";

const variants = {
  primary: "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "border-input text-foreground hover:border-primary hover:text-primary",
};

interface CommonProps {
  variant?: keyof typeof variants;
  children: ReactNode;
}

type LinkProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type ActionProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

const isLink = (props: LinkProps | ActionProps): props is LinkProps => typeof props.href === "string";

/** Com `href` é um link de navegação; sem `href` é um botão de ação. */
const Button = (props: LinkProps | ActionProps) => {
  if (isLink(props)) {
    const { variant = "primary", className, children, href, ...rest } = props;
    const external = href.startsWith("http");

    return (
      <a
        href={href}
        className={cn(base, variants[variant], className)}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        {...rest}
      >
        {children}
        {external && (
          <>
            <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only">(abre em nova aba)</span>
          </>
        )}
      </a>
    );
  }

  const { variant = "primary", className, children, type = "button", ...rest } = props as ActionProps;

  return (
    <button type={type} className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </button>
  );
};

export default Button;
