import Image, { type ImageProps, type StaticImageData } from "next/image";

type ArtworkImageProps = Pick<
  ImageProps,
  "alt" | "aria-hidden" | "className" | "lang" | "style"
> & {
  src: StaticImageData;
  sizes: string;
};

export function ArtworkImage({ src, alt, style, ...props }: ArtworkImageProps) {
  // Resized variants round to whole pixels. Keep the original proportions at every size.
  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      draggable={false}
      style={{ ...style, aspectRatio: `${src.width} / ${src.height}` }}
    />
  );
}
