export const designCategories = [
  { slug: "logos", label: "Logos", kind: "Logo" },
  { slug: "graphic-design", label: "Graphic design", kind: "Graphic design" },
  { slug: "ui-ux", label: "UI / UX", kind: "UI / UX" },
] as const;

export type DesignCategory = (typeof designCategories)[number]["slug"];

export type Design = {
  slug: string;
  name: string;
  category: DesignCategory;
  /** Which window opens: thumbnails, one large image, or a case study. */
  view: "gallery" | "single" | "case-study";
};

// Every name is a placeholder until real work is added.
export const designs: Design[] = [
  { slug: "logo-1", name: "[Logo name]", category: "logos", view: "gallery" },
  { slug: "poster", name: "[Poster or campaign]", category: "graphic-design", view: "single" },
  { slug: "app-1", name: "[App or site name]", category: "ui-ux", view: "case-study" },
  { slug: "logo-2", name: "[Logo name]", category: "logos", view: "gallery" },
  { slug: "social-media", name: "[Social media set]", category: "graphic-design", view: "gallery" },
  { slug: "app-2", name: "[App or site name]", category: "ui-ux", view: "case-study" },
];

export function categoryOf(design: Design) {
  return designCategories.find((c) => c.slug === design.category)!;
}
