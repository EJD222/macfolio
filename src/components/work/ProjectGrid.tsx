import { FileGrid } from "@/components/work/FileGrid";
import { projects, type ProjectCategory } from "@/data/projects";

export function ProjectGrid({ category }: { category: ProjectCategory }) {
  return (
    <FileGrid
      items={projects
        .filter((project) => project.categories.includes(category))
        .map((project) => ({
          key: project.slug,
          href: project.planned ? undefined : `/work/${project.slug}`,
          name: project.name,
          summary: project.summary,
          preview: project.planned ? "Planned" : "Screenshot",
        }))}
    />
  );
}
