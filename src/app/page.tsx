import MenuBar from "@/components/MenuBar";
import WelcomeWindow from "@/components/WelcomeWindow";

export default function Home() {
	return (
		<main className="flex flex-col min-h-dvh bg-linear-to-b from-[#4a6baf] to-[#b4c7ec]">
			<MenuBar />
			<div className="flex flex-1 items-center justify-center p-4">
				<WelcomeWindow />
			</div>
		</main>
	);
}