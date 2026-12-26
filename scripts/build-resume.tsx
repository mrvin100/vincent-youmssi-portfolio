/**
 * Writes the resume PDF to public/ from the same data the site renders, for
 * when a file is needed on disk to attach to an application.
 *
 * The site itself does not use these files: /resume.pdf renders on request
 * from the same component, so there is nothing to keep in sync. The output is
 * gitignored because the PDF carries a random document ID and so is not
 * reproducible byte for byte.
 *
 *   npm run resume            # default English resume
 *   npm run resume -- --all   # every language / variant combination
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import React from "react";
import { renderToBuffer } from "@react-pdf/renderer";

import {
  ResumeDocument,
  resumeFileName,
  type ResumeOptions,
} from "../src/lib/resume-document";
import { LANGS } from "../src/lib/i18n";
import type { ResumeVariant } from "../src/data/resume";

const OUT_DIR = path.join(process.cwd(), "public");

const VARIANTS: ResumeVariant[] = ["full", "backend", "frontend"];

function targets(): ResumeOptions[] {
  if (!process.argv.includes("--all")) return [{ lang: "en", variant: "full" }];
  return LANGS.flatMap((lang) =>
    VARIANTS.map((variant) => ({ lang, variant }) satisfies ResumeOptions),
  );
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  for (const options of targets()) {
    const buffer = await renderToBuffer(<ResumeDocument {...options} />);
    const fileName = resumeFileName(options);
    await writeFile(path.join(OUT_DIR, fileName), buffer);
    console.log(`  ${fileName}  ${(buffer.length / 1024).toFixed(1)} KB`);
  }
}

main().catch((error) => {
  console.error("resume build failed:", error);
  process.exit(1);
});
