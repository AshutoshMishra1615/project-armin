import chaiHand from "../../public/assets/about/chai-hand.png";
import nimbuMirchi from "../../public/assets/about/nimbu-mirchi.png";
import paniPuri from "../../public/assets/about/pani-puri.png";
import splash from "../../public/assets/about/splash.png";
import woman from "../../public/assets/about/woman.png";
import { ArtworkImage } from "../ArtworkImage";
import { AboutUsTitle } from "./AboutUsTitle";

/**
 * NITRUTSAV 2027 "About Us" section.
 * Desktop (`md+`) uses a 16:9 aspect-ratio-locked canvas with `container-type: size`
 * so the parchment frame, folk-art illustrations, and typography scale together
 * proportionally to match the reference composition.
 * Mobile (`< md`) switches to a stacked, legible layout with the same assets.
 */
export function AboutUsSection() {
  return (
    <section
      id="about-us"
      aria-labelledby="about-us-heading"
      className="relative w-full overflow-hidden bg-[#F5E6C4] pt-14 text-[#1F1410] md:pt-0"
    >
      <h2 id="about-us-heading" className="sr-only">
        About Us — NITRUTSAV 2027
      </h2>

      {/* Desktop / Tablet Proportional Canvas */}
      <div
        className="relative hidden w-full overflow-hidden md:block"
        style={{
          aspectRatio: "155 / 100",
          backgroundImage: "url('/assets/about/parchment-bg.jpg')",
          backgroundSize: "100% 100%",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          containerType: "size",
        }}
      >
        {/* Left: Nimbu Mirchi ("NAZAR NA LAGE") hanging inside the Mughal arch */}
        <ArtworkImage
          src={nimbuMirchi}
          sizes="21vw"
          alt="Nazar Na Lage nimbu mirchi charm"
          className="pointer-events-auto absolute z-10 h-auto origin-top cursor-pointer object-contain drop-shadow-[0_2px_4px_rgba(60,30,10,0.2)] transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:scale-[1.05] hover:rotate-[4deg] hover:drop-shadow-[0_6px_12px_rgba(60,30,10,0.28)] active:scale-[0.96] active:rotate-[-2deg] active:duration-100 motion-reduce:transition-none motion-reduce:hover:transform-none"
          style={{
            left: "-1.5%",
            top: "19%",
            width: "21%",
          }}
        />

        {/* Bottom-Left: Jamini Roy style woman illustration (facing right toward copy) */}
        <div
          className="pointer-events-auto absolute z-10 origin-bottom cursor-pointer transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:scale-[1.03] hover:-translate-y-[0.5%] active:scale-[0.97] active:duration-100 drop-shadow-[0_4px_8px_rgba(60,30,10,0.18)] hover:drop-shadow-[0_8px_16px_rgba(60,30,10,0.26)] motion-reduce:transition-none motion-reduce:hover:transform-none"
          style={{
            left: "7.5%",
            bottom: "-1%",
            width: "26.5%",
          }}
        >
          <ArtworkImage
            src={woman}
            sizes="26.5vw"
            alt="Traditional Indian folk-art woman illustration"
            className="h-auto w-full -scale-x-100 object-contain"
          />
        </div>

        {/* Upper-Right: Pani Puri plate */}
        <ArtworkImage
          src={paniPuri}
          sizes="25.5vw"
          alt="Plate of pani puri"
          className="pointer-events-auto absolute z-10 h-auto cursor-pointer object-contain drop-shadow-[0_4px_8px_rgba(60,30,10,0.22)] transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:scale-[1.06] hover:rotate-[4deg] hover:drop-shadow-[0_8px_16px_rgba(60,30,10,0.3)] active:scale-[0.95] active:rotate-[-2deg] active:duration-100 motion-reduce:transition-none motion-reduce:hover:transform-none"
          style={{
            right: "-5.5%",
            top: "23%",
            width: "25.5%",
          }}
        />

        {/* Bottom-Right: Henna hand holding cutting chai glass */}
        <ArtworkImage
          src={chaiHand}
          sizes="28vw"
          alt="Mehndi hand holding a glass of masala chai"
          className="pointer-events-auto absolute z-20 h-auto origin-bottom-right cursor-pointer object-contain drop-shadow-[0_4px_10px_rgba(60,30,10,0.25)] transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:scale-[1.05] hover:-translate-y-[0.5%] hover:-rotate-[2deg] hover:drop-shadow-[0_8px_18px_rgba(60,30,10,0.34)] active:scale-[0.96] active:rotate-[1deg] active:duration-100 motion-reduce:transition-none motion-reduce:hover:transform-none"
          style={{
            right: "-2%",
            bottom: "-1%",
            width: "28%",
          }}
        />

        {/* Center Column: Header + Body Copy + Taglines */}
        <div
          className="absolute z-20 flex flex-col items-center"
          style={{
            left: "36.2%",
            width: "38.5%",
            top: "12%",
            bottom: "3%",
            justifyContent: "space-between",
          }}
        >
          {/* Title block */}
          <div className="w-[82%]">
            <AboutUsTitle />
          </div>

          {/* Body paragraph with splash accents */}
          <div className="relative mx-auto w-[95%] text-[#1F1410]">
            <ArtworkImage
              src={splash}
              sizes="3.3vw"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -scale-x-100 object-contain"
              style={{
                left: "-10%",
                top: "-6.5%",
                width: "3.3cqw",
              }}
            />

            <div
              className="text-justify font-normal"
              style={{
                fontFamily:
                  "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: "1.64cqw",
                lineHeight: 1.44,
              }}
            >
              <p>
                <strong className="font-bold text-[#1F1410]">
                  NITRUTSAV 2027
                </strong>{" "}
                is a celebration of everything that makes us vibrantly,
                unapologetically desi. Embracing the spirit of{" "}
                <strong className="font-bold text-[#1F1410]">
                  Indian Maximalism
                </strong>
                , this year&apos;s edition brings traditions that meet trends,
                and the joy of being more. From electrifying performances to
                artistic expressions, NIT Rourkela comes alive with three days
                of creativity, culture, and chaos.
              </p>
              <p className="text-left" style={{ marginTop: "0.7cqw" }}>
                Come for the fest. Stay for the feeling.
              </p>
            </div>

            <ArtworkImage
              src={splash}
              sizes="3.3vw"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute rotate-90 object-contain"
              style={{
                right: "-2%",
                bottom: "-3%",
                width: "3.3cqw",
              }}
            />
          </div>

          {/* Bottom Taglines */}
          <div
            className="flex flex-col items-center text-center"
            style={{ gap: "0.65cqw", marginBottom: "1.8cqw" }}
          >
            <p
              className="font-semibold tracking-normal text-[#000000]"
              style={{
                fontFamily: "var(--font-athiti), var(--font-sans), sans-serif",
                fontSize: "1.85cqw",
                lineHeight: 1.2,
              }}
            >
              Culture served with a little extra masala.
            </p>
            <p
              className="font-normal tracking-wide text-[#A8240C]"
              style={{
                fontFamily:
                  "var(--font-bakbak), var(--font-devanagari), sans-serif",
                fontSize: "3.5cqw",
                lineHeight: 1.08,
              }}
              lang="hi"
            >
              थोड़ा देसी, थोड़ा ड्रामा
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Responsive Layout */}
      <div
        className="relative flex flex-col items-center gap-5 overflow-clip px-5 pt-6 pb-0 md:hidden"
        style={{
          backgroundImage: "url('/assets/about/parchment-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Top-Left: Nimbu Mirchi charm */}
        <ArtworkImage
          src={nimbuMirchi}
          sizes="min(22vw, 96px)"
          alt="Nazar Na Lage nimbu mirchi charm"
          className="pointer-events-none absolute -left-2 top-1 z-0 h-auto w-[22%] max-w-[96px] object-contain opacity-90 drop-shadow-[0_2px_4px_rgba(60,30,10,0.2)]"
        />

        {/* Top-Right: Pani Puri plate */}
        <ArtworkImage
          src={paniPuri}
          sizes="min(25vw, 110px)"
          alt="Plate of pani puri"
          className="pointer-events-none absolute -right-5 top-4 z-0 h-auto w-[25%] max-w-[110px] object-contain opacity-90 drop-shadow-[0_4px_8px_rgba(60,30,10,0.22)]"
        />

        <div className="relative z-10 w-[74%] max-w-[290px]">
          <AboutUsTitle />
        </div>

        <div
          className="relative z-10 mx-auto w-[92%] max-w-md text-justify font-normal text-[#1F1410]"
          style={{
            fontFamily:
              "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            fontSize: "clamp(0.9rem, 3.8vw, 1.05rem)",
            lineHeight: 1.55,
          }}
        >
          <ArtworkImage
            src={splash}
            sizes="(min-width: 40rem) 1.5rem, 1.25rem"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -left-4 -top-2 h-auto w-5 -scale-x-100 object-contain sm:w-6"
          />

          <p>
            <strong className="font-bold text-[#1F1410]">
              NITRUTSAV 2027
            </strong>{" "}
            is a celebration of everything that makes us vibrantly,
            unapologetically desi. Embracing the spirit of{" "}
            <strong className="font-bold text-[#1F1410]">
              Indian Maximalism
            </strong>
            , this year&apos;s edition brings traditions that meet trends, and
            the joy of being more. From electrifying performances to artistic
            expressions, NIT Rourkela comes alive with three days of creativity,
            culture, and chaos.
          </p>
          <p className="mt-2.5 text-left">
            Come for the fest. Stay for the feeling.
          </p>

          <ArtworkImage
            src={splash}
            sizes="(min-width: 40rem) 1.5rem, 1.25rem"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -bottom-1 h-auto w-5 rotate-90 object-contain sm:w-6"
          />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-1.5 text-center">
          <p
            className="font-semibold text-[#000000]"
            style={{
              fontFamily: "var(--font-athiti), var(--font-sans), sans-serif",
              fontSize: "clamp(0.95rem, 4vw, 1.15rem)",
              lineHeight: 1.25,
            }}
          >
            Culture served with a little extra masala.
          </p>
          <p
            className="font-normal tracking-wide text-[#A8240C]"
            style={{
              fontFamily:
                "var(--font-bakbak), var(--font-devanagari), sans-serif",
              fontSize: "clamp(1.65rem, 7.5vw, 2.25rem)",
              lineHeight: 1.1,
            }}
            lang="hi"
          >
            थोड़ा देसी, थोड़ा ड्रामा
          </p>
        </div>

        <div className="-mx-5 mt-1 flex w-[calc(100%+2.5rem)] items-end justify-between">
          <ArtworkImage
            src={woman}
            sizes="min(44vw, 200px)"
            alt="Traditional Indian folk-art woman illustration"
            className="h-auto w-[44%] max-w-[200px] -scale-x-100 object-contain drop-shadow-[0_4px_8px_rgba(60,30,10,0.18)]"
          />
          <ArtworkImage
            src={chaiHand}
            sizes="min(44vw, 200px)"
            alt="Mehndi hand holding a glass of masala chai"
            className="h-auto w-[44%] max-w-[200px] object-contain drop-shadow-[0_4px_10px_rgba(60,30,10,0.25)]"
          />
        </div>
      </div>
    </section>
  );
}
