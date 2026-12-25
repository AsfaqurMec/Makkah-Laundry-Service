interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({
  variant = "light",
  className = "",
}: BrandLogoProps) {
  const isDarkBg = variant === "dark";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="44"
        height="44"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Back folded linen ribbon */}
        <path
          d="M9 48L21 18C22.4 14.5 27.2 14.5 28.6 18L36 36.5L28 48H9Z"
          fill={isDarkBg ? "#ffffff" : "#0d3270"}
        />
        {/* Front dynamic wave ribbon */}
        <path
          d="M27.5 48L37 22C38.4 18.2 43.6 18.2 45 22L55 48H43.5L40.5 39L37 48H27.5Z"
          fill={isDarkBg ? "#60a5fa" : "#2563eb"}
        />
        {/* Crisp gold folded edge accent */}
        <path
          d="M25.5 16L32 31.5L38.5 20"
          stroke="#f5d800"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Fresh floating bubble */}
        <circle
          cx="51"
          cy="14"
          r="4"
          fill={isDarkBg ? "#f5d800" : "#60a5fa"}
        />
      </svg>

      <span className="flex flex-col leading-[0.98] tracking-tight">
        <span
          className={`text-[18px] font-extrabold tracking-[0.06em] ${
            isDarkBg ? "text-white" : "text-brand-900"
          }`}
        >
          MAKKAH
        </span>
        <span
          className={`mt-0.5 text-[10px] font-bold tracking-[0.15em] ${
            isDarkBg ? "text-accent-400" : "text-brand-600"
          }`}
        >
          LAUNDRY SERVICE
        </span>
      </span>
    </span>
  );
}
