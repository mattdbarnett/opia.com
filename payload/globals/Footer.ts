import type { GlobalConfig } from "payload";
import { image, link, rowLabel } from "../fields";

export const Footer: GlobalConfig = {
  slug: "footer",
  access: { read: () => true },
  fields: [
    {
      name: "offices",
      type: "array",
      admin: { components: rowLabel },
      maxRows: 4,
      fields: [
        { name: "hours", type: "text", defaultValue: "Mon-Fri 9am – 6pm" },
        { name: "name", type: "text", required: true },
        { name: "address", type: "textarea" },
        { name: "phone", type: "text", required: true, admin: { description: "As displayed, e.g. +44 (0) 333 888 4020" } },
        { name: "phoneNumber", type: "text", required: true, admin: { description: "For dialling, e.g. +4403338884020" } },
      ],
    },
    { name: "linkedin", label: "LinkedIn URL", type: "text" },
    { name: "legalLinks", type: "array", admin: { components: rowLabel }, fields: [{ name: "label", type: "text", required: true }, link()] },
    {
      name: "certifications",
      type: "array",
      admin: { components: rowLabel },
      fields: [image("image", "Badge"), { name: "text", type: "textarea" }],
    },
    {
      name: "documents",
      type: "array",
      admin: { components: rowLabel, description: "Shown under the last certification." },
      fields: [{ name: "label", type: "text", required: true }, link()],
    },
    { name: "copyright", type: "text", defaultValue: "© 2026 Opia." },
  ],
};
