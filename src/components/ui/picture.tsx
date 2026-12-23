import { join } from "node:path";
import sharp from "sharp";
import { imageVariants } from "@/lib/content/images";

type PictureProps = {
  folder: string;
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  isPriority?: boolean;
  isLazy?: boolean;
};

export async function Picture({
  folder,
  src,
  alt,
  sizes,
  className,
  isPriority = false,
  isLazy = !isPriority,
}: PictureProps) {
  const { width, height } = await sharp(join(process.cwd(), "content", folder, src)).metadata();
  const variants = imageVariants(folder, src, width);

  return (
    <img
      src={variants.at(-1)?.url}
      srcSet={variants.map((variant) => `${variant.url} ${variant.width}w`).join(", ")}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={isLazy ? "lazy" : "eager"}
      fetchPriority={isPriority ? "high" : undefined}
      className={className}
    />
  );
}
