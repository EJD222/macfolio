"use client" 

import { useWindows } from "@/store/windows";
import DesktopIcon from "./DesktopIcon"

const icons = [
    { label: "Full Stack", icon: "/icons/folder.svg" },
    { label: "AI", icon: "/icons/folder.svg" },
    { label: "Designs", icon: "/icons/folder.svg" },
    { label: "Resume.pdf", icon: "/icons/file-pdf.svg" },
    { label: "welcome.txt", icon: "/icons/file-text.svg" },
];

export default function DesktopIcons() {
    const openWindow = useWindows((state) => state.openWindow);

    return (
        <nav aria-label="Desktop" className="flex flex-wrap gap-6 p-4 md:flex-col md:pt-8 md:pl-8">
            { icons.map((icon) => (
                <DesktopIcon 
                    key={icon.label} 
                    label={icon.label} 
                    icon={icon.icon} 
                    onClick={() => openWindow(icon.label)}
                />
            ))}
        </nav>
    )
}