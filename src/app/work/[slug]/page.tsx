import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AppWindow from "@/components/AppWindow";
import { BrowserWindow } from "@/components/work/BrowserWindow";
import { casePage, CaseStudy } from "@/components/work/CaseStudy";
import { DemoVideo, Redirect, Screenshots } from "@/components/work/Media";
import { projects, type MediaBlock, type Project } from "@/data/projects";

// Planned projects have no page yet.
const published = projects.filter((project) => !project.planned);

export function generateStaticParams() {
  return published.map(({ slug }) => ({ slug }));
}

async function findProject(params: PageProps<"/work/[slug]">["params"]) {
  const { slug } = await params;
  return published.find((project) => project.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = await findProject(params);
  return { title: project?.name, description: project?.summary };
}

function Media({ block, project }: { block: MediaBlock; project: Project }) {
  if (block.type === "screenshots") return <Screenshots count={block.count} />;
  if (block.type === "video") return <DemoVideo />;
  return <Redirect href={project.liveUrl} />;
}

export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  // The URL is read inside Suspense so navigating here stays instant.
  return (
    <Suspense>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const project = await findProject(params);
  if (!project) notFound();

  const overview = (
    <CaseStudy
      headline={project.headline}
      summary={project.summary}
      meta={[
        { label: "My role", value: "[Your role]" },
        { label: "Platform", value: "[Web or mobile]" },
        { label: "Team", value: "[Solo or team of #]" },
        { label: "Tech stack", value: project.stack },
      ]}
      actions={[
        { label: "Live site", href: project.liveUrl },
        { label: "GitHub", href: project.repoUrl },
      ]}
      award={project.award}
    >
      {project.media.map((block) => (
        <Media key={block.type} block={block} project={project} />
      ))}
    </CaseStudy>
  );

  return (
    <AppWindow label={project.name}>
      <BrowserWindow
        path={["ejd", "work", project.slug]}
        backHref="/work"
        tabs={[
          { label: "Overview", content: overview },
          {
            label: "Contributions",
            content: <p className={`${casePage} text-neutral-500`}>[What you built on {project.name}.]</p>,
          },
        ]}
      />
    </AppWindow>
  );
}
