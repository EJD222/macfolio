import type { Metadata } from "next";
import { EjdFolders } from "@/components/icons/EjdFolders";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About me" };

export default function AboutPage() {
  return (
    <>
      <EjdFolders className="mx-auto mt-4 max-w-76" />
      <h1 className="mt-9 font-display text-[28px] font-semibold">About me</h1>
      <p className="mt-4 max-w-150 text-[17px] leading-[21px]">
        Hello, my name is El-J. I&apos;m a Full-stack Engineer based in the Philippines. I build web and mobile products
        end to end, design them too, and I am going deeper into AI and automation.
      </p>
      <p className="mt-9 text-[17px] text-neutral-500">{site.status}.</p>
    </>
  );
}
