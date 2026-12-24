"use client";

import { toast } from "@/components/Toast";
import { Button } from "@/components/ui/button";

/** A button for a link that hasn't been filled in yet. */
export function PlaceholderButton({ message, ...props }: React.ComponentProps<typeof Button> & { message: string }) {
  return <Button variant="secondary" {...props} onClick={() => toast(message)} />;
}
