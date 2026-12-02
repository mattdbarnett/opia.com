import type { CollectionConfig } from "payload";
import { blocks } from "../blocks";

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "updatedAt"],
    description: 'The page with the slug "home" is the homepage.',
  },
  access: { read: () => true },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { position: "sidebar", description: '"home" is served at /, anything else at /<slug>.' },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Sections",
          fields: [{ name: "layout", label: "Sections", type: "blocks", blocks, required: true }],
        },
        {
          label: "SEO",
          name: "meta",
          fields: [
            { name: "title", type: "text" },
            { name: "description", type: "textarea" },
          ],
        },
      ],
    },
  ],
};
