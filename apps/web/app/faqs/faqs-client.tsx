"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const categories = ["All", "General", "Registration", "Stay & Travel", "Contact"] as const;
type Category = (typeof categories)[number];
type Panel = "About" | "Events" | "Sponsors" | "Register";

const events = ["Breakbeats", "Footloose", "Fashionista", "Open Mic"];
const nav = ["Home", "About", "Events", "FAQs", "Sponsors"] as const;
const ticker =
  "NITRUTSAV 2026 · NIT ROURKELA · [FEST DATES] · BREAKBEATS · FOOTLOOSE · FASHIONISTA · OPEN MIC ·";
const about =
  "The annual cultural fest of NIT Rourkela, organised by the students of the Student Activity Centre.";
const maps =
  "https://www.google.com/maps/search/?api=1&query=National+Institute+of+Technology+Rourkela";
const social = [
  ["Instagram", "https://www.instagram.com/explore/search/keyword/?q=NITRUTSAV"],
  ["YouTube", "https://www.youtube.com/results?search_query=NITRUTSAV+NIT+Rourkela"],
  ["X", "https://x.com/search?q=NITRUTSAV"],
] as const;

const faqs: { category: Exclude<Category, "All">; question: string; answer: string }[] = [
  {
    category: "General",
    question: "What is NITRUTSAV?",
    answer:
      "NITRUTSAV is the annual cultural fest of NIT Rourkela, run by the students of the Student Activity Centre. This year celebrates a modern Indian theme. [Add the dates.]",
  },
  {
    category: "General",
    question: "Which events are happening?",
    answer:
      "The fest features Breakbeats, Footloose, Fashionista, and Open Mic. The full schedule hasn’t been announced here yet.",
  },
  {
    category: "General",
    question: "Who can participate?",
    answer:
      "Check the eligibility and team-size rules for each event before signing up. Final event rules aren’t listed in this preview.",
  },
  {
    category: "Registration",
    question: "How do I register?",
    answer:
      "Registration is one form. Choose the events you want to enter when the official form opens.",
  },
  {
    category: "Registration",
    question: "Is there a registration fee?",
    answer:
      "Registration fees aren’t listed here yet. Check the official registration form for any fees before signing up.",
  },
  {
    category: "Registration",
    question: "Can I take part in more than one event?",
    answer:
      "Yes. Choose multiple events in the same form, and check the final schedule so your events don’t overlap.",
  },
  {
    category: "Stay & Travel",
    question: "Where is the fest held and how do I reach it?",
    answer:
      "The fest is held at NIT Rourkela, Rourkela, Odisha 769008. From Rourkela railway station, you can take local transport to campus.",
  },
  {
    category: "Stay & Travel",
    question: "Will accommodation be provided?",
    answer:
      "Accommodation details haven’t been announced here. Confirm availability with the organisers before booking your travel.",
  },
  {
    category: "Contact",
    question: "Who do I contact for help?",
    answer:
      "Contact the NITRUTSAV organising team. The coordinator’s details in the pink contact card are placeholders until the organisers publish them.",
  },
];

const gutters = "px-5 sm:px-8 lg:px-[4.5rem]";
const footerLink = "inline-flex min-h-11 items-center hover:text-gold hover:underline";

