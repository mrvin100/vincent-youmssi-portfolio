"use client";

import { useEffect, useId, useState } from "react";
import { useTheme } from "next-themes";

/**
 * Renders a mermaid diagram from its source text on the client.
 * mermaid is browser-only, so it is dynamically imported inside an effect
 * (keeps it out of the server bundle). Falls back to the raw code block if a
 * diagram fails to parse.
 */
export function Mermaid({ chart }: { chart: string }) {
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const { resolvedTheme } = useTheme();
  const rawId = useId();

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "loose",
          theme: resolvedTheme === "dark" ? "dark" : "default",
        });
        const id = `mermaid-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
        const { svg } = await mermaid.render(id, chart);
        if (active) {
          setSvg(svg);
          setFailed(false);
        }
      } catch {
        if (active) setFailed(true);
      }
    })();

    return () => {
      active = false;
    };
  }, [chart, resolvedTheme, rawId]);

  if (failed) {
    return (
      <pre className="overflow-x-auto rounded-md border border-border bg-muted p-4 text-sm text-foreground">
        <code>{chart}</code>
      </pre>
    );
  }

  if (svg === null) {
    return (
      <div
        className="my-4 h-32 animate-pulse rounded-md border border-border bg-muted"
        aria-hidden
      />
    );
  }

  return (
    <div
      className="my-4 flex justify-center overflow-x-auto rounded-md border border-border bg-white p-4 dark:bg-muted [&_svg]:h-auto [&_svg]:max-w-full"
      // mermaid output is generated from trusted, repo-authored diagram source.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
