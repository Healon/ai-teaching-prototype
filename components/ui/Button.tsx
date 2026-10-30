import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";
import { cx } from "./cx";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md border font-bold leading-[1.4] no-underline " +
  "transition-colors duration-150 ease-standard cursor-pointer " +
  "disabled:cursor-not-allowed disabled:border-line disabled:bg-input disabled:text-fg-disabled disabled:shadow-none";

const variants: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-cta text-on-cta shadow-glow hover:bg-cta-hover active:bg-cta-active",
  secondary: "border-line-input bg-transparent text-fg-strong hover:bg-input",
  ghost: "border-transparent bg-transparent text-fg-strong hover:bg-input",
  danger: "border-status-danger-fg bg-status-danger-bg text-status-danger-fg hover:bg-input",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-tap-lg px-5 py-2.5 text-base",
  sm: "min-h-tap px-4 py-2 text-sm",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cx(base, variants[variant], sizes[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** loading 時保留寬度並顯示「處理中…」（設計計畫 §8.7） */
  loading?: boolean;
  fullWidth?: boolean;
};

export function Button({ variant, size, loading, fullWidth, className, children, disabled, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, cx(fullWidth && "w-full", className))}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? "處理中…" : children}
    </button>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: ButtonSize };

export function ButtonLink({ variant, size, className, ...rest }: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, size, className)} {...rest} />;
}
