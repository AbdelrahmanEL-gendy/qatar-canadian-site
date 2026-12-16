"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { sendGAEvent } from "@next/third-parties/google";
import { useActionState, useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Icon, Logo, RollLabel } from "./ui";
import { submitEnquiry } from "@/app/actions";
import type { EnquiryState } from "@/lib/enquiry";
import type { NavItem } from "@/content/site";
import { localeHref, publicPath, switchLocalePath } from "@/lib/i18n";
import Link, { useLang, useT } from "./link";

/* ---------- Header ---------- */

const navLinkClass =
  "nav-link relative py-2 text-sm font-medium text-forest-900 transition-colors hover:text-forest-700 aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:-bottom-0.5 aria-[current=page]:after:h-px aria-[current=page]:after:bg-forest-900";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop nav item with a hover / focus / click dropdown (disclosure pattern). */
function NavMenu({ item, pathname }: { item: NavItem & { menu: NonNullable<NavItem["menu"]> }; pathname: string }) {
  const lang = useLang();
  const t = useT();
  const [open, setOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const show = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = (delay = 160) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), delay);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const twoCol = item.menu.links.length > 5;

  return (
    <li
      className="relative"
      onMouseEnter={show}
      onMouseLeave={() => hide()}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <span className="flex items-center gap-0.5">
        <Link href={item.href} aria-current={isActive(pathname, localeHref(lang, item.href)) ? "page" : undefined} className={navLinkClass}>
          {item.label}
        </Link>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={t.common.menuOf(item.label)}
          onClick={() => setOpen((v) => !v)}
          className="grid h-7 w-6 place-items-center rounded-xs text-forest-900 transition-colors hover:bg-sage-100"
        >
          <Icon name="chevron-down" className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        </button>
      </span>
      <div
        id={panelId}
        data-open={open}
        className="invisible absolute top-full left-1/2 -translate-x-1/2 translate-y-1 pt-[1.375rem] opacity-0 transition-[opacity,transform,visibility] duration-200 ease-out data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100 motion-reduce:transition-none"
      >
        <div className={`rounded-sm bg-white p-2 shadow-[0_1px_2px_rgb(11_33_23/0.06),0_18px_40px_-16px_rgb(11_33_23/0.35)] ${twoCol ? "w-[40rem]" : "w-[22rem]"}`}>
          <ul className={`grid gap-px ${twoCol ? "grid-cols-2" : ""}`}>
            {item.menu.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => hide(0)}
                  aria-current={pathname === localeHref(lang, l.href) ? "page" : undefined}
                  className="block rounded-xs px-4 py-3 transition-colors hover:bg-sage-100 aria-[current=page]:bg-sage-100"
                >
                  <span className="block text-base leading-tight font-semibold text-forest-900">{l.label}</span>
                  {l.note && <span className="mt-1 block text-sm leading-snug text-sage-700">{l.note}</span>}
                </Link>
              </li>
            ))}
          </ul>
          <div className="rule mt-2 flex flex-wrap gap-x-6 gap-y-2 border-t px-4 pt-3 pb-2">
            {item.menu.footer.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => hide(0)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 transition-colors hover:text-forest-950"
              >
                {l.label}
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}

