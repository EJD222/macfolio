import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AppWindow from "@/components/AppWindow";
import { BrowserWindow } from "@/components/work/BrowserWindow";
import { casePage, CaseStudy } from "@/components/work/CaseStudy";
import { PhotoViewer } from "@/components/work/PhotoViewer";
import { designs, type Design } from "@/data/designs";

export function generateStaticParams() {
  return designs.map(({ slug }) => ({ slug }));
}

async function findDesign(params: PageProps<"/design/[slug]">["params"]) {
  const { slug } = await params;
  return designs.find((design) => design.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/design/[slug]">): Promise<Metadata> {
  return { title: (await findDesign(params))?.name };
}

const headline = "[Project name and what it is]";
const summary = "One short sentence about the design.";

function DesignView({ design }: { design: Design }) {
  if (design.view === "gallery") return <PhotoViewer title={design.name} />;

  const path = ["ejd", "design", "[project]"];
  const backHref = `/designs/${design.category}`;

  if (design.view === "single") {
    const overview = (
      <div className="flex h-full min-h-110 flex-col px-5 py-7 md:px-16">
        <h1 className="font-display text-2xl font-semibold md:text-[30px] md:leading-10">{headline}</h1>
        <p className="mt-2 text-[15px] text-neutral-500">{summary}</p>
        <div className="mt-3 flex flex-1 items-center justify-center rounded-xl bg-[#e7edfa] text-neutral-500">
          Your photo (replace)
        </div>
      </div>
    );
    return <BrowserWindow path={path} backHref={backHref} tabs={[{ label: "Overview", content: overview }]} />;
  }

  const overview = (
    <CaseStudy
      headline={headline}
      summary={summary}
      meta={[
        { label: "My role", value: "[Your role]" },
        { label: "Platform", value: "[Web or mobile app]" },
        { label: "Team", value: "[Solo or team of #]" },
        { label: "Tools", value: "Figma" },
      ]}
      actions={[{ label: "Prototype", href: null }]}
    >
      <div className="flex justify-center rounded-[14px] bg-[#e7edfa] py-6">
        <div className="flex h-115 w-52.5 items-center justify-center rounded-3xl bg-white text-[13px] text-neutral-500">
          Figma prototype
        </div>
      </div>
    </CaseStudy>
  );

  return (
    <BrowserWindow
      path={path}
      backHref={backHref}
      tabs={[
        { label: "Overview", content: overview },
        { label: "Contributions", content: <p className={`${casePage} text-neutral-500`}>[What you designed.]</p> },
      ]}
    />
  );
}

export default function DesignPage({ params }: PageProps<"/design/[slug]">) {
  // The URL is read inside Suspense so navigating here stays instant.
  return (
    <Suspense>
      <DesignContent params={params} />
    </Suspense>
  );
}

async function DesignContent({ params }: Pick<PageProps<"/design/[slug]">, "params">) {
  const design = await findDesign(params);
  if (!design) notFound();

  return (
    <AppWindow label={design.name}>
      <DesignView design={design} />
    </AppWindow>
  );
}
