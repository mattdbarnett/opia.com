import type { Media } from "@/payload-types";

/* Helpers safe to use in client components (no Payload server code). */

/** Upload fields arrive as the populated document, or just its id if it couldn't be populated. */
export function media(value: number | Media | null | undefined) {
  if (!value || typeof value === "number") return null;
  return { src: value.url ?? "", alt: value.alt ?? "", width: value.width ?? undefined, height: value.height ?? undefined };
}

export const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Splits a list into rows of `size` items. */
export const rows = <T,>(items: T[], size = 3) => Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, i * size + size));
