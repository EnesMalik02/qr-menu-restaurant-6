import { content } from "@/app/content";
import { DishArt } from "./dish-art";
import { Reveal, WRAP } from "./shared";

const tile = "absolute overflow-hidden rounded-2xl shadow-[0_24px_50px_-16px_rgba(0,0,0,0.8)] ring-1 ring-white/10";

export function StorySection() {
  const s = content.story;
  return (
    <section id="hikaye" aria-labelledby="story-title" className="scroll-mt-4 overflow-hidden bg-[#1c120c] text-[#f6ecd9]">
      <div className={`${WRAP} grid items-center gap-14 py-20 md:grid-cols-[1.1fr_1fr] md:gap-20 md:py-32`}>
        <Reveal>
          <h2 id="story-title" className="text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
            {s.title[0]}
            <br />
            <span className="font-light italic text-[#f0b24a]">{s.title[1]}</span>
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-[#f6ecd9]/85">
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-10 border-l-2 border-[#f0b24a] pl-5 font-heading text-2xl italic text-[#f0b24a]">{s.quote}</p>
        </Reveal>
        <Reveal delay={120} className="relative mx-auto aspect-[5/5] w-full max-w-md md:max-w-none">
          <div aria-hidden className="absolute inset-0">
            <div className={`${tile} left-0 top-[6%] size-[62%] -rotate-6`}>
              <DishArt kind="manti" className="size-full" />
            </div>
            <div className={`${tile} right-0 top-0 size-[44%] rotate-6`}>
              <DishArt kind="kunefe" className="size-full" />
            </div>
            <div className={`${tile} bottom-0 right-[6%] size-[56%] rotate-3`}>
              <DishArt kind="soup" className="size-full" />
            </div>
            <div className={`${tile} bottom-[4%] left-[4%] size-[34%] -rotate-3`}>
              <DishArt kind="tea" className="size-full" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const DAY_NAMES = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

function Sign({ today, hours }: { today: string; hours: string }) {
  const h = content.hours;
  return (
    <div className="relative mx-auto w-full max-w-sm pt-14">
      <svg aria-hidden viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-16 w-full text-foreground/50">
        <path d="M18 0L50 58M82 0L50 58" stroke="currentColor" strokeWidth="0.8" fill="none" vectorEffect="non-scaling-stroke" />
        <circle cx="50" cy="58" r="1.6" fill="currentColor" />
      </svg>
      <div className="rotate-2 rounded-[1.75rem] bg-[#2b1a12] p-3 text-[#f6ecd9] shadow-[0_30px_60px_-24px_rgba(43,26,18,0.8)] transition-transform duration-500 hover:rotate-0">
        <div className="rounded-[1.25rem] border border-dashed border-[#f0b24a]/60 px-7 py-9 text-center">
          <p className="font-heading text-lg italic text-[#f0b24a]">{h.sign}</p>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#f6ecd9]/70">
            {h.today} · {today}
          </p>
          <p className="mt-2 whitespace-nowrap font-heading text-3xl font-semibold tabular-nums sm:text-4xl">{hours}</p>
        </div>
      </div>
    </div>
  );
}

export function HoursSection() {
  const h = content.hours;
  const c = content.contact;
  const todayName = DAY_NAMES[new Date().getDay()];
  const todayHours = content.openingHours.find((d) => d.day === todayName)?.hours ?? "";
  const hasPlace = Boolean(c.address || c.mapUrl);
  const mapHref = c.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address)}`;
  const action =
    "inline-flex min-h-12 items-center rounded-full px-7 text-base font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

  return (
    <section id="bilgi" aria-labelledby="hours-title" className="scroll-mt-4 bg-background">
      <div className={`${WRAP} grid gap-14 py-20 md:grid-cols-[1.15fr_1fr] md:gap-20 md:py-32`}>
        <Reveal>
          <h2 id="hours-title" className="text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
            {h.title}
            <span className="text-brand">.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{h.lede}</p>
          <dl className="mt-8 max-w-xl">
            {content.openingHours.map((d) => {
              const isToday = d.day === todayName;
              return (
                <div
                  key={d.day}
                  aria-current={isToday ? "date" : undefined}
                  className={`flex min-h-12 items-baseline gap-3 border-b border-dashed border-foreground/15 px-3 py-3 ${
                    isToday ? "-mx-0 rounded-xl border-transparent bg-brand text-brand-foreground" : ""
                  }`}
                >
                  <dt className="font-medium">{d.day}</dt>
                  <span aria-hidden className={`min-w-4 flex-1 border-b border-dotted ${isToday ? "border-current/50" : "border-foreground/30"}`} />
                  <dd className="font-heading text-lg font-semibold tabular-nums">{d.hours}</dd>
                </div>
              );
            })}
          </dl>
        </Reveal>

        <Reveal delay={120} className="flex flex-col gap-10">
          <Sign today={todayName ?? ""} hours={todayHours} />
          {(hasPlace || c.phone) && (
            <div className="rounded-3xl border border-border bg-card p-7">
              {c.address && <p className="font-heading text-xl leading-snug">{c.address}</p>}
              <div className="mt-5 flex flex-wrap gap-3">
                {hasPlace && (
                  <a href={mapHref} className={`${action} bg-primary text-primary-foreground`}>
                    {h.directions}
                  </a>
                )}
                {c.phone && (
                  <a href={`tel:${c.phone}`} className={`${action} border border-foreground/30`}>
                    {h.call} · {c.phone}
                  </a>
                )}
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
