import { EjdFolders } from "@/components/icons/EjdFolders";

export function Intro({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="flex min-h-dvh flex-col items-center justify-center bg-white px-6 pb-[min(8vh,70px)] text-navy">
      <EjdFolders onSelect={onOpen} className="max-w-211 max-h-[55dvh]" />
      <p className="mt-[76px] text-center font-display text-xl font-semibold max-lg:mt-10 sm:text-2xl">
        El-J Diaz&ensp;·&ensp;Full stack, AI, Designs
      </p>
      <button type="button" onClick={onOpen} className="mt-3 cursor-pointer text-sm hover:underline">
        Click a folder to open
      </button>
    </section>
  );
}
