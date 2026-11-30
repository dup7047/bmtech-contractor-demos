"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

export type GalleryItem = { src: string; alt: string; caption: string };

export default function Galleries({
  kitchens,
  bathrooms,
  kitchenIntro,
  bathroomIntro,
}: {
  kitchens: GalleryItem[];
  bathrooms: GalleryItem[];
  kitchenIntro: { eyebrow: string; title: string; body: string; points: string[] };
  bathroomIntro: { eyebrow: string; title: string; body: string; points: string[] };
}) {
  const [open, setOpen] = useState<{ items: GalleryItem[]; index: number; testid: string } | null>(null);

  return (
    <div className="space-y-20 sm:space-y-28">
      <RoomGallery
        id="kitchens"
        testid="kitchen-gallery"
        intro={kitchenIntro}
        items={kitchens}
        flip={false}
        onOpen={(index) => setOpen({ items: kitchens, index, testid: "kitchen-gallery" })}
      />
      <RoomGallery
        id="bathrooms"
        testid="bathroom-gallery"
        intro={bathroomIntro}
        items={bathrooms}
        flip
        onOpen={(index) => setOpen({ items: bathrooms, index, testid: "bathroom-gallery" })}
      />
      {open && (
        <Lightbox
          items={open.items}
          index={open.index}
          onClose={() => setOpen(null)}
          onIndex={(i) => setOpen((o) => (o ? { ...o, index: i } : o))}
        />
      )}
    </div>
  );
}

const label = "text-xs font-medium uppercase tracking-[0.3em] text-accent";

function RoomGallery({
  id, testid, intro, items, flip, onOpen,
}: {
  id: string;
  testid: string;
  intro: { eyebrow: string; title: string; body: string; points: string[] };
  items: GalleryItem[];
  flip?: boolean;
  onOpen: (index: number) => void;
}) {
  return (
    <article id={id} className="scroll-mt-24">
      <div className={`grid items-start gap-8 lg:grid-cols-2 lg:gap-16 ${flip ? "" : ""}`}>
        <div className={flip ? "lg:order-2" : ""}>
          <p className={label}>{intro.eyebrow}</p>
          <div className="my-5 h-px w-16 bg-[color:var(--champagne)]" />
          <h3 className="font-display text-3xl font-medium leading-tight sm:text-5xl">{intro.title}</h3>
          <p className="mt-5 text-lg font-light leading-relaxed text-muted">{intro.body}</p>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {intro.points.map((p) => <li key={p} className="py-3 text-sm uppercase tracking-[0.15em]">{p}</li>)}
          </ul>
        </div>
        <ul data-testid={testid} className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.src} className={i === 0 ? "sm:col-span-3 lg:col-span-1 xl:col-span-3" : ""}>
              <button
                type="button"
                onClick={() => onOpen(i)}
                className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={`View ${item.caption}`}
              >
                <span className={`relative block overflow-hidden ${i === 0 ? "aspect-[4/3]" : "aspect-square sm:aspect-[4/3]"}`}>
                  <Image src={asset(item.src)} alt={item.alt} fill sizes="(min-width: 1280px) 30vw, (min-width: 1024px) 45vw, (min-width: 640px) 30vw, 100vw" className="object-cover transition-transform duration-[1200ms] motion-safe:group-hover:scale-105" />
                </span>
                <span className="mt-2 block text-sm font-light leading-relaxed text-muted">{item.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Lightbox({
  items, index, onClose, onIndex,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const uid = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const item = items[index];
  const prev = () => onIndex((index - 1 + items.length) % items.length);
  const next = () => onIndex((index + 1) % items.length);

  useEffect(() => {
    trigger.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      trigger.current?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); onIndex((index - 1 + items.length) % items.length); }
      if (e.key === "ArrowRight") { e.preventDefault(); onIndex((index + 1) % items.length); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onIndex]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${uid}-caption`}
      data-testid="lightbox"
      className="fixed inset-0 z-50 flex items-center justify-center bg-fg/85 p-4"
      onClick={onClose}
    >
      <div className="relative flex w-full max-w-5xl flex-col gap-4" onClick={(e) => e.stopPropagation()}>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg">
          <Image src={asset(item.src)} alt={item.alt} fill sizes="100vw" className="object-contain" />
        </div>
        <p id={`${uid}-caption`} className="text-center text-sm text-bg">{item.caption}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={prev} className="border border-bg/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-bg hover:border-bg">
            Previous
          </button>
          <button type="button" ref={closeRef} onClick={onClose} className="border border-bg bg-bg px-4 py-2 text-xs uppercase tracking-[0.2em] text-fg">
            Close
          </button>
          <button type="button" onClick={next} className="border border-bg/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-bg hover:border-bg">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
