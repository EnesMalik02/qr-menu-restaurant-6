import { useEffect, useState } from "react";
import { content, type Dish } from "@/app/content";
import { DishPicture } from "./dish-art";
import { Reveal, WRAP, formatPrice } from "./shared";

const m = content.menu;
const sectionId = (id: string) => `kategori-${id}`;

function DishRow({ dish }: { dish: Dish }) {
  return (
    <li className="flex gap-4 border-b border-dashed border-foreground/15 pb-6 sm:gap-5">
      <DishPicture
        name={dish.name}
        kind={dish.art}
        photo={dish.photo}
        className="size-24 shrink-0 rounded-2xl shadow-[0_10px_24px_-14px_rgba(43,26,18,0.7)] ring-1 ring-black/10 sm:size-28"
      />
      <div className="min-w-0 flex-1 py-0.5">
        <div className="flex items-baseline gap-2">
          <h4 className="font-heading text-lg font-semibold leading-snug sm:text-xl">{dish.name}</h4>
          <span aria-hidden className="mb-1 hidden min-w-4 flex-1 border-b border-dotted border-foreground/30 sm:block" />
          <span className="ml-auto shrink-0 font-heading text-lg font-semibold tabular-nums text-brand sm:ml-0 sm:text-xl">
            {formatPrice(dish.price)}
          </span>
        </div>
        <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">{dish.description}</p>
      </div>
    </li>
  );
}

export function MenuSection() {
  const [active, setActive] = useState(content.categories[0]?.id ?? "");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = content.categories[0]?.id ?? "";
      for (const c of content.categories) {
        const el = document.getElementById(sectionId(c.id));
        if (el && el.getBoundingClientRect().top <= line) current = c.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="menu" aria-labelledby="menu-title" className="scroll-mt-0 bg-background">
      <div className={`${WRAP} flex flex-col gap-4 pb-10 pt-20 md:flex-row md:items-end md:justify-between md:pb-14 md:pt-28`}>
        <Reveal>
          <h2 id="menu-title" className="text-[4.5rem] font-semibold leading-[0.9] tracking-tight sm:text-8xl md:text-[9rem]">
            {m.title}
            <span className="text-brand">.</span>
          </h2>
        </Reveal>
        <p className="max-w-xs text-lg leading-relaxed text-muted-foreground md:pb-4">{m.lede}</p>
      </div>

      <div className="sticky top-0 z-30 border-y border-border bg-background/90 backdrop-blur-md">
        <nav aria-label={m.navLabel} className={WRAP}>
          <ul className="no-scrollbar -mx-1 flex snap-x gap-2 overflow-x-auto px-1 py-2">
            {content.categories.map((c) => (
              <li key={c.id} className="snap-start">
                <a
                  href={`#${sectionId(c.id)}`}
                  aria-current={active === c.id ? "true" : undefined}
                  className={`flex min-h-11 items-center whitespace-nowrap rounded-full border px-5 text-[0.95rem] font-medium transition duration-200 active:scale-[0.97] ${
                    active === c.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-foreground/40"
                  }`}
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {content.categories.map((c, i) => {
        const items = content.dishes.filter((d) => d.categoryId === c.id);
        if (items.length === 0) return null;
        return (
          <section
            key={c.id}
            id={sectionId(c.id)}
            aria-labelledby={`${sectionId(c.id)}-title`}
            className={`scroll-mt-14 py-12 md:py-16 ${i % 2 === 1 ? "bg-secondary" : "bg-background"}`}
          >
            <div className={WRAP}>
              <Reveal className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
                <div>
                  <h3 id={`${sectionId(c.id)}-title`} className="text-4xl font-semibold tracking-tight md:text-6xl">
                    {c.name}
                  </h3>
                  <p className="mt-2 font-heading text-lg italic text-muted-foreground">{c.note}</p>
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  {items.length} {m.countOne}
                </p>
              </Reveal>
              <ul className="mt-8 grid gap-x-14 gap-y-6 md:grid-cols-2">
                {items.map((d) => (
                  <DishRow key={d.id} dish={d} />
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </section>
  );
}
