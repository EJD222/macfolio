import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type WindowProps = {
	title: string;
	className?: string;
	onClose?: () => void;
	children: React.ReactNode;
};

export default function Window({ title, className, onClose, children  }: WindowProps) {
	return (
		<Card className={cn("w-full gap-0  overflow-hidden rounded-2xl bg-white py-0 shadow-2xl", className)}>
			<div className="relative flex h-11 items-center gap-2 border-b px-4">
				<div className="flex gap-2">
					<button onClick={onClose} className="size-3 rounded-full bg-[#ff5f57]"></button>
					<span className="size-3 rounded-full bg-[#febc2e]"></span>
					<span className="size-3 rounded-full bg-[#28c840]"></span>
				</div>
				<h2 className="pointer-events-none absolute inset-x-0 text-center text-[13px] font-semibold text-ink">
					{title}
				</h2>
			</div>
			<div className="p-14">{children}</div>
		</Card>
	);
}