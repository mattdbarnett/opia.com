import type { Media } from "@/payload-types";
import { media } from "@/lib/media";

/** Plain <img> for a Payload upload, so the theme CSS sizes it as before. */
export function Img({ value, alt, loading }: { value: number | Media | null | undefined; alt?: string; loading?: "lazy" }) {
  const m = media(value);
  if (!m) return null;
  return <img src={m.src} width={m.width} height={m.height} alt={alt ?? m.alt} loading={loading} />;
}
