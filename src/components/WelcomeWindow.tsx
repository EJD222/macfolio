"use client";

import Window from "@/components/Window";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function WelcomeWindow() {
    const [open, SetOpen] = useState(true);

    if(!open) {
        return <Button onClick={() => SetOpen(true)} className="h-9 cursor-pointer rounded-full bg-navy px-9 hover:bg-navy/80">
           Open welcome.txt
        </Button>
    }

    return (
        <Window title="welcome.txt" onClose={() => SetOpen(false)} className="max-w-215">
            <p className="text-[28px] text-neutral-500 font-display">
                Hi, I&apos;m {" "}
                <mark className="bg-[#b3d4fc] px-1 font-semibold">EL-J Diaz</mark>
                . I&apos;m a    
            </p>
            <h1 className="mt-4 text-[clamp(3.5rem,9vw,8rem)] font-display font-bold leading-none text-ink">
                Full-Stack
                <br />
                Engineer
            </h1>
            <p className="mt-6 font-display text-3xl font-bold text-navy">
                + AI &amp; automation, with a designer&apos;s eye.
            </p>
            <p className="mt-4 max-w-md text-[17px] text-neutral-500">
                One year in the industry. I build web and mobile products end to end, and I design them too.
            </p>
            <div className="mt-8 flex gap-3">
                <Button className="h-9 cursor-pointer rounded-full bg-navy px-9 hover:bg-navy/80">
                    Open my work
                </Button>
                <Button variant="secondary" className="h-9 cursor-pointer rounded-full px-8">
                    Download CV
                </Button>
            </div>
        </Window>
    )
}