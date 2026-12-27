import logo from "../../public/assets/footer/nitrutsav-logo.png";
import { ArtworkImage } from "../ArtworkImage";

export function FooterLogo() {
  return (
    <div className="relative flex w-full flex-col items-center select-none">
      <ArtworkImage
        src={logo}
        sizes="(min-width: 48rem) 38vw, min(62vw, 240px)"
        alt="NITRUTSAV 2026"
        className="h-auto w-full object-contain"
        style={{
          filter: "drop-shadow(0 3px 8px rgba(74, 13, 16, 0.25))",
        }}
      />
    </div>
  );
}
