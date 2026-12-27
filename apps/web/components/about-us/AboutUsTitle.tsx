import chili from "../../public/assets/about/chili.png";
import titleAboutUs from "../../public/assets/about/title-about-us.png";
import titleHindi from "../../public/assets/about/title-hindi.png";
import { ArtworkImage } from "../ArtworkImage";

/**
 * Festive Indian folk-art "हमारे बारे में / ABOUT US" display header
 * with decorative red chili sticker, scaling proportionally with the
 * About Us section container via cqw units.
 */
export function AboutUsTitle() {
  return (
    <div className="relative flex w-full flex-col items-center select-none">
      {/* Gold Devanagari calligraphy */}
      <ArtworkImage
        src={titleHindi}
        sizes="(min-width: 48rem) 13.3vw, min(31.1vw - 0.78rem, 122px)"
        alt="हमारे बारे में"
        lang="hi"
        className="pointer-events-none -mb-1 h-auto w-[42%] object-contain drop-shadow-[0_1px_1px_rgba(92,28,10,0.22)] md:mb-[-0.8cqw]"
      />

      {/* Floral patterned "ABOUT US" + chili sticker */}
      <div className="relative flex w-full items-center justify-center">
        <ArtworkImage
          src={titleAboutUs}
          sizes="(min-width: 48rem) 27.2vw, min(63.7vw - 1.59rem, 250px)"
          alt="ABOUT US"
          className="pointer-events-none h-auto w-[86%] object-contain drop-shadow-[0_2px_2px_rgba(105,22,18,0.22)]"
        />

        <ArtworkImage
          src={chili}
          sizes="(min-width: 48rem) 5.7vw, min(13.4vw - 0.33rem, 53px)"
          alt=""
          aria-hidden="true"
          className="pointer-events-auto absolute -right-[9%] -top-[18%] h-auto w-[18%] rotate-[14deg] cursor-pointer object-contain drop-shadow-[0_3px_4px_rgba(80,20,10,0.25)] transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:scale-[1.12] hover:rotate-[20deg] hover:drop-shadow-[0_6px_10px_rgba(80,20,10,0.35)] motion-reduce:transition-none motion-reduce:hover:transform-none"
        />
      </div>
    </div>
  );
}
