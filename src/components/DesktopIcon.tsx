import Image from "next/image";
import { Button } from "./ui/button";

type DesktopIconProps = {
    label: string;
    icon: string;
    onClick?: () => void;
};

export default function DesktopIcon({ icon, label, onClick  }: DesktopIconProps) {
    return (
        <Button variant="ghost" 
            className="h-auto w-25 cursor-pointer flex-col gap-0.5 px-0 
            text-white hover:bg-white/10 hover:text-white"
            onClick={onClick}
        >
            <Image src={icon} alt="" width={100} height={62} className="h-auto w-full" />
            <span className="text-xs font-semibold">{label}</span>
        </Button>
    );
}