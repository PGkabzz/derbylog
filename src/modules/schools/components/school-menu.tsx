"use client";

import { Bell, Ellipsis, Flag, Globe, Share } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type SchoolMenuProps = {
  name: string;
  website: string | null;
};

// The three dots in the school header.
export function SchoolMenu({ name, website }: SchoolMenuProps) {
  const [copied, setCopied] = useState(false);

  async function share(event: Event) {
    const url = window.location.href;

    // A phone opens its own share list. A laptop without one copies the link.
    if (navigator.share) {
      // Closing the share list gives an error, which is fine.
      await navigator.share({ title: name, url }).catch(() => {});
    } else {
      event.preventDefault();
      await navigator.clipboard.writeText(url);
      setCopied(true);
    }
  }

  return (
    <DropdownMenu onOpenChange={() => setCopied(false)}>
      <DropdownMenuTrigger asChild>
        <Button variant="glass" size="icon-lg" aria-label="More">
          <Ellipsis className="size-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuItem onSelect={share}>
          {copied ? "Link copied" : "Share"}
          <Share aria-hidden="true" />
        </DropdownMenuItem>
        {website && (
          <DropdownMenuItem asChild>
            <a href={website} target="_blank" rel="noreferrer">
              Visit website
              <Globe aria-hidden="true" />
            </a>
          </DropdownMenuItem>
        )}
        {/* TODO: these two need a login, like Follow. */}
        <DropdownMenuItem>
          Notifications
          <Bell aria-hidden="true" />
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          Report a mistake
          <Flag aria-hidden="true" />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
