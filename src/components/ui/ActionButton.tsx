import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ButtonVariant = "green" | "primary" | "yellow" | "outline-white";

interface ActionButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  ariaLabel?: string;
  showArrow?: boolean;
  external?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  green:
    "bg-brand-700 text-white hover:bg-brand-800 shadow-[0_6px_18px_-6px_rgba(18,72,159,0.45)]",
  primary:
    "bg-brand-700 text-white hover:bg-brand-800 shadow-[0_6px_18px_-6px_rgba(18,72,159,0.45)]",
  yellow:
    "bg-accent-400 text-ink-900 hover:bg-accent-500 shadow-[0_6px_18px_-6px_rgba(245,216,0,0.45)]",
  "outline-white":
    "bg-white/10 text-white border border-white/30 hover:bg-white/20 backdrop-blur-sm",
};

export function ActionButton({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  className = "",
  ariaLabel,
  showArrow = true,
  external = false,
}: ActionButtonProps) {
  const classes = `group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-tight transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    const isInternalRoute = href.startsWith("/") && !external;
    if (isInternalRoute) {
      return (
        <Link
          href={href}
          onClick={onClick}
          className={classes}
          aria-label={ariaLabel}
        >
          {content}
        </Link>
      );
    }

    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
