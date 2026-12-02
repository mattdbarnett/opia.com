/* Minimal builders for Lexical rich-text JSON, used to seed rich-text fields. */

type Run = string | { bold: string };

const text = (run: Run) => ({
  type: "text",
  text: typeof run === "string" ? run : run.bold,
  format: typeof run === "string" ? 0 : 1,
  detail: 0,
  mode: "normal",
  style: "",
  version: 1,
});

const base = { direction: "ltr" as const, format: "" as const, indent: 0, version: 1 };

export const p = (...runs: Run[]) => ({ ...base, type: "paragraph", textFormat: 0, textStyle: "", children: runs.map(text) });

export const ul = (...items: string[]) => ({
  ...base,
  type: "list",
  listType: "bullet",
  start: 1,
  tag: "ul",
  children: items.map((item, i) => ({ ...base, type: "listitem", value: i + 1, children: [text(item)] })),
});

export const richText = (...children: object[]) => ({ root: { ...base, type: "root", children } }) as never;
