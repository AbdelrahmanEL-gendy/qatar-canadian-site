"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GalleryPhoto } from "@/content/gallery";
import Link, { useT } from "./link";
import { Icon } from "./ui";

type Group = { slug: string; name: string };

/**
 * Masonry photo grid with project filters and a full-screen lightbox
 * (native <dialog>: focus is trapped and Escape closes it for free).
 */
export function PhotoGallery({
  photos,
  groups,
  initial = "all",
  showFilters = true,
  showProjectLinks = true,
  eager = 0,
}: {
  photos: GalleryPhoto[];
  groups: Group[];
  initial?: string;
  showFilters?: boolean;
  showProjectLinks?: boolean;
  /** How many leading photos load eagerly (above-the-fold on the gallery page). */
  eager?: number;
}) {
  const t = useT().gallery;
  const [filter, setFilter] = useState(initial);
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const visible = useMemo(() => (filter === "all" ? photos : photos.filter((p) => p.project === filter)), [photos, filter]);
  const names = useMemo(() => Object.fromEntries(groups.map((g) => [g.slug, g.name])), [groups]);

  const open = (i: number, el: HTMLButtonElement) => {
    lastTrigger.current = el;
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + visible.length) % visible.length)), [visible.length]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onClose = () => {
      setIndex(null);
      lastTrigger.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      // Arrow keys follow reading direction: in Arabic, Left moves to the next photo.
      const forward = document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      const back = forward === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
      if (e.key === forward) step(1);
      if (e.key === back) step(-1);
    };
    dlg.addEventListener("close", onClose);
    dlg.addEventListener("keydown", onKey);
    return () => {
      dlg.removeEventListener("close", onClose);
      dlg.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const current = index === null ? null : visible[index];

  return (
    <div>
      {showFilters && (
        <div role="group" aria-label={t.filterAria} className="flex flex-wrap gap-2">
          {[{ slug: "all", name: t.all }, ...groups].map((g) => {
            const count = g.slug === "all" ? photos.length : photos.filter((p) => p.project === g.slug).length;
            if (!count) return null;
            return (
              <button
                key={g.slug}
                type="button"
                aria-pressed={filter === g.slug}
                onClick={() => setFilter(g.slug)}
                className="rounded-xs bg-white px-4 py-2.5 text-sm font-semibold text-forest-900 transition-colors hover:bg-sage-100 aria-pressed:bg-forest-900 aria-pressed:text-white"
              >
                {g.name} <span className="ms-1 font-mono text-xs font-medium tabular-nums opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <ul
        className={`columns-1 gap-4 ${visible.length === 1 ? "max-w-[44rem]" : visible.length === 2 ? "sm:columns-2" : "sm:columns-2 lg:columns-3"} ${showFilters ? "mt-8 md:mt-10" : ""}`}
      >
        {visible.map((p, i) => (
          <li key={p.src} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              aria-label={t.openPhoto(p.alt)}
              className="group relative block w-full overflow-hidden rounded-sm bg-sage-200 text-start"
            >
              <Image
                src={p.src}
                alt=""
                width={p.w}
                height={p.h}
                priority={i < eager}
                sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-[linear-gradient(180deg,transparent,rgb(4_20_13/0.72))] p-4 pt-10 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="text-sm font-semibold">{names[p.project]}</span>
                <Icon name="expand" className="h-4 w-4 shrink-0" />
              </span>
              {p.kind === "render" && (
                <span className="absolute top-3 start-3 rounded-xs bg-white/90 px-2 py-1 font-mono text-[0.6875rem] tracking-wide text-forest-900 uppercase">
                  {t.render}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={t.viewer}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-transparent p-0 text-white backdrop:bg-[rgb(4_14_9/0.94)]"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {current && (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="flex items-center justify-between gap-4 px-5 pt-4 md:px-8 md:pt-6">
              <p className="font-mono text-sm text-sage-300 tabular-nums">
                <span dir="ltr">{(index ?? 0) + 1} / {visible.length}</span>
              </p>
              <button type="button" onClick={close} aria-label={t.closeViewer} className="grid h-11 w-11 place-items-center rounded-xs hover:bg-white/10" autoFocus>
                <Icon name="close" />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24" onClick={(e) => e.target === e.currentTarget && close()}>
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                width={current.w}
                height={current.h}
                sizes="100vw"
                quality={85}
                className="max-h-full w-auto max-w-full rounded-xs object-contain"
              />
              {visible.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label={t.prevPhoto} className="absolute top-1/2 start-2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-xs bg-white/10 hover:bg-white/20 md:start-6">
                    <Icon name="arrow-left" />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label={t.nextPhoto} className="absolute top-1/2 end-2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-xs bg-white/10 hover:bg-white/20 md:end-6">
                    <Icon name="arrow-right" />
                  </button>
                </>
              )}
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-5 pt-4 pb-6 md:px-8 md:pb-8">
              <p className="max-w-[60ch] text-[0.9375rem] text-white/90">
                {current.alt}
                {current.kind === "render" && <span className="ms-2 text-sage-300">{t.renderNote}</span>}
              </p>
              {showProjectLinks && (
                <Link href={`/projects/${current.project}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime hover:text-lime-300">
                  {names[current.project]} <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