function Action({
  children,
  onClick,
  tone = "gold",
  compact = false,
}: {
  children: ReactNode;
  onClick: () => void;
  tone?: "gold" | "wine";
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border-[0.1875rem] border-ink font-display text-[max(14px,1.125rem)] leading-normal hover:shadow-[3px_3px_0_var(--color-ink)] active:translate-y-px ${tone === "wine" ? "bg-wine text-paper" : "bg-gold text-ink"} ${compact ? "px-[1.375rem] py-[0.5rem]" : "px-[1.75rem] py-[0.75rem]"}`}
    >
      {children}
    </button>
  );
}

function FaqItem({
  index,
  open,
  toggle,
  openPanel,
}: {
  index: number;
  open: boolean;
  toggle: () => void;
  openPanel: (panel: Panel) => void;
}) {
  const faq = faqs[index];
  if (!faq) return null;
  const { question, answer } = faq;

  return (
    <article
      className={`rounded-[1.125rem] border-[0.1875rem] border-ink drop-shadow-[0.375rem_0.375rem_0_#6b1522] transition-colors duration-250 ease-out ${open ? "bg-gold" : "bg-white hover:bg-[#fffbef]"}`}
    >
      <h3>
        <button
          type="button"
          id={`question-${index}`}
          aria-expanded={open}
          aria-controls={`answer-${index}`}
          onClick={toggle}
          className="flex min-h-11 w-full cursor-pointer items-center gap-[0.875rem] rounded-[0.9375rem] px-[1.5rem] py-[0.9rem] text-left font-display text-[1.4375rem] leading-[1.25] sm:py-[1.25rem]"
        >
          <span aria-hidden="true" className="text-wine">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="flex-1">{question}</span>
          <span
            aria-hidden="true"
            className="grid size-[2.5rem] shrink-0 place-items-center rounded-full bg-ink font-body text-[1.625rem] leading-none text-paper transition-transform duration-250 ease-out"
          >
            {open ? "–" : "+"}
          </span>
        </button>
      </h3>
      <div
        id={`answer-${index}`}
        aria-labelledby={`question-${index}`}
        role="region"
        aria-hidden={!open}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-250 ease-out ${open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <div className="max-w-[42.5rem] px-[1.5rem] pb-[1.537rem] text-[max(14px,1.125rem)] leading-[1.6]">
            <p>{answer}</p>
            {index === 1 && (
              <button
                type="button"
                onClick={() => openPanel("Events")}
                className="min-h-11 cursor-pointer font-label font-semibold underline"
              >
                See events
              </button>
            )}
            {index === 3 && (
              <button
                type="button"
                onClick={() => openPanel("Register")}
                className="min-h-11 cursor-pointer font-label font-semibold underline"
              >
                Preview registration
              </button>
            )}
            {index === 6 && (
              <a
                href={maps}
                className="inline-flex min-h-11 items-center font-label font-semibold underline"
              >
                Get directions
              </a>
            )}
            {index === 8 && (
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center font-label font-semibold underline"
              >
                Go to contact card
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FaqsClient() {
  const [category, setCategory] = useState<Category>("All");
  const [expanded, setExpanded] = useState<number | null>(0);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (panel && dialog.current && !dialog.current.open) dialog.current.showModal();
    if (panel) closeButton.current?.focus();
  }, [panel]);

  const visible = faqs
    .map((item, index) => ({ ...item, index }))
    .filter((item) => category === "All" || item.category === category);

  function navLink(label: (typeof nav)[number], className: string, header = false) {
    if (label === "Home" || label === "FAQs") {
      return (
        <a
          key={label}
          href={label === "Home" ? "#top" : "#faqs"}
          aria-current={label === "FAQs" && header ? "page" : undefined}
          className={className}
        >
          {label}
        </a>
      );
    }
    return (
      <button
        key={label}
        type="button"
        onClick={() => setPanel(label)}
        className={`${className} cursor-pointer`}
      >
        {label}
      </button>
    );
  }

  return (
    <div id="top" className="relative min-h-dvh bg-paper font-body text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] overflow-hidden"
      >
        <div className="absolute top-20 -right-24 size-64 rounded-full bg-[radial-gradient(circle_farthest-corner,#f7f3e8_26%,#f2b632_26%_38%,#6b1522_38%_50%,#f0508f_50%_62%,#f7f3e8_62%_66%,#3fb5a8_66%_78%,#111_78%_80%,transparent_80%)] sm:top-[3.75rem] sm:-right-[9.375rem] sm:size-[30rem]" />
      </div>
      <nav
        aria-label="Main"
        className="sticky top-0 z-10 flex flex-wrap items-center justify-center gap-x-3 border-b-[0.1875rem] border-ink bg-[#f7f3e8e0] px-3 py-1 backdrop-blur-[10px] sm:gap-x-[3rem] sm:py-[0.875rem]"
      >
        {nav.map((label) =>
          navLink(
            label,
            `inline-flex min-h-11 items-center border-b-[0.1875rem] pt-[0.25rem] font-display text-[clamp(14px,1.625rem,26px)] ${label === "FAQs" ? "border-[#e8a91e]" : "border-transparent text-[#5c5c5c] hover:border-[#e8a91e] hover:text-ink"}`,
            true
          )
        )}
        <Action tone="wine" compact onClick={() => setPanel("Register")}>
          Register
        </Action>
      </nav>

      <div className="relative overflow-hidden border-b-[0.1875rem] border-ink bg-ink py-[0.625rem] font-display text-[1.25rem] leading-normal tracking-[0.08em] text-gold">
        <div className="flex w-max gap-3 whitespace-nowrap">
          <span>{ticker}</span>
          <span aria-hidden="true">{ticker}</span>
          <span aria-hidden="true">{ticker}</span>
        </div>
      </div>

      <main className="relative">
        <header className={`relative pt-[3.875rem] pb-[2.5rem] ${gutters}`}>
          <p className="font-display text-[1rem] leading-normal tracking-[0.18em] text-wine">
            NIT ROURKELA’S · 2026
          </p>
          <h1 className="mt-[0.45rem] font-display text-[clamp(76px,16vw,10.5rem)] leading-[0.95] tracking-[-2px] text-shadow-[0.4375rem_0.4375rem_0_var(--color-teal)]">
            FAQs
          </h1>
          <div className="relative mt-[1.125rem] ml-[0.35rem] inline-grid h-[6.0625rem] w-[19.4rem] -rotate-3 place-items-center font-display text-[2.75rem] leading-normal text-paper">
            <div aria-hidden="true" className="absolute inset-[12%_2%] bg-wine" />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-wine [mask-image:url('/assets/0f5f0134bd5eeca4.svg')] mask-size-[100%_100%] mask-no-repeat"
            />
            <span lang="hi" className="relative">
              सवाल-जवाब
            </span>
          </div>
          <p className="mt-[1.875rem] max-w-[35rem] text-[max(14px,1.25rem)] leading-[1.55]">
            Everything you need before you land in Rourkela. Can’t find your answer? Ask the team.
          </p>
          <div className="mt-[1.75rem] flex flex-wrap gap-[0.75rem]">
            <Action tone="wine" onClick={() => setPanel("Events")}>
              See events
            </Action>
            <Action onClick={() => setPanel("Register")}>Register now</Action>
          </div>
          <a
            href="#contact"
            aria-label="पूछो! Go to contact information"
            className="absolute top-[4.5rem] right-6 inline-flex min-h-11 rotate-8 items-center rounded-[0.875rem] border-[0.1875rem] border-ink bg-teal px-[1.375rem] py-[0.5rem] font-display text-[1.6rem] leading-normal drop-shadow-[0.3125rem_0.3125rem_0_#111] hover:bg-gold sm:top-[6.625rem] sm:right-[11.9rem] sm:text-[2.25rem]"
          >
            <span lang="hi">पूछो!</span>
          </a>
        </header>

        <section
          id="faqs"
          aria-label="Frequently asked questions"
          className={`scroll-mt-28 pb-[7.25rem] ${gutters}`}
        >
          <div
            role="group"
            aria-label="Filter questions by category"
            className="mb-[2.25rem] flex flex-wrap gap-[0.75rem]"
          >
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => {
                  if (category === item) return;
                  setCategory(item);
                  setExpanded(item === "All" ? 0 : faqs.findIndex((faq) => faq.category === item));
                }}
                className={`min-h-11 cursor-pointer rounded-full border-2 border-ink px-[1.25rem] py-[0.625rem] text-center font-label text-[max(14px,1rem)] leading-normal font-semibold ${category === item ? "bg-ink text-paper" : "hover:bg-gold"}`}
              >
                {item}
              </button>
            ))}
          </div>
          <p role="status" className="sr-only">
            {visible.length} {visible.length === 1 ? "question" : "questions"} shown
          </p>
          <div className="grid items-start gap-9 md:grid-cols-[minmax(14rem,20rem)_minmax(0,1fr)] md:gap-[3.5rem]">
            <aside
              id="contact"
              tabIndex={-1}
              aria-labelledby="contact-title"
              className="order-2 w-full max-w-[20rem] scroll-mt-28 -rotate-2 rounded-[1.375rem] border-[0.1875rem] border-ink bg-pink p-[1.75rem] drop-shadow-[0.5rem_0.5rem_0_#111] outline-offset-4 md:order-0"
            >
              <h2 id="contact-title" lang="hi" className="font-display text-[3.75rem] leading-none">
                सवाल?
              </h2>
              <p className="mt-[0.75rem] text-[max(14px,1.125rem)] leading-[1.5]">
                Still stuck? Reach the NITRUTSAV team directly.
              </p>
              <p className="mt-[0.75rem] font-label text-[max(14px,1.0625rem)] leading-[1.7] font-semibold">
                [Coordinator name]
                <br />
                [+91 00000 00000]
                <br />
                [email@nitrkl.ac.in]
              </p>
            </aside>
            <div className="flex min-w-0 flex-col gap-[1.25rem]">
              {visible.map(({ index }) => (
                <FaqItem
                  key={index}
                  index={index}
                  open={expanded === index}
                  toggle={() => setExpanded(expanded === index ? null : index)}
                  openPanel={setPanel}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          className={`relative isolate flex flex-col items-center gap-[1rem] py-[6.875rem] text-center text-paper ${gutters}`}
        >
          <div aria-hidden="true" className="absolute inset-x-0 inset-y-[12%] -z-10 bg-wine" />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-wine [mask-image:url('/assets/d267d4ebdca50efe.svg')] mask-size-[100%_100%] mask-no-repeat"
          />
          <h2 className="font-display text-[clamp(30px,4.6vw,3.75rem)] leading-tight sm:leading-normal">
            Can’t pick just one? Sign up for all of them.
          </h2>
          <p className="pb-[1rem] text-[max(14px,1.1875rem)] leading-[1.5]">
            Registration is one form. Choose your events inside.
          </p>
          <Action onClick={() => setPanel("Register")}>Register now</Action>
        </section>
      </main>

      <footer
        className={`border-t-[0.375rem] border-gold bg-ink pt-[3.5rem] pb-[1.75rem] text-[max(14px,1rem)] leading-[1.5] text-paper ${gutters}`}
      >
        <div className="grid grid-cols-2 gap-[2rem] md:grid-cols-[2fr_1fr_1.4fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <h2 className="mb-[0.625rem] font-display text-[2.125rem] leading-normal">
              NITRUTSAV 2026
            </h2>
            <p className="max-w-[21.25rem] text-[#d8cfc0]">{about}</p>
          </div>
          <nav aria-label="Explore">
            <h2 className="font-display text-[1.25rem] text-gold">Explore</h2>
            <ul className="mt-1">
              {nav.map((label) => (
                <li key={label}>{navLink(label, footerLink)}</li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="font-display text-[1.25rem] text-gold">Find us</h2>
            <a href={maps} className={`${footerLink} mt-1`}>
              <span>
                National Institute of Technology Rourkela
                <br />
                Rourkela, Odisha 769008
              </span>
            </a>
          </div>
          <div>
            <h2 className="font-display text-[1.25rem] text-gold">Follow</h2>
            <ul className="mt-1">
              {social.map(([label, href]) => (
                <li key={label}>
                  <a className={footerLink} href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-[2.25rem] border-t border-[#444] pt-[1.125rem] text-[max(12px,0.875rem)] text-[#b9aea0]">
          © 2026 NITRUTSAV · NIT Rourkela. Made by students.
        </p>
      </footer>

      <dialog
        ref={dialog}
        aria-labelledby="panel-title"
        onClose={() => setPanel(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[85dvh] w-[min(34rem,calc(100%_-_2rem))] overflow-y-auto rounded-2xl border-2 border-ink bg-paper p-0 text-base text-ink shadow-[6px_6px_0_var(--color-wine)] backdrop:bg-ink/60"
      >
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 id="panel-title" className="font-display text-3xl">
              {panel === "Register" ? "Registration preview" : panel}
            </h2>
            <button
              ref={closeButton}
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close dialog"
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-ink text-2xl text-paper hover:bg-wine"
            >
              ×
            </button>
          </div>
          {panel === "About" && (
            <>
              <p className="text-[16px]">{about}</p>
              <a
                href="https://www.nitrkl.ac.in/"
                className="mt-2 inline-flex min-h-11 items-center text-[16px] text-wine underline"
              >
                Visit NIT Rourkela
              </a>
            </>
          )}
          {panel === "Sponsors" && (
            <p className="text-[16px]">Sponsor details haven’t been announced in this preview.</p>
          )}
          {panel === "Events" && (
            <>
              <ul className="mb-5 grid gap-2 sm:grid-cols-2">
                {events.map((event) => (
                  <li
                    key={event}
                    className="rounded-lg border border-ink bg-white px-4 py-3 font-display text-[16px]"
                  >
                    {event}
                  </li>
                ))}
              </ul>
              <Action onClick={() => setPanel("Register")}>Register now</Action>
            </>
          )}
          {panel === "Register" && (
            <>
              <p className="text-[16px]">
                Choose the events you’re interested in. Your choices stay in this preview session;
                nothing is submitted.
              </p>
              <fieldset className="my-4 grid gap-2 sm:grid-cols-2">
                <legend className="mb-2 font-label text-[16px] font-semibold">Choose events</legend>
                {events.map((event) => (
                  <label
                    key={event}
                    className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-ink bg-white px-3 text-[16px] has-checked:bg-gold"
                  >
                    <input
                      type="checkbox"
                      className="size-5 accent-wine"
                      checked={selected.includes(event)}
                      onChange={(change) =>
                        setSelected((previous) =>
                          change.target.checked
                            ? [...previous, event]
                            : previous.filter((item) => item !== event)
                        )
                      }
                    />
                    {event}
                  </label>
                ))}
              </fieldset>
              <p role="status" className="mb-4 text-[16px]">
                {selected.length} {selected.length === 1 ? "event" : "events"} selected
              </p>
              <Action onClick={() => dialog.current?.close()}>Done</Action>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
