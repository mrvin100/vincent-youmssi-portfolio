import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/components/theme-provider";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { personal, socialUrls, SITE_URL } from "@/data/personal";
import { getDictionary } from "@/data/ui";
import { ROUTES } from "@/data/routes";
import { LANGS, DEFAULT_LANG, isLang, localizedPath, t, type Lang } from "@/lib/i18n";
import { languageAlternates } from "@/lib/seo";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang: Lang = isLang(raw) ? raw : DEFAULT_LANG;
  const title = `${personal.name} — ${t(personal.title, lang)}`;
  const description = t(personal.bio, lang);

  return {
    metadataBase: new URL(SITE_URL),
    applicationName: personal.name,
    title: { default: title, template: `%s | ${personal.name}` },
    description,
    keywords: [
      "Vincent Youmssi",
      "Software Engineer",
      "Ingénieur Logiciel",
      "Full-Stack Developer",
      "Next.js",
      "React",
      "TypeScript",
      "Spring Boot",
      "Java",
      "Identity Provider",
      "OAuth2",
      "OpenID Connect",
      "JWT",
      "DevOps",
      "Docker",
      "PostgreSQL",
      "Redis",
      "AWS AI",
      "Agentic AI",
      "RTGS",
      "Core Banking",
      "Middleware",
      "Yaoundé",
      "Cameroon",
      "Conakry",
      "Guinea",
    ],
    authors: [{ name: personal.name }],
    creator: personal.name,
    publisher: personal.name,
    icons: {
      icon: "/stickers_your_code.ico",
      shortcut: "/stickers_your_code.ico",
      apple: "/stickers_your_code.webp",
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${localizedPath(ROUTES.HOME, lang)}`,
      siteName: personal.name,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? "en_US" : "fr_FR",
      type: "website",
      images: [
        { url: "/stickers_your_code.webp", width: 1200, height: 630, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/stickers_your_code.webp"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: languageAlternates(ROUTES.HOME),
    verification: {
      google: "LBZPSvVcWOuzadl2yzjdnfKY0u7GlVgML03aCZfwL24",
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  const lang: Lang = raw;
  const dict = getDictionary(lang);

  return (
    <html lang={lang} suppressHydrationWarning>
      {/*
        The centred column is a wrapper, not <body>. While a Radix overlay is
        open, react-remove-scroll-bar writes `margin-left: 0`, `margin-right`
        and both paddings onto body to compensate for the hidden scrollbar,
        which would fight mx-auto and px-6 and visibly reflow the page. Body
        is also where portals mount, so keeping it full width leaves menus
        free of the column's max-width.
      */}
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider>
          <div className="mx-auto max-w-2xl px-6">
            <Nav lang={lang} />
            <main className="min-h-[calc(100vh-12rem)] py-8">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Person",
                name: personal.name,
                jobTitle: t(personal.title, lang),
                description: t(personal.bio, lang),
                url: `${SITE_URL}${localizedPath(ROUTES.HOME, lang)}`,
                image: `${SITE_URL}/stickers_your_code.webp`,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Yaoundé",
                  addressCountry: "CM",
                },
                sameAs: [socialUrls.github, socialUrls.linkedin, socialUrls.youtube],
                knowsAbout: [
                  "Next.js", "React", "TypeScript", "TailwindCSS",
                  "Spring Boot", "Java", "PostgreSQL", "Redis", "Docker",
                  "OAuth2", "OpenID Connect", "JWT", "Identity Provider",
                  "DevOps", "CI/CD", "AWS", "AI & ML", "REST APIs",
                  "Middleware Architecture", "Core Banking Systems", "RTGS",
                ],
                worksFor: [
                  { "@type": "Organization", name: "Afriland First Bank" },
                  { "@type": "Organization", name: "48Org" },
                ],
                hasOccupation: {
                  "@type": "Occupation",
                  name: t(personal.title, lang),
                  skills: "Next.js, Spring Boot, OAuth2, DevOps, Core Banking",
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: personal.name,
                url: `${SITE_URL}${localizedPath(ROUTES.HOME, lang)}`,
                inLanguage: lang,
              },
              {
                "@context": "https://schema.org",
                "@type": "SiteNavigationElement",
                name: "Main Navigation",
                hasPart: (
                  [
                    [ROUTES.ABOUT, dict.nav.about],
                    [ROUTES.EXPERIENCE, dict.nav.experience],
                    [ROUTES.PROJECTS, dict.nav.projects],
                    [ROUTES.ARTICLES, dict.nav.articles],
                    [ROUTES.EDUCATION, dict.nav.education],
                    [ROUTES.CERTIFICATIONS, dict.nav.certifications],
                    [ROUTES.CONTACT, dict.nav.contact],
                  ] as const
                ).map(([href, name]) => ({
                  "@type": "SiteNavigationElement",
                  name,
                  url: `${SITE_URL}${localizedPath(href, lang)}`,
                })),
              },
            ]),
          }}
        />
      </body>
    </html>
  );
}
