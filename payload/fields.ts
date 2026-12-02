import type { Field } from "payload";

/** Optional destination. When empty, the item renders without a link, as it does today. */
export const link = (name = "link", label = "Link"): Field => ({
  name,
  label,
  type: "text",
  admin: { description: "Optional URL. Leave empty for no link." },
});

export const image = (name: string, label: string, required = true): Field => ({
  name,
  label,
  type: "upload",
  relationTo: "media",
  required,
});

/** Shows each array row's own name in the admin instead of "Item 01". */
export const rowLabel = { RowLabel: "/payload/RowLabel#RowLabel" };