export function Header({ nav, cta }: { nav: NavItem[]; cta: { label: string; href: string } }) {
  const lang = useLang();
  const t = useT();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const pathname = publicPath(usePathname());
  const other = lang === "ar" ? "en" : "ar";
  // A plain anchor, not a client navigation: the other language has its own root layout (lang, dir, fonts).
  const switchHref = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${switchLocalePath(pathname, other)}`;
  const langSwitch = (extra: string) => (
    <a
      href={switchHref}
      hrefLang={other}
      lang={other}
      className={`h-11 items-center rounded-xs px-3 text-base font-semibold text-forest-900 transition-colors hover:bg-sage-100 ${extra}`}
    >
      {t.common.switchLang}
    </a>
  );
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    // Close the mobile menu whenever the route changes.
    setMenuPath(pathname);
    setOpen(false);
    setSub(null);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="intro-down absolute inset-x-0 top-5 z-50" style={{ ["--intro-delay" as string]: "100ms" }}>
      <div className="mx-auto w-[min(86.5rem,calc(100%-2.5rem))]">
        <div className="grid h-[4.25rem] grid-cols-[1fr_auto] items-center gap-6 rounded-sm bg-white py-3 ps-5 pe-3 shadow-[0_1px_2px_rgb(11_33_23/0.06),0_8px_24px_-12px_rgb(11_33_23/0.18)] md:ps-6 lg:grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)]">
          <Link href="/" aria-label={t.common.homeAria} className="justify-self-start">
            <Logo priority lang={lang} />
          </Link>
          <nav aria-label={t.common.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-4 xl:gap-6">
              {nav.map((item) =>
                item.menu ? (
                  <NavMenu key={item.href} item={item as NavItem & { menu: NonNullable<NavItem["menu"]> }} pathname={pathname} />
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={isActive(pathname, localeHref(lang, item.href)) ? "page" : undefined} className={navLinkClass}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="flex items-center gap-2 justify-self-end">
            {langSwitch("hidden sm:inline-flex")}
            <Link href={cta.href} className="btn btn-lime btn-sm hidden sm:inline-flex">
              <RollLabel>{cta.label}</RollLabel>
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-xs bg-sage-100 text-forest-900 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? t.common.closeMenu : t.common.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
        <div
          id="mobile-nav"
          hidden={!open}
          className="mt-2 max-h-[calc(100svh-8rem)] overflow-y-auto overscroll-contain rounded-sm bg-white p-5 shadow-[0_12px_32px_-16px_rgb(11_33_23/0.3)] lg:hidden"
        >
          <ul className="divide-y divide-sage-200">
            {nav.map((item) => (
              <li key={item.href}>
                <div className="flex items-center justify-between">
                  <Link href={item.href} className="block flex-1 py-3.5 text-lg font-semibold text-forest-900">
                    {item.label}
                  </Link>
                  {item.menu && (
                    <button
                      type="button"
                      aria-expanded={sub === item.href}
                      aria-controls={`m-${item.href.slice(1)}`}
                      aria-label={t.common.showPages(item.label)}
                      onClick={() => setSub((v) => (v === item.href ? null : item.href))}
                      className="grid h-10 w-10 place-items-center rounded-xs text-forest-900 hover:bg-sage-100"
                    >
                      <Icon name="chevron-down" className={`h-4 w-4 transition-transform ${sub === item.href ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {item.menu && (
                  <ul id={`m-${item.href.slice(1)}`} hidden={sub !== item.href} className="pb-3">
                    {[...item.menu.links, ...item.menu.footer].map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="block py-2 ps-3 text-base text-sage-700 hover:text-forest-900">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2 sm:hidden">
            {langSwitch("inline-flex bg-sage-100")}
            <Link href={cta.href} className="btn btn-lime flex-1">
              <RollLabel>{cta.label}</RollLabel>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------- Hero background with pause control ---------- */

/**
 * Hero background: a short reel of project stills, each pushing in like drone footage and
 * cross-fading into the next, with the project named in the corner. One CSS cycle drives
 * every layer; the keyframes are generated for the slide count. Reduced motion shows the
 * first still only.
 */
const SLIDE_S = 5;
const FADE_S = 1.8;
const EASE = "cubic-bezier(0.45,0,0.55,1)";
export type HeroSlide = { src: string; alt: string; project: string; /** Focal point of the project (object-position and zoom origin), so every screen crop keeps it in frame. */ position?: string; /** Focal point on phones, where the crop is a narrow vertical slice. */ mobilePosition?: string };
export function HeroMedia({ slides }: { slides: HeroSlide[] }) {
  const t = useT();
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  const cycle = n * SLIDE_S;
  const pct = (s: number) => `${((s / cycle) * 100).toFixed(3)}%`;
  const show = pct(SLIDE_S);
  const gone = pct(SLIDE_S + FADE_S);
  const back = pct(cycle - FADE_S);
  // The push-in runs at one constant speed for the whole time a slide is on screen,
  // fade-in and fade-out included, so the motion never stalls or jumps mid-dissolve.
  const S0 = 1.02;
  const S1 = 1.12;
  const onScreen = SLIDE_S + 2 * FADE_S;
  const atLoop = (S0 + ((S1 - S0) * FADE_S) / onScreen).toFixed(4);
  const keyframes = `
@keyframes hero-fade-${n}{0%,${show}{opacity:1;animation-timing-function:${EASE}}${gone},${back}{opacity:0;animation-timing-function:${EASE}}100%{opacity:1}}
@keyframes hero-pan-${n}{0%{transform:scale(${atLoop})}${gone}{transform:scale(${S1})}${pct(SLIDE_S + FADE_S + 0.05)},${back}{transform:scale(${S0})}100%{transform:scale(${atLoop})}}
@keyframes hero-cap-${n}{0%{opacity:0;transform:translateY(6px);animation-timing-function:ease-out}${pct(0.7)},${pct(SLIDE_S - FADE_S)}{opacity:1;transform:none;animation-timing-function:ease-in}${pct(SLIDE_S - FADE_S + 0.5)},100%{opacity:0;transform:translateY(-4px)}}`;
  const layer = (i: number) => {
    // Phase at t=0; +FADE_S keeps the last slide's fade-out before load.
    const phase = (((n - i) % n) * SLIDE_S + FADE_S) % cycle;
    return { animationDelay: `-${phase}s`, animationDuration: `${cycle}s` };
  };
  return (
    <>
      <style>{keyframes}</style>
      <div className="absolute inset-0 overflow-hidden" data-paused={paused}>
        {slides.map((s, i) => (
          <div
            key={s.src}
            className={`hero-slide absolute inset-0 ${i === 0 ? "" : "hero-slide-later"}`}
            style={n > 1 ? { ...layer(i), animationName: `hero-fade-${n}` } : undefined}
          >
            <Image
              src={s.src}
              alt={i === 0 ? s.alt : ""}
              fill
              priority={i === 0}
              sizes="100vw"
              quality={85}
              className="hero-pan object-cover object-(--focus-m) origin-(--focus-m) md:object-(--focus) md:origin-(--focus)"
              style={{
                ["--focus" as string]: s.position ?? "50% 50%",
                ["--focus-m" as string]: s.mobilePosition ?? s.position ?? "50% 50%",
                ...(n > 1 && { ...layer(i), animationName: `hero-pan-${n}` }),
              }}
            />
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        data-paused={paused}
        className="intro pointer-events-none absolute end-[max(4.5rem,calc((100%-86.5rem)/2+4.5rem))] bottom-[4.25rem] z-10 hidden h-10 w-72 md:block"
        style={{ ["--intro-delay" as string]: "700ms" }}
      >
        {slides.map((s, i) => (
          <p
            key={s.src}
            className={`hero-slide absolute inset-0 flex items-center justify-end font-mono text-xs tracking-wide text-white/85 uppercase ${i === 0 ? "" : "hero-slide-later"}`}
            style={n > 1 ? { ...layer(i), animationName: `hero-cap-${n}` } : undefined}
          >
            {s.project}
          </p>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? t.common.playMotion : t.common.pauseMotion}
        className="intro absolute top-[6.75rem] end-5 z-10 grid h-10 w-10 place-items-center rounded-xs text-lime transition-colors hover:bg-white/10 sm:end-[max(1.25rem,calc((100%-86.5rem)/2+1.25rem))] motion-reduce:hidden md:top-auto md:bottom-[4.25rem]"
        style={{ ["--intro-delay" as string]: "700ms" }}
      >
        <Icon name={paused ? "play" : "pause"} className="h-6 w-6" />
      </button>
    </>
  );
}

/* ---------- Horizontal slider (services) ---------- */

const isRtl = (el: HTMLElement) => getComputedStyle(el).direction === "rtl";
const smooth = (): ScrollBehavior => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

export function Slider({ children, label }: { children: ReactNode; label: string }) {
  const t = useT();
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    // In RTL scrollLeft runs from 0 towards negative values; the distance from the start is its magnitude.
    const pos = Math.abs(el.scrollLeft);
    setEdge({ start: pos < 8, end: pos + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(update, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w * (isRtl(el) ? -1 : 1), behavior: smooth() });
  };

  return (
    // Phones and tablets bleed the track to the screen edge so the next card peeks in;
    // from lg the track sits inside the page container and shows whole cards, so wide screens
    // get no empty margin on one side and cut-off cards on the other.
    <div className="lg:mx-auto lg:max-w-[var(--container-site)] lg:px-5">
      <ul
        ref={track}
        onScroll={update}
        aria-label={label}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain [--gutter:max(1.25rem,calc((100%-86.5rem)/2+1.25rem))] [padding-inline:var(--gutter)] [scroll-padding-inline:var(--gutter)] lg:[--gutter:0px]"
      >
        {children}
      </ul>
      <div className="container-site mt-8 flex gap-2 lg:max-w-none lg:px-0">
        <SliderButton dir="prev" label={t.common.previous} disabled={edge.start} onClick={() => step(-1)} />
        <SliderButton dir="next" label={t.common.next} disabled={edge.end} onClick={() => step(1)} />
      </div>
    </div>
  );
}

function SliderButton({ dir, label, disabled, onClick }: { dir: "prev" | "next"; label: string; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-xs bg-mist text-forest-900 transition-colors hover:bg-sage-300 disabled:cursor-default disabled:opacity-45 disabled:hover:bg-mist"
    >
      <Icon name={dir === "prev" ? "arrow-left" : "arrow-right"} className="h-4 w-4" />
    </button>
  );
}

/* ---------- Carousel with dots (programmes) ---------- */

export function DotCarousel({ children, count, label }: { children: ReactNode; count: number; label: string }) {
  const t = useT();
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  /** Distance from the track's inline-start content edge to an item's inline-start edge (works in LTR and RTL). */
  const offset = (el: HTMLElement, item: HTMLElement) => {
    const pad = parseFloat(getComputedStyle(el).paddingInlineStart);
    const box = el.getBoundingClientRect();
    const r = item.getBoundingClientRect();
    return isRtl(el) ? box.right - pad - r.right : r.left - box.left - pad;
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    let best = 0;
    items.forEach((it, i) => {
      if (Math.abs(offset(el, it)) < Math.abs(offset(el, items[best]))) best = i;
    });
    setActive(best);
  };

  const go = (i: number) => {
    const el = track.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item) return;
    const d = offset(el, item);
    el.scrollBy({ left: isRtl(el) ? -d : d, behavior: smooth() });
  };

  return (
    <div>
      <ul
        ref={track}
        onScroll={onScroll}
        aria-label={label}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [--gutter:max(1.25rem,calc((100%-86.5rem)/2+1.25rem))] [padding-inline:var(--gutter)] [scroll-padding-inline:var(--gutter)]"
      >
        {children}
      </ul>
      <div className="mt-8 flex justify-center gap-1" role="group" aria-label={t.common.chooseProgramme}>
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-label={t.common.showProgramme(i + 1, count)}
            aria-current={active === i}
            className="group grid h-8 w-8 place-items-center"
          >
            <span className="block h-2 w-2 rounded-xs bg-white/45 transition-all duration-300 group-hover:bg-white/80 group-aria-[current=true]:w-6 group-aria-[current=true]:bg-white" />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Enquiry form ---------- */

const PHONE = "+974 7449 1433";
const PHONE_HREF = "tel:+97474491433";
const errorClass = "mt-1.5 text-sm text-[#a33a2b]";

export function EnquiryForm({ enquiryTypes }: { enquiryTypes: { value: string; label: string }[] }) {
  const lang = useLang();
  const t = useT();
  const f = t.form;
  const [state, formAction, pending] = useActionState(submitEnquiry, { status: "idle" } as EnquiryState);
  const errors = state.status === "error" ? state.errors : {};
  // Count each delivered enquiry as a GA4 lead (no form contents are sent).
  useEffect(() => {
    if (state.status === "sent") sendGAEvent("event", "generate_lead", { form: "enquiry", language: lang });
  }, [state.status, lang]);
  const msg = (key?: string) => (key ? (f.errors as Record<string, string>)[key] ?? key : undefined);
  const phoneLink = (
    <a className="font-semibold text-forest-900 underline underline-offset-4" href={PHONE_HREF} dir="ltr">
      {PHONE}
    </a>
  );

  if (state.status === "preview" || state.status === "sent") {
    const preview = state.status === "preview";
    return (
      <div role="status" className="flex h-full flex-col justify-center py-16">
        <p className="t-h5 text-forest-900">{preview ? f.previewTitle : f.sentTitle}</p>
        <p className="mt-3 max-w-[46ch] text-sage-700">
          {preview ? f.previewBody : f.sentBody} {phoneLink}.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
      <input type="hidden" name="lang" value={lang} />
      {/* Honeypot: hidden from people and assistive tech; bots that fill every field are dropped. */}
      <div aria-hidden="true" className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0 [clip-path:inset(50%)]">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Field label={f.name} name="name" error={msg(errors.name)}>
        <input id="name" name="name" autoComplete="name" maxLength={120} placeholder={f.namePh} className="field" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} defaultValue={state.values?.name} />
      </Field>
      <Field label={f.email} name="email" error={msg(errors.email)}>
        <input id="email" name="email" type="email" dir="ltr" autoComplete="email" maxLength={254} placeholder={f.emailPh} className="field text-start rtl:text-right" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} defaultValue={state.values?.email} />
      </Field>
      <Field label={f.phone} name="phone" error={msg(errors.phone)}>
        <input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" maxLength={32} placeholder={f.phonePh} className="field text-start rtl:text-right" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} defaultValue={state.values?.phone} />
      </Field>
      <Field label={f.type} name="type" error={msg(errors.type)}>
        <select id="type" name="type" className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2311291e%22 stroke-width=%221.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pe-10 rtl:bg-[left_1rem_center]" aria-invalid={!!errors.type} aria-describedby={errors.type ? "type-error" : undefined} defaultValue={state.values?.type ?? ""}>
          <option value="" disabled>
            {f.selectOne}
          </option>
          {enquiryTypes.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </Field>
      <Field label={f.company} name="company" wide>
        <input id="company" name="company" autoComplete="organization" maxLength={160} placeholder={f.companyPh} className="field" dir="auto" defaultValue={state.values?.company} />
      </Field>
      <Field label={f.message} name="message" error={msg(errors.message)} wide>
        <textarea id="message" name="message" rows={6} maxLength={4000} placeholder={f.messagePh} className="field min-h-40 resize-y" dir="auto" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} defaultValue={state.values?.message} />
      </Field>
      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className="btn btn-lime w-full disabled:opacity-70">
          <RollLabel>{pending ? f.sending : f.submit}</RollLabel>
        </button>
        {state.status === "error" && (
          <p role="alert" className={errorClass.replace("mt-1.5", "mt-3")}>
            {errors.form ? msg(errors.form) : f.fixFields}
          </p>
        )}
        <p className="mt-4 text-sm leading-snug text-sage-700">
          {f.consent}{" "}
          <Link href="/privacy" className="font-semibold text-forest-900 underline underline-offset-4">
            {t.common.privacy}
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

function Field({ label, name, error, wide, children }: { label: string; name: string; error?: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={name} className="t-label mb-2 block text-forest-900">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className={errorClass}>
          {error}
        </p>
      )}
    </div>
  );
}

/* ---------- Footer year (kept client-side for Cache Components) ---------- */

const noSubscribe = () => () => {};
export function Year() {
  const year = useSyncExternalStore(noSubscribe, () => new Date().getFullYear(), () => null);
  return <>{year ?? ""}</>;
}

export { Logo };
