import { FileGrid } from "@/components/work/FileGrid";
import { categoryOf, designs, type DesignCategory } from "@/data/designs";

const previews: Record<DesignCategory, string> = {
  logos: "Logo",
  "graphic-design": "Image",
  "ui-ux": "Screen",
};

export function DesignGrid({ category }: { category?: DesignCategory }) {
  return (
    <FileGrid
      items={designs
        .filter((design) => !category || design.category === category)
        .map((design) => ({
          key: design.slug,
          href: `/design/${design.slug}`,
          name: design.name,
          summary: categoryOf(design).kind,
          preview: previews[design.category],
        }))}
    />
  );
}
