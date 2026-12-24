import DesktopIcons from "@/components/DesktopIcons";
import MenuBar from "@/components/MenuBar";
import WelcomeWindow from "@/components/WelcomeWindow";

export default function Home() {
	return (
		<main className="flex flex-col min-h-dvh bg-linear-to-b from-[#4a6baf] to-[#b4c7ec]">
			<MenuBar />
			<div className="flex flex-1 md:flex-row flex-col">
				<DesktopIcons />
				<div className="flex-1 flex items-center justify-center">
					<WelcomeWindow />
				</div>
			</div>
		</main>
	);
}