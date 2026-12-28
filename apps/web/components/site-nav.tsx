"use client";

import { Patrick_Hand } from "next/font/google";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const navFont = Patrick_Hand({ weight: "400", subsets: ["latin"] });

export const navLinks = [
  { label: "Home", home: "#home", faqs: "/", events: "/" },
  { label: "About", home: "#about-us", faqs: "/#about-us", events: "/#about-us" },
  { label: "Events", home: "/events", faqs: "/events", events: "/events" },
  { label: "FAQs", home: "/faqs", faqs: "#faqs", events: "/faqs" },
  { label: "Sponsors", home: "#sponsors", faqs: "/#sponsors", events: "/#sponsors" },
] as const;

/** Keep in step with the `phone` variant in globals.css. */
const DESKTOP_QUERY = "(min-width: 48rem)";

/* The banner: a gold edge around a red fill, with pointed ends. */
const frameClass =
  "bg-[#e8b23a] p-0.5 [clip-path:polygon(0_50%,1rem_0,calc(100%-1rem)_0,100%_50%,calc(100%-1rem)_100%,1rem_100%)]";
const fillClass = "bg-[#b30f1f] [clip-path:inherit]";

// Placed as in the frame on wide screens; a compact centred bar on phones.
const navClass = [
  "group pointer-events-auto left-1/2 z-4 w-[min(94%,35rem)] text-white [translate:-50%_0]",
  "wide:left-[calc(50%-var(--center-u)*281.5)] wide:w-[calc(var(--center-u)*567)] wide:[translate:none]",
  "phone:left-1/2 phone:w-[min(92%,24rem)] phone:[translate:-50%_0]",
].join(" ");

const heroPosition =
  "fixed top-[7.8%] md:data-[docked=true]:top-[min(1rem,1vw)] phone:top-[max(1rem,env(safe-area-inset-top))] motion-safe:transition-[top] motion-safe:duration-200";

const scrimClass = [
  "pointer-events-none fixed inset-0 z-4 hidden bg-[rgb(40_0_8/0.6)] opacity-0 transition-opacity duration-300 phone:block",
  "data-[open=true]:pointer-events-auto data-[open=true]:opacity-100 motion-reduce:transition-none!",
].join(" ");

const barLineClass =
  "absolute top-[calc(50%-1px)] left-3 h-0.5 w-6 rounded-[2px] bg-current [transition:translate_.3s_cubic-bezier(.22,1,.36,1),rotate_.3s_cubic-bezier(.22,1,.36,1),opacity_.2s] motion-reduce:transition-none!";

const barLines = [
  "[translate:0_-7px] group-data-[open=true]:[translate:none] group-data-[open=true]:rotate-45",
  "group-data-[open=true]:opacity-0",
  "[translate:0_7px] group-data-[open=true]:[translate:none] group-data-[open=true]:-rotate-45",
];

// On phones the dropdown unrolls from under the banner; closing is quicker than opening.
const panelClass = [
  "phone:absolute phone:inset-x-3 phone:top-[calc(100%+0.5rem)] phone:rounded-2xl",
  "phone:max-h-[calc(100dvh-5.5rem-env(safe-area-inset-top))] phone:overflow-y-auto",
  "phone:invisible phone:opacity-0 phone:[translate:0_-0.5rem] phone:[clip-path:inset(0_0_100%_0_round_1rem)]",
  "phone:shadow-[0_1rem_2rem_rgb(30_0_6/0.45)]",
  "phone:[transition:clip-path_.25s_ease-in,opacity_.2s_ease-in,translate_.25s_ease-in,visibility_0s_.25s]",
  "phone:group-data-[open=true]:visible phone:group-data-[open=true]:opacity-100",
  "phone:group-data-[open=true]:[translate:0_0] phone:group-data-[open=true]:[clip-path:inset(0_0_0_0_round_1rem)]",
  "phone:group-data-[open=true]:[transition:clip-path_.45s_cubic-bezier(.22,1,.36,1),opacity_.2s,translate_.45s_cubic-bezier(.22,1,.36,1),visibility_0s]",
  "motion-reduce:transition-none!",
].join(" ");

