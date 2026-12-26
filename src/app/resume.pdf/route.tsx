import { renderToBuffer } from "@react-pdf/renderer";

import { ResumeDocument, resumeFileName } from "@/lib/resume-document";
import { variantFocus, type ResumeVariant } from "@/data/resume";
import { isLang, DEFAULT_LANG } from "@/lib/i18n";

export const runtime = "nodejs";

function isVariant(value: string | null): value is ResumeVariant {
  return !!value && value in variantFocus;
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;

  const langParam = params.get("lang");
  const lang = isLang(langParam) ? langParam : DEFAULT_LANG;
  const variantParam = params.get("variant");
  const variant = isVariant(variantParam) ? variantParam : "full";

  const options = { lang, variant } as const;
  const buffer = await renderToBuffer(<ResumeDocument {...options} />);
  const disposition = params.has("download") ? "attachment" : "inline";

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${disposition}; filename="${resumeFileName(options)}"`,
      // Cheap to re-render, so let the CDN hold it briefly and
      // pick up new data on the next deploy without a stale window.
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
