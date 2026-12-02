"use client";

import { useRowLabel } from "@payloadcms/ui";

/** Labels array rows in the admin with the item's own name, e.g. "Contact Us" instead of "Nav Item 05". */
export function RowLabel() {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>();
  const name = ["label", "title", "heading", "name", "description"].map((key) => data?.[key]).find((value) => typeof value === "string" && value);
  return <span>{(name as string) ?? `Item ${(rowNumber ?? 0) + 1}`}</span>;
}
