import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import defaultCover from "@assets/images/doskvol-line-engraving.png";
import { SITE } from "@config";

export const mediaNamespace = { media: "http://search.yahoo.com/mrss/" };

export async function rssCover(image: ImageMetadata = defaultCover) {
  const cover = await getImage({
    src: image,
    width: 1200,
    format: "jpeg",
    background: "#f1e9d8",
  });
  const url = new URL(cover.src, SITE.website).href.replaceAll("&", "&amp;");
  return `<media:content url="${url}" medium="image" type="image/jpeg" />`;
}
