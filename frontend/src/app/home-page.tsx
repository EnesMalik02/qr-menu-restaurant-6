import { useEffect } from "react";
import { site } from "@/app/site";
import { content } from "@/app/content";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { enabledLegalSlugs, legalPath } from "@/features/legal/pages";
import { legalCopy } from "@/features/legal/copy";
import { MenuSection } from "@/app/sections/menu-section";
import { HoursSection, StorySection } from "@/app/sections/info-sections";
import { WRAP } from "@/app/sections/shared";

function Logo({ className = "size-9" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" className={className}>
      <rect width="64" height="64" rx="16" fill="#2b1a12" />
      <circle cx="32" cy="34" r="19" fill="none" stroke="#f0b24a" strokeWidth="3" />
      <circle cx="32" cy="34" r="12" fill="#c8502d" />
      <path
        d="M26 12c-3 3 3 5 0 8M34 10c-3 3 3 5 0 8"
        fill="none"
        stroke="#f6ecd9"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function QrGlyph() {
  const cells = [
    "1110100111",
    "1010011101",
    "1110110101",
    "0000101000",
    "1011011110",
    "0100110010",
    "1110001101",
    "1010111001",
    "1110010110",
    "0001101011",
  ];
  return (
    <svg aria-hidden viewBox="0 0 10 10" className="size-14 shrink-0 text-[#2b1a12]">
      {cells.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="0.92" height="0.92" rx="0.15" fill="currentColor" /> : null,
        ),
      )}
    </svg>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 text-[#f6ecd9]">
      <div className={`${WRAP} flex min-h-16 items-center justify-between gap-3 pt-2`}>
        <a href="/" className="flex min-h-11 items-center gap-3">
          <Logo />
          <span className="font-heading text-2xl font-semibold tracking-tight">{site.name}</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-3">
          <nav aria-label="Ana gezinme" className="hidden items-center gap-1 md:flex">
            {content.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors duration-200 hover:bg-white/15"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const h = content.hero;
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#1c120c] text-[#f6ecd9] md:items-center"
    >
      <img
        src="/images/hero-pasta.jpg"
        alt={h.photoAlt}
        width={853}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-[50%_62%] motion-safe:animate-[drift_5s_ease-in-out_infinite_alternate]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(24,13,8,0.96)_8%,rgba(24,13,8,0.55)_55%,rgba(24,13,8,0.7))] md:bg-[linear-gradient(100deg,rgba(24,13,8,0.94)_20%,rgba(24,13,8,0.55)_58%,rgba(24,13,8,0.15))]"
      />
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] items-end gap-10 pb-12 pt-32 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:pb-20`}>
        <div>
          <p
            className="rise mb-5 inline-flex items-center gap-2 rounded-full border border-[#f0b24a]/50 px-3.5 py-1.5 text-sm font-medium text-[#f0b24a]"
            style={{ "--d": "0ms" } as React.CSSProperties}
          >
            <span aria-hidden className="size-1.5 rounded-full bg-[#f0b24a]" />
            {h.kicker}
          </p>
          <h1
            id="hero-title"
            className="rise font-heading text-[2.9rem] font-semibold leading-[0.98] tracking-tight sm:text-7xl lg:text-[6.5rem]"
            style={{ "--d": "100ms" } as React.CSSProperties}
          >
            <span className="whitespace-nowrap">{h.title[0]} {h.title[1]}</span>
            <br />
            <span className="whitespace-nowrap font-light italic text-[#f0b24a]">
              {h.title[2]} {h.title[3]}
            </span>
          </h1>
          <p
            className="rise mt-6 max-w-md text-lg leading-relaxed text-[#f6ecd9]/85"
            style={{ "--d": "250ms" } as React.CSSProperties}
          >
            {h.lede}
          </p>
          <div
            className="rise mt-8 flex flex-wrap gap-3"
            style={{ "--d": "380ms" } as React.CSSProperties}
          >
            <a
              href={h.primary.href}
              className="inline-flex min-h-12 items-center rounded-full bg-[#f0b24a] px-7 text-base font-semibold text-[#2b1a12] transition duration-200 hover:-translate-y-0.5 hover:bg-[#f7c36b] active:translate-y-0 active:scale-[0.98]"
            >
              {h.primary.label}
            </a>
            <a
              href={h.secondary.href}
              className="inline-flex min-h-12 items-center rounded-full border border-[#f6ecd9]/50 px-7 text-base font-medium transition duration-200 hover:bg-white/10 active:scale-[0.98]"
            >
              {h.secondary.label}
            </a>
          </div>
        </div>
        <div className="hidden justify-self-end pb-2 md:block">
          <Tent />
        </div>
      </div>
    </section>
  );
}

function Tent() {
  const h = content.hero;
  return (
    <div
      className="w-64 rotate-[-3deg] rounded-sm bg-[#f6ecd9] motion-safe:animate-[settle_0.9s_0.45s_var(--ease-standard)_both] p-5 text-[#2b1a12] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.7)] ring-1 ring-black/10"
      style={{ "--tilt": "-3deg" } as React.CSSProperties}
    >
      <div className="flex items-center justify-between border-b border-dashed border-[#2b1a12]/30 pb-3">
        <span className="font-heading text-lg font-semibold">{site.name}</span>
        <span className="text-xs font-semibold tracking-widest text-[#a8401f]">{h.kicker.toUpperCase()}</span>
      </div>
      <div className="mt-4 flex items-center gap-4">
        <QrGlyph />
        <p className="font-heading text-xl leading-snug">
          {h.tent.title}
          <br />
          <em className="text-[#a8401f]">{h.tent.body}</em>
        </p>
      </div>
    </div>
  );
}

function Footer() {
  const f = content.footer;
  const legal = legalCopy[site.locale];
  const c = content.contact;
  const link = "flex min-h-11 items-center text-sm text-[#f6ecd9]/75 transition-colors hover:text-[#f0b24a]";
  return (
    <footer className="bg-[#1c120c] text-[#f6ecd9]">
      <div className={`${WRAP} grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]`}>
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="font-heading text-3xl font-semibold">{site.name}</span>
          </div>
          <p className="mt-4 leading-relaxed text-[#f6ecd9]/75">{f.line}</p>
        </div>
        <nav aria-label={f.navLabel}>
          <ul>
            {content.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={legal.navLabel}>
          <ul>
            {c.phone && (
              <li>
                <a href={`tel:${c.phone}`} className={link}>
                  {c.phone}
                </a>
              </li>
            )}
            {c.address && <li className="py-2 text-sm text-[#f6ecd9]/75">{c.address}</li>}
            {c.instagram && (
              <li>
                <a href={c.instagram} className={link}>
                  Instagram
                </a>
              </li>
            )}
            {enabledLegalSlugs().map((slug) => (
              <li key={slug}>
                <a href={legalPath(slug)} className={link}>
                  {legal.titles[slug]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className={`${WRAP} flex flex-wrap gap-x-4 py-2 text-xs text-[#f6ecd9]/60`}>
          <a href={f.photoCreditUrl} className="flex min-h-11 items-center underline-offset-4 hover:underline">
            {f.photoCredit}
          </a>
          <a href={f.licenseUrl} className="flex min-h-11 items-center underline-offset-4 hover:underline">
            {f.licenseLabel}
          </a>
        </p>
      </div>
    </footer>
  );
}

export function HomePage() {
  useEffect(() => {
    document.documentElement.lang = site.locale;
    document.title = `${site.name} · Menü`;
  }, []);
  return (
    <div className="overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <StorySection />
        <HoursSection />
      </main>
      <Footer />
    </div>
  );
}
