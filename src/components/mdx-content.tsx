import { isValidElement, type ComponentPropsWithoutRef, type ReactElement } from "react";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { Mermaid } from "@/components/mermaid";

/**
 * Maps MDX/Markdown elements to elements styled with the site's design tokens,
 * so article bodies match the rest of the portfolio without a CSS framework.
 */
const components = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h1 className="mt-10 text-2xl font-bold tracking-tight text-foreground" {...props} />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="mt-8 text-xl font-semibold tracking-tight text-foreground" {...props} />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 className="mt-6 text-lg font-semibold text-foreground" {...props} />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="leading-relaxed text-muted-foreground" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="list-inside list-disc space-y-1 text-muted-foreground" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="list-inside list-decimal space-y-1 text-muted-foreground" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => <li className="leading-relaxed" {...props} />,
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="border-l-2 border-border pl-4 text-muted-foreground italic"
      {...props}
    />
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr className="border-border" {...props} />
  ),
  pre: ({ children, ...props }: ComponentPropsWithoutRef<"pre">) => {
    // Fenced ```mermaid blocks become <pre><code class="language-mermaid">.
    // Render those as diagrams instead of a code block.
    if (isValidElement(children)) {
      const code = children as ReactElement<{ className?: string; children?: string }>;
      if (
        code.props.className?.includes("language-mermaid") &&
        typeof code.props.children === "string"
      ) {
        return <Mermaid chart={code.props.children.replace(/\n$/, "")} />;
      }
    }
    return (
      <pre
        className="overflow-x-auto rounded-md border border-border bg-muted p-4 text-sm [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-foreground"
        {...props}
      >
        {children}
      </pre>
    );
  },
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground"
      {...props}
    />
  ),
  // Authors should write ![alt](src); an empty alt marks the image decorative
  // rather than leaving screen readers to announce the file name.
  img: ({ alt = "", ...props }: ComponentPropsWithoutRef<"img">) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      className="rounded-md border border-border"
      loading="lazy"
      {...props}
    />
  ),
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="my-4 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th
      className="border border-border px-3 py-2 text-left font-semibold text-foreground"
      {...props}
    />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td
      className="border border-border px-3 py-2 align-top text-muted-foreground"
      {...props}
    />
  ),
  a: ({ href = "", ...props }: ComponentPropsWithoutRef<"a">) => {
    const className =
      "text-foreground underline underline-offset-4 hover:text-muted-foreground";
    if (href.startsWith("/")) {
      return <Link href={href} className={className} {...props} />;
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...props}
      />
    );
  },
};

export function MdxContent({ source }: { source: string }) {
  return (
    <div className="space-y-4">
      <MDXRemote
        source={source}
        components={components}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
      />
    </div>
  );
}
