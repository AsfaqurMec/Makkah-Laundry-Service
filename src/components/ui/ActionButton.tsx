import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ButtonVariant =
  | "green"
  | "primary"
  | "yellow"
  | "brass"
  | "white"
  | "outline"
  | "outline-white";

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
    "bg-[#123526] text-white border-2 border-[#123526] hover:bg-[#0a2117] hover:border-[#0a2117] shadow-sm",
  primary:
    "bg-[#123526] text-white border-2 border-[#123526] hover:bg-[#0a2117] hover:border-[#0a2117] shadow-sm",
  yellow:
    "bg-[#d9ab4e] text-[#091812] border-2 border-[#d9ab4e] hover:bg-[#e7be6b] hover:border-[#e7be6b] shadow-sm",
  brass:
    "bg-[#d9ab4e] text-[#091812] border-2 border-[#d9ab4e] hover:bg-[#e7be6b] hover:border-[#e7be6b] shadow-sm",
  white:
    "bg-white text-[#102b20] border-2 border-white hover:bg-[#f1ece1] hover:border-[#f1ece1] shadow-sm",
  outline:
    "bg-white text-[#123526] border-2 border-[#123526] hover:bg-[#123526] hover:text-white",
  "outline-white":
    "bg-white/15 text-white border-2 border-white/85 backdrop-blur-sm hover:bg-white hover:text-[#102b20]",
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
  const classes = `group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md px-6 py-3 text-[13.5px] font-bold tracking-[0.01em] leading-none transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9ab4e] active:translate-y-px ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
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
