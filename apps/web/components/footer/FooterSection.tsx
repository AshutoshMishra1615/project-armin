"use client";

import { useEffect, useRef } from "react";
import bottomCollage from "../../public/assets/footer/bottom-collage.png";
import cornerLeft from "../../public/assets/footer/corner-left.png";
import cornerRight from "../../public/assets/footer/corner-right.png";
import lotusDivider from "../../public/assets/footer/lotus-divider.png";
import mandalaWatermark from "../../public/assets/footer/mandala-watermark.png";
import maroonArch from "../../public/assets/footer/maroon-arch.png";
import mehndiHand from "../../public/assets/footer/mehndi-hand.png";
import { ArtworkImage } from "../ArtworkImage";
import { FooterLogo } from "./FooterLogo";

const legalLinks = [
  { label: "Terms & Conditions", href: "#terms" },
  { label: "Privacy Policy", href: "#privacy" },
  { label: "Refund Policy", href: "#refund" },
  { label: "Code of Conduct", href: "#conduct" },
  { label: "Contact", href: "#contact" },
] as const;

const HOVER_TRANSITION =
  "color 180ms ease, background-color 180ms ease, border-color 180ms ease, transform 180ms ease";

export function FooterSection() {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--footer-progress", "1");
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const travel = Math.min(rect.height * 0.95, vh * 0.95) || 1;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / travel));
      el.style.setProperty("--footer-progress", progress.toFixed(4));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      id="footer"
      aria-label="NITRUTSAV Footer"
      className="relative flex w-full scroll-mt-24 flex-col justify-end overflow-clip bg-[#F5E3BE] pt-20 pb-2 text-[#FBF4E5] sm:pt-28 md:pb-3"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, #F5E6C4 0%, #F5E3BE 18%, #F5E3BE 78%, #4A0D10 100%)",
      }}
    >
      <div
        className="relative hidden w-full overflow-clip md:block"
        style={{
          aspectRatio: "16 / 10",
          containerType: "size",
        }}
      >
        <ArtworkImage
          data-footer-anim-item="mandala"
          src={mandalaWatermark}
          sizes="78vw"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 object-contain"
          style={{
            top: "-2%",
            width: "78%",
          }}
        />

        <ArtworkImage
          data-footer-anim-item="corner-left"
          src={cornerLeft}
          sizes="30vw"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-10 h-auto object-contain"
          style={{ width: "30%" }}
        />

        <ArtworkImage
          data-footer-anim-item="corner-right"
          src={cornerRight}
          sizes="24vw"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 z-10 h-auto object-contain"
          style={{ width: "24%" }}
        />

        <div
          data-footer-anim-item="logo"
          className="absolute left-1/2 z-20 flex w-[38%] -translate-x-1/2 justify-center"
          style={{
            top: "7.5%",
          }}
        >
          <FooterLogo />
        </div>

        <div
          data-footer-anim-item="hand-left"
          className="pointer-events-none absolute z-10"
          style={{
            left: "-1.5%",
            top: "20%",
            width: "32%",
          }}
        >
          <ArtworkImage
            src={mehndiHand}
            sizes="32vw"
            alt="Decorative mehndi hand"
            className="h-auto w-full -scale-x-100 object-contain drop-shadow-[0_6px_14px_rgba(60,30,10,0.22)]"
          />
        </div>

        <div
          data-footer-anim-item="hand-right"
          className="pointer-events-none absolute z-10"
          style={{
            right: "-1.5%",
            top: "20%",
            width: "32%",
          }}
        >
          <ArtworkImage
            src={mehndiHand}
            sizes="32vw"
            alt="Decorative mehndi hand"
            className="h-auto w-full object-contain drop-shadow-[0_6px_14px_rgba(60,30,10,0.22)]"
          />
        </div>

        <div
          data-footer-anim-item="arch-bg"
          className="absolute left-1/2 z-10 flex -translate-x-1/2 flex-col items-center justify-end"
          style={{
            width: "92%",
            bottom: "-1%",
          }}
        >
          <ArtworkImage
            src={maroonArch}
            sizes="92vw"
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-auto w-full object-contain drop-shadow-[0_-4px_18px_rgba(40,8,10,0.28)]"
          />
        </div>

        <ArtworkImage
          data-footer-anim-item="collage"
          src={bottomCollage}
          sizes="100vw"
          alt="Indian Maximalism cultural collage"
          className="pointer-events-none absolute bottom-0 left-0 z-20 h-auto w-full object-contain"
        />

        <div
          data-footer-anim-item="arch"
          className="absolute left-1/2 z-30 flex -translate-x-1/2 flex-col items-center text-center"
          style={{
            width: "52%",
            top: "61.5%",
            gap: "0.85cqw",
          }}
        >
          <p
            className="whitespace-nowrap font-serif italic text-[#FBF4E5]"
            style={{
              fontSize: "1.48cqw",
              lineHeight: 1.4,
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.45)",
            }}
          >
            A celebration of culture, creativity and campus spirit.
          </p>

          <div
            className="flex flex-wrap items-center justify-center"
            style={{ gap: "1.5cqw" }}
          >
            <a
              href="https://www.instagram.com/nitrutsav_nitr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.5em] rounded-full font-semibold tracking-[0.12em] text-[#FBF4E5] uppercase hover:-translate-y-px hover:border-[#E6C280] hover:bg-[#6A161A]/75 hover:text-[#E6C280] focus-visible:-translate-y-px focus-visible:border-[#E6C280] focus-visible:bg-[#6A161A]/75 focus-visible:text-[#E6C280] focus-visible:outline-none"
              style={{
                border: "1px solid rgba(230, 194, 128, 0.55)",
                backgroundColor: "rgba(74, 13, 16, 0.55)",
                backdropFilter: "blur(2px)",
                fontSize: "1.02cqw",
                padding: "0.52cqw 1.45cqw",
                transition: HOVER_TRANSITION,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[1.15em] w-[1.15em] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
              <span>INSTAGRAM</span>
            </a>

            <a
              href="https://www.whatsapp.com/channel/0029Vb7VdBI4Crfn867OO73q"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.5em] rounded-full font-semibold tracking-[0.12em] text-[#FBF4E5] uppercase hover:-translate-y-px hover:border-[#E6C280] hover:bg-[#6A161A]/75 hover:text-[#E6C280] focus-visible:-translate-y-px focus-visible:border-[#E6C280] focus-visible:bg-[#6A161A]/75 focus-visible:text-[#E6C280] focus-visible:outline-none"
              style={{
                border: "1px solid rgba(230, 194, 128, 0.55)",
                backgroundColor: "rgba(74, 13, 16, 0.55)",
                backdropFilter: "blur(2px)",
                fontSize: "1.02cqw",
                padding: "0.52cqw 1.45cqw",
                transition: HOVER_TRANSITION,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[1.15em] w-[1.15em] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                aria-hidden="true"
              >
                <path d="M 20 11.5 A 8 8 0 0 1 8.5 18.7 L 4 20 L 5.3 15.6 A 8 8 0 1 1 20 11.5 Z" />
                <path
                  d="M 9.5 9.2 C 9.8 11.8, 12.2 14.2, 14.8 14.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>WHATSAPP</span>
            </a>
          </div>

          <ul
            className="flex flex-wrap items-center justify-center tracking-[0.04em]"
            style={{
              gap: "0.5cqw 1.35cqw",
              fontSize: "0.96cqw",
              color: "rgba(251, 244, 229, 0.92)",
            }}
          >
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="underline-offset-4 hover:text-[#E6C280] hover:underline focus-visible:text-[#E6C280] focus-visible:underline focus-visible:outline-none"
                  style={{ transition: HOVER_TRANSITION }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <p className="text-[#F0DFC2]" style={{ fontSize: "0.96cqw" }}>
            Crafted with{" "}
            <span className="text-[#E6C280]" aria-label="love">
              ❤️
            </span>{" "}
            by{" "}
            <a
              href="https://gdsc-nitr.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E6C280] underline-offset-4 hover:opacity-85 hover:underline focus-visible:opacity-85 focus-visible:underline focus-visible:outline-none"
              style={{ transition: HOVER_TRANSITION }}
            >
              DSC NIT Rourkela
            </a>
          </p>

          <ArtworkImage
            src={lotusDivider}
            sizes="28.1vw"
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-auto w-[54%] object-contain opacity-95"
            style={{ marginTop: "-1.5cqw" }}
          />
        </div>
      </div>

      <div className="relative flex w-full flex-col items-center overflow-clip pt-10 md:hidden">
        <ArtworkImage
          data-footer-anim-item="mandala"
          src={mandalaWatermark}
          sizes="96vw"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 object-contain"
          style={{
            top: "2%",
            width: "96%",
          }}
        />
        <ArtworkImage
          data-footer-anim-item="corner-left"
          src={cornerLeft}
          sizes="34vw"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-10 h-auto w-[34%] object-contain"
        />
        <ArtworkImage
          data-footer-anim-item="corner-right"
          src={cornerRight}
          sizes="28vw"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 z-10 h-auto w-[28%] object-contain"
        />

        <div
          data-footer-anim-item="logo"
          className="relative z-20 mt-6 mb-4 w-[62%] max-w-[240px]"
        >
          <FooterLogo />
        </div>

        <div
          data-footer-anim-item="hand-left"
          className="pointer-events-none absolute z-10"
          style={{
            left: "-6%",
            top: "21%",
            width: "36%",
          }}
        >
          <ArtworkImage
            src={mehndiHand}
            sizes="36vw"
            alt="Decorative mehndi hand"
            className="h-auto w-full -scale-x-100 object-contain drop-shadow-[0_6px_14px_rgba(60,30,10,0.22)]"
          />
        </div>

        <div
          data-footer-anim-item="hand-right"
          className="pointer-events-none absolute z-10"
          style={{
            right: "-6%",
            top: "21%",
            width: "36%",
          }}
        >
          <ArtworkImage
            src={mehndiHand}
            sizes="36vw"
            alt="Decorative mehndi hand"
            className="h-auto w-full object-contain drop-shadow-[0_6px_14px_rgba(60,30,10,0.22)]"
          />
        </div>

        <div
          data-footer-anim-item="arch-bg"
          className="relative z-10 mt-6 w-[112%] max-w-none"
        >
          <ArtworkImage
            src={maroonArch}
            sizes="112vw"
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-auto w-full object-contain drop-shadow-[0_-4px_18px_rgba(40,8,10,0.28)]"
          />
        </div>

        <div className="relative z-20 -mt-10 w-full bg-[#4A0D10] pt-2 text-center">
          <div data-footer-anim-item="arch" className="px-5 pb-4">
            <p
              className="mx-auto max-w-xs font-serif italic text-[#FBF4E5]"
              style={{
                fontSize: "clamp(0.9rem, 3.8vw, 1.08rem)",
                textShadow: "0 2px 8px rgba(0, 0, 0, 0.45)",
              }}
            >
              A celebration of culture, creativity and campus spirit.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.instagram.com/nitrutsav_nitr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C280]/55 bg-[#4A0D10]/55 px-4 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#FBF4E5] uppercase hover:-translate-y-px hover:border-[#E6C280] hover:bg-[#6A161A]/75 hover:text-[#E6C280] focus-visible:-translate-y-px focus-visible:border-[#E6C280] focus-visible:bg-[#6A161A]/75 focus-visible:text-[#E6C280] focus-visible:outline-none"
                style={{ transition: HOVER_TRANSITION }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                <span>INSTAGRAM</span>
              </a>
              <a
                href="https://www.whatsapp.com/channel/0029Vb7VdBI4Crfn867OO73q"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C280]/55 bg-[#4A0D10]/55 px-4 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#FBF4E5] uppercase hover:-translate-y-px hover:border-[#E6C280] hover:bg-[#6A161A]/75 hover:text-[#E6C280] focus-visible:-translate-y-px focus-visible:border-[#E6C280] focus-visible:bg-[#6A161A]/75 focus-visible:text-[#E6C280] focus-visible:outline-none"
                style={{ transition: HOVER_TRANSITION }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <path d="M 20 11.5 A 8 8 0 0 1 8.5 18.7 L 4 20 L 5.3 15.6 A 8 8 0 1 1 20 11.5 Z" />
                  <path
                    d="M 9.5 9.2 C 9.8 11.8, 12.2 14.2, 14.8 14.5"
                    strokeLinecap="round"
                  />
                </svg>
                <span>WHATSAPP</span>
              </a>
            </div>

            <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#FBF4E5]/90">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="underline-offset-4 hover:text-[#E6C280] hover:underline focus-visible:text-[#E6C280] focus-visible:underline focus-visible:outline-none"
                    style={{ transition: HOVER_TRANSITION }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-xs text-[#F0DFC2]">
              Crafted with{" "}
              <span className="text-[#E6C280]" aria-label="love">
                ❤️
              </span>{" "}
              by{" "}
              <a
                href="https://gdsc-nitr.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#E6C280] underline-offset-4 hover:opacity-85 hover:underline focus-visible:opacity-85 focus-visible:underline focus-visible:outline-none"
                style={{ transition: HOVER_TRANSITION }}
              >
                DSC NIT Rourkela
              </a>
            </p>

            <ArtworkImage
              src={lotusDivider}
              sizes="min(65vw - 1.625rem, 240px)"
              alt=""
              aria-hidden="true"
              className="mx-auto mt-3 h-auto w-[65%] max-w-[240px] object-contain opacity-95"
            />
          </div>

          <ArtworkImage
            data-footer-anim-item="collage"
            src={bottomCollage}
            sizes="100vw"
            alt="Indian Maximalism cultural collage"
            className="pointer-events-none mt-2 h-auto w-full object-contain"
          />
        </div>
      </div>

    </footer>
  );
}