const listClass = [
  "flex justify-center gap-[clamp(0.25rem,3vw,2rem)] px-4 text-[1.125rem] whitespace-nowrap",
  "wide:gap-[calc(var(--center-u)*34)] wide:text-[length:max(0.75rem,var(--center-u)*17)]",
  "phone:flex-col phone:gap-0 phone:rounded-[calc(1rem-2px)] phone:px-5 phone:py-2 phone:text-center phone:text-[1.5rem] phone:[clip-path:none]",
  // A second fine gold rule inside the edge.
  "phone:[outline:1px_solid_rgb(232_178_58/0.55)] phone:[outline-offset:-6px]",
  "short-phone:text-[1.25rem]",
].join(" ");

const itemClass = [
  "phone:not-first:border-t phone:not-first:border-[rgb(232_178_58/0.3)]",
  "phone:opacity-0 phone:[translate:0_-0.5rem] phone:[transition:opacity_.15s,translate_.15s]",
  "phone:group-data-[open=true]:opacity-100 phone:group-data-[open=true]:[translate:0_0]",
  "phone:group-data-[open=true]:[transition:opacity_.3s_cubic-bezier(.22,1,.36,1),translate_.4s_cubic-bezier(.22,1,.36,1)]",
  "phone:group-data-[open=true]:[transition-delay:calc(0.08s+var(--i)*0.045s)]",
  "motion-reduce:transition-none!",
].join(" ");

const linkClass =
  "block px-[0.15rem] py-[0.6rem] hover:text-[#ffd56a] hover:underline focus-visible:text-[#ffd56a] focus-visible:underline wide:py-[calc(var(--center-u)*8.4)] phone:py-[0.6rem] phone:active:text-[#ffd56a] short-phone:py-[0.45rem]";

export function SiteNav({ page }: { page: "home" | "faqs" | "events" }) {
  const [open, setOpen] = useState(false);
  const [docked, setDocked] = useState(false);
  const [pastMain, setPastMain] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Keep the original hero position, dock above About, then leave the footer artwork clear.
  useEffect(() => {
    if (page !== "home") return;
    const hero = navRef.current?.closest("section");
    const main = hero?.closest("main");
    if (!hero || !main) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === hero) setDocked(entry.intersectionRatio < 0.5);
          if (entry.target === main) setPastMain(!entry.isIntersecting);
        }
      },
      { threshold: [0, 0.5], rootMargin: "-1px 0px 0px" },
    );
    observer.observe(hero);
    observer.observe(main);
    return () => observer.disconnect();
  }, [page]);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  return (
    <>
      <div className={scrimClass} data-open={open} aria-hidden />
      <nav
        ref={navRef}
        data-wind={page === "home" ? "nav" : undefined}
        aria-label="Main"
        className={`${navClass} ${navFont.className} ${page === "home" ? heroPosition : "relative"} ${pastMain && !open ? "invisible" : ""}`}
        data-docked={docked}
        data-open={open}
        onBlur={(event) => {
          // Tabbing out of the menu closes it.
          const next = event.relatedTarget;
          if (next && !event.currentTarget.contains(next)) setOpen(false);
        }}
      >
        <div className={`hidden phone:block ${frameClass}`}>
          <div
            className={`flex items-center justify-between pr-3 pl-7 text-[1.375rem] tracking-[0.04em] ${fillClass}`}
          >
            <span aria-hidden>Menu</span>
            <button
              ref={buttonRef}
              type="button"
              className="relative h-12 w-12 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e8b23a] focus-visible:[outline-offset:-0.4rem]"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {barLines.map((line) => (
                <span key={line} className={`${barLineClass} ${line}`} />
              ))}
            </button>
          </div>
        </div>

        <div id="site-menu" className={`${frameClass} ${panelClass}`}>
          <ul className={`${fillClass} ${listClass}`}>
            {navLinks.map((link, index) => {
              // Native anchors scroll again even when the URL already has this hash.
              const href = link[page];
              const NavLink = href.startsWith("#") ? "a" : Link;
              return (
                <li key={link.label} className={itemClass} style={{ "--i": index } as CSSProperties}>
                  <NavLink
                    href={href}
                    aria-current={
                      (page === "faqs" && link.label === "FAQs") ||
                      (page === "events" && link.label === "Events")
                        ? "page"
                        : undefined
                    }
                    className={linkClass}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}
