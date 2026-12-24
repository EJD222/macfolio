import MenuBar from "@/components/MenuBar";
import WelcomeWindow from "@/components/WelcomeWindow";

export default function Home() {
	return (
		<main className="flex flex-col min-h-dvh items-center justify-center bg-linear-to-b from-[#4a6baf] to-[#b4c7ec] p-4">
			<MenuBar />
			<WelcomeWindow />
		</main>
	);
}