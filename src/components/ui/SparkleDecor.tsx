export function SparkleDecor({ className = "" }: { className?: string }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M16 2L18.6 13.4L30 16L18.6 18.6L16 30L13.4 18.6L2 16L13.4 13.4L16 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.35"
      />
    </svg>
  );
}
