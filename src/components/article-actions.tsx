"use client";

import { useState } from "react";
import { Check, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/data/routes";

interface ArticleActionsProps {
  title: string;
  description: string;
  slug: string;
}

export function ArticleActions({ title, description, slug }: ArticleActionsProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.href;

    // Native share sheet (mobile + supported desktop browsers).
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: description, url });
      } catch {
        // User dismissed the share sheet — nothing to do.
      }
      return;
    }

    // Fallback: copy the link to the clipboard.
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context) — silently ignore.
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline" size="sm" onClick={handleShare}>
        {copied ? <Check className="size-4" /> : <Share2 className="size-4" />}
        {copied ? "Link copied" : "Share"}
      </Button>

      <Button asChild variant="outline" size="sm">
        <a href={`${ROUTES.ARTICLES}/${slug}/download`} download={`${slug}.mdx`}>
          <Download className="size-4" />
          .mdx
        </a>
      </Button>
    </div>
  );
}
