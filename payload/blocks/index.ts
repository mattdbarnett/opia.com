import type { Block } from "payload";
import { image, link, rowLabel } from "../fields";

/* One block per visually separate section of the homepage, in page order. */

export const HeroSlider: Block = {
  slug: "heroSlider",
  interfaceName: "HeroSliderBlock",
  labels: { singular: "Hero carousel", plural: "Hero carousels" },
  fields: [
    {
      name: "slides",
      type: "array",
      minRows: 1,
      required: true,
      admin: { components: rowLabel, initCollapsed: true },
      fields: [
        image("background", "Background image"),
        { name: "darkOverlay", type: "checkbox", label: "Darken the background" },
        { name: "heading", type: "text", required: true },
        { name: "title", type: "text", label: "Italic title", admin: { description: "Large italic line under the heading." } },
        { name: "text", type: "textarea" },
        { name: "buttonLabel", type: "text", required: true },
        link("buttonLink", "Button link"),
        { name: "openInNewTab", type: "checkbox" },
      ],
    },
  ],
};

export const Intro: Block = {
  slug: "intro",
  interfaceName: "IntroBlock",
  labels: { singular: "Intro text", plural: "Intro texts" },
  fields: [
    { name: "body", type: "richText", required: true },
    {
      name: "buttons",
      type: "array",
      admin: { components: rowLabel },
      fields: [{ name: "label", type: "text", required: true }, link()],
    },
  ],
};

export const FeatureGuide: Block = {
  slug: "featureGuide",
  interfaceName: "FeatureGuideBlock",
  labels: { singular: "Image and text", plural: "Image and text" },
  fields: [
    image("image", "Image"),
    { name: "heading", type: "text", required: true },
    { name: "body", type: "richText", required: true },
    { name: "buttonLabel", type: "text", required: true },
    link("buttonLink", "Button and image link"),
  ],
};

export const Stats: Block = {
  slug: "stats",
  interfaceName: "StatsBlock",
  labels: { singular: "Statistics", plural: "Statistics" },
  fields: [
    { name: "heading", type: "text", required: true },
    { name: "body", type: "richText" },
    {
      name: "stats",
      type: "array",
      
      admin: { components: rowLabel, description: "Shown three to a row." },
      fields: [
        image("icon", "Icon"),
        {
          type: "row",
          fields: [
            { name: "prefix", type: "text", admin: { width: "20%" } },
            { name: "value", type: "text", required: true, admin: { width: "40%", description: "Number that counts up, e.g. 8,000,000" } },
            { name: "suffix", type: "text", admin: { width: "20%" } },
          ],
        },
        { name: "description", type: "text", required: true },
      ],
    },
  ],
};

export const Clients: Block = {
  slug: "clients",
  interfaceName: "ClientsBlock",
  labels: { singular: "Client logos", plural: "Client logos" },
  fields: [
    { name: "heading", type: "text", required: true },
    { name: "intro", type: "textarea" },
    {
      name: "logos",
      type: "array",
      admin: { components: rowLabel },
      fields: [image("logo", "Logo"), { name: "name", type: "text", required: true }],
    },
  ],
};

export const Approaches: Block = {
  slug: "approaches",
  interfaceName: "ApproachesBlock",
  labels: { singular: "Cards", plural: "Cards" },
  fields: [
    {
      name: "cards",
      type: "array",
      
      admin: { components: rowLabel, description: "Shown three to a row." },
      fields: [
        { name: "title", type: "text", required: true },
        { name: "text", type: "textarea", required: true },
        { name: "buttonLabel", type: "text", defaultValue: "Find out more", required: true },
        link(),
      ],
    },
  ],
};

export const Solutions: Block = {
  slug: "solutions",
  interfaceName: "SolutionsBlock",
  labels: { singular: "Icon grid", plural: "Icon grids" },
  fields: [
    { name: "heading", type: "text", required: true },
    { name: "body", type: "richText" },
    {
      name: "items",
      type: "array",
      
      admin: { components: rowLabel, description: "Shown three to a row." },
      fields: [
        image("icon", "Icon"),
        { name: "title", type: "text", required: true },
        { name: "text", type: "textarea", required: true },
        { name: "linkLabel", type: "text", defaultValue: "Click here", required: true },
        link(),
      ],
    },
  ],
};

export const LatestNews: Block = {
  slug: "latestNews",
  interfaceName: "LatestNewsBlock",
  labels: { singular: "News cards", plural: "News cards" },
  fields: [
    { name: "heading", type: "text", required: true },
    {
      name: "articles",
      type: "array",
      maxRows: 3,
      admin: { components: rowLabel },
      fields: [
        image("image", "Image"),
        { name: "date", type: "date", required: true, admin: { date: { pickerAppearance: "dayOnly", displayFormat: "d MMMM yyyy" } } },
        { name: "title", type: "text", required: true },
        link(),
      ],
    },
  ],
};

export const ContactCta: Block = {
  slug: "contactCta",
  interfaceName: "ContactCtaBlock",
  labels: { singular: "Call to action", plural: "Calls to action" },
  fields: [
    { name: "heading", type: "text", required: true },
    { name: "buttonLabel", type: "text", required: true },
    link("buttonLink", "Button link"),
  ],
};

export const blocks = [HeroSlider, Intro, FeatureGuide, Stats, Clients, Approaches, Solutions, LatestNews, ContactCta];
