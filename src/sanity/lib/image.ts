import createImageUrlBuilder from "@sanity/image-url";
import { client } from "./client";
import { SanityImageData } from "@/types/landing";

const imageBuilder = createImageUrlBuilder(client);

export function urlForImage(source?: SanityImageData | null) {
  if (!source || !source.asset) {
    return null;
  }
  return imageBuilder.image(source);
}

