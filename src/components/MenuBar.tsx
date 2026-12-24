"use client";

import Clock from "./Clock";
import { Button } from "./ui/button";

const navLinks = ["Work", "About", "Contact"];

export default function MenuBar() {
    return (
        <header className="flex h-8 gap-4 items-center bg-white/80 px-4">
            <span className="text-sm font-bold">ejd</span>
            <nav className="flex gap-2">
                {navLinks.map((link) => (
                    <Button key={link} variant="ghost" size="sm" className="hover:bg-white/70 rounded-b-smgit add src public">
                        {link}
                    </Button>
                ))}
            </nav>
            <p className="ml-auto flex items-center gap-2 text-[13px]">
                <span className="size-2 rounded-full bg-green-500" />
                Open to full-stack roles and freelance work.
            </p>
            <Clock />
        </header>
    )
}