import Image from "next/image";
import Link from "next/link";

interface PageBannerProps {
  title: string;
  breadcrumb: string;
  parentBreadcrumb?: { label: string; href: string };
  image?: string;
}

export function PageBanner({
  title,
  breadcrumb,
  parentBreadcrumb,
  image = "/images/why-choose-bg.webp",
}: PageBannerProps) {
  return (
    <section
      aria-label={`${title} page header`}
      className="relative overflow-hidden bg-brand-950 py-14 text-center text-white sm:py-18 lg:py-20"
    >
      <Image
        src={image}
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-brand-950/85 via-brand-900/75 to-brand-950/90"
      />

      {/* Subtle ambient light rings matching the inner-page mockups */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-12 h-56 w-56 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-10 h-64 w-64 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[22%] top-8 h-3 w-3 rounded-full bg-white/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[18%] bottom-8 h-2.5 w-2.5 rounded-full bg-accent-400/35"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-white/75 sm:text-[13px]"
        >
          <Link href="/" className="transition hover:text-accent-400">
            Home
          </Link>
          {parentBreadcrumb && (
            <>
              <span aria-hidden="true">/</span>
              <Link
                href={parentBreadcrumb.href}
                className="transition hover:text-accent-400"
              >
                {parentBreadcrumb.label}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="text-white" aria-current="page">
            {breadcrumb}
          </span>
        </nav>

        <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[44px]">
          {title}
        </h1>
      </div>
    </section>
  );
}
