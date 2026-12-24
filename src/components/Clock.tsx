"use Client";

import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
    const id = setInterval(onChange, 1000);
    return () => clearInterval(id);
};

const getCurrentTime = () => 
    new Date().toLocaleString("en-US", { 
        weekday: "short", 
        hour: "numeric", 
        minute: "2-digit" 
});

export default function Clock() {
    const time = useSyncExternalStore(subscribe, getCurrentTime, () => "");
    return <time className="text-[13px]">{time}</time>;
}