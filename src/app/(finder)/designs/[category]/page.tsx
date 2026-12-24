import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DesignGrid } from "@/components/work/DesignGrid";
import { designCategories } from "@/data/designs";

export function generateStaticParams() {
  return designCategories.map(({ slug }) => ({ category: slug }));
}

async function findCategory(params: PageProps<"/designs/[category]">["params"]) {
  const { category } = await params;
  return designCategories.find((item) => item.slug === category);
}

export async function generateMetadata({ params }: PageProps<"/designs/[category]">): Promise<Metadata> {
  return { title: (await findCategory(params))?.label };
}

export default function DesignCategoryPage({ params }: PageProps<"/designs/[category]">) {
  // The URL is read inside Suspense so navigating here stays instant.
  return (
    <Suspense>
      <DesignCategoryContent params={params} />
    </Suspense>
  );
}

async function DesignCategoryContent({ params }: Pick<PageProps<"/designs/[category]">, "params">) {
  const category = await findCategory(params);
  if (!category) notFound();

  return <DesignGrid category={category.slug} />;
}
