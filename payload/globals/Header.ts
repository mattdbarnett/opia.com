import type { Field, GlobalConfig } from "payload";
import { image, link, rowLabel } from "../fields";

const linkFields: Field[] = [{ name: "label", type: "text", required: true }, link()];

export const Header: GlobalConfig = {
  slug: "header",
  access: { read: () => true },
  fields: [
    image("logo", "Logo"),
    {
      name: "navItems",
      label: "Menu",
      type: "array",
      
      admin: { components: rowLabel, initCollapsed: true },
      fields: [
        {
          name: "type",
          type: "select",
          required: true,
          defaultValue: "link",
          options: [
            { label: "Link", value: "link" },
            { label: "Dropdown", value: "dropdown" },
            { label: "Mega menu (columns)", value: "mega" },
          ],
        },
        ...linkFields,
        {
          name: "children",
          label: "Dropdown links",
          type: "array",
          
          admin: { components: rowLabel, condition: (_, item) => item?.type === "dropdown" },
          fields: linkFields,
        },
        {
          name: "columns",
          type: "array",
          
          admin: { components: rowLabel, condition: (_, item) => item?.type === "mega" },
          fields: [
            {
              name: "groups",
              type: "array",
              admin: { components: rowLabel },
              fields: [...linkFields, { name: "links", type: "array", admin: { components: rowLabel }, fields: linkFields }],
            },
          ],
        },
      ],
    },
    {
      name: "languages",
      type: "array",
      
      admin: { components: rowLabel, description: "The first language is the current one; its flag is shown in the menu." },
      fields: [{ name: "label", type: "text", required: true }, image("flag", "Flag"), link()],
    },
  ],
};
