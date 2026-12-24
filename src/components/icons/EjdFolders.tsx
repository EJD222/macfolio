import { GlossFolder } from "@/components/icons/Folder";
import { cn } from "@/lib/utils";

/** Columns filled on each row, on a 15 x 9 grid that spells "ejd". */
const rows = [
  [8, 14],
  [14],
  [1, 2, 3, 7, 8, 11, 12, 13, 14],
  [0, 4, 8, 10, 14],
  [0, 1, 2, 3, 4, 8, 10, 14],
  [0, 8, 10, 14],
  [1, 2, 3, 4, 8, 11, 12, 13, 14],
  [8],
  [6, 7],
];

const width = 844;
const height = 436;

type Props = {
  className?: string;
  /** When given, every folder is a button. */
  onSelect?: () => void;
};

export function EjdFolders({ className, onSelect }: Props) {
  return (
    <div className={cn("relative aspect-844/436 w-full", className)} role={onSelect ? undefined : "img"} aria-label={onSelect ? undefined : "ejd"}>
      {rows.flatMap((columns, row) =>
        columns.map((column) => {
          const style = {
            left: `${((column * 56) / width) * 100}%`,
            top: `${((row * 48) / height) * 100}%`,
            width: `${(61 / width) * 100}%`,
          };
          const key = `${row}-${column}`;

          return onSelect ? (
            <button
              key={key}
              type="button"
              onClick={onSelect}
              style={style}
              // One tab stop is enough for keyboard users.
              tabIndex={row === 0 && column === 8 ? 0 : -1}
              aria-label="Open a folder"
              className="absolute cursor-pointer transition-transform hover:z-10 hover:-translate-y-1 focus-visible:z-10"
            >
              <GlossFolder className="w-full" />
            </button>
          ) : (
            <span key={key} style={style} className="absolute">
              <GlossFolder className="w-full" />
            </span>
          );
        }),
      )}
    </div>
  );
}
