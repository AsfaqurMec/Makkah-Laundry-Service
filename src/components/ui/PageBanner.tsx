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
      className="relative overflow-hidden bg-brand-950 py-16 text-surface sm:py-22 lg:py-26"
    >
      <Image
        src={image}
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-brand-950/92 via-brand-950/78 to-brand-950/65"
      />
      <div
        aria-hidden="true"
        className="bg-sanctuary-grid pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-surface/70"
        >
          <span aria-hidden="true" className="h-px w-7 bg-accent-400" />
          <Link href="/" className="transition hover:text-accent-300">
            Home
          </Link>
          {parentBreadcrumb && (
            <>
              <span aria-hidden="true" className="text-surface/35">/</span>
              <Link
                href={parentBreadcrumb.href}
                className="transition hover:text-accent-300"
              >
                {parentBreadcrumb.label}
              </Link>
            </>
          )}
          <span aria-hidden="true" className="text-surface/35">/</span>
          <span className="text-accent-300" aria-current="page">
            {breadcrumb}
          </span>
        </nav>

        <h1 className="mt-4 max-w-3xl font-display text-[42px] font-semibold leading-[1.04] tracking-[-0.015em] text-surface sm:text-[54px] lg:text-[62px]">
          {title}
        </h1>
      </div>
    </section>
  );
}
