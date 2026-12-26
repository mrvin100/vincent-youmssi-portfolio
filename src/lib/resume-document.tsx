import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  Link,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";

import { personal, socialUrls } from "@/data/personal";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { resumeConfig, variantFocus, type ResumeVariant } from "@/data/resume";
import { t, type Lang, DEFAULT_LANG } from "@/lib/i18n";
import { getYearsOfExperience } from "@/lib/experience-years";

// react-pdf hyphenates by default, which at this size produced breaks like
// "Imag-ination" and "Collabora-tion". Returning the word whole disables it.
Font.registerHyphenationCallback((word) => [word]);

const COLORS = {
  text: "#1a1a1a",
  muted: "#555555",
  faint: "#8a8a8a",
  rule: "#d4d4d4",
};

/**
 * Every measurement that decides how much fits on a page, in one place.
 * Tuned so the resume lands on a single sheet: recruiters skim, and a second
 * page that holds only the tail of the skills block reads as overflow.
 * Body text stays at 8pt, which is the floor for comfortable print.
 */
const METRICS = {
  pagePaddingY: 26,
  pagePaddingX: 34,
  body: 8,
  lineHeight: 1.28,
  name: 15,
  small: 7.6,
  tech: 7.2,
  sectionGap: 9,
  sectionTitle: 8.6,
  sectionTitleGap: 4.5,
  entryGap: 5,
  entryTitle: 8.8,
  bulletGap: 1.6,
};

const styles = StyleSheet.create({
  page: {
    paddingTop: METRICS.pagePaddingY,
    paddingBottom: METRICS.pagePaddingY,
    paddingHorizontal: METRICS.pagePaddingX,
    fontFamily: "Helvetica",
    fontSize: METRICS.body,
    color: COLORS.text,
    lineHeight: METRICS.lineHeight,
  },

  name: {
    fontFamily: "Helvetica-Bold",
    fontSize: METRICS.name,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  contactRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 3,
    fontSize: METRICS.small,
    color: COLORS.muted,
  },
  contactSep: { color: COLORS.faint, marginHorizontal: 4 },
  link: { color: COLORS.muted, textDecoration: "none" },

  section: { marginTop: METRICS.sectionGap },
  sectionTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: METRICS.sectionTitle,
    letterSpacing: 1.1,
    textTransform: "uppercase",
    paddingBottom: 2,
    borderBottomWidth: 0.8,
    borderBottomColor: COLORS.rule,
    marginBottom: METRICS.sectionTitleGap,
  },

  entry: { marginBottom: METRICS.entryGap },
  entryHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  entryTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: METRICS.entryTitle,
    flexShrink: 1,
  },
  entryPeriod: {
    fontSize: METRICS.small,
    color: COLORS.muted,
    flexShrink: 0,
    paddingLeft: 8,
  },
  entryMeta: { fontSize: METRICS.small, color: COLORS.muted, marginTop: 0.5 },

  bulletRow: { flexDirection: "row", marginTop: METRICS.bulletGap },
  bulletMark: { width: 7, color: COLORS.muted },
  bulletText: { flex: 1, textAlign: "justify" },

  tech: { fontSize: METRICS.tech, color: COLORS.faint, marginTop: METRICS.bulletGap },

  twoCol: { flexDirection: "row", gap: 24 },
  col: { flex: 1 },
  summaryText: { textAlign: "justify" },
});

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.bulletRow}>
      <Text style={styles.bulletMark}>-</Text>
      <Text style={styles.bulletText}>{children}</Text>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

/** Keep the tech list short, and favour the keywords a variant targets. */
function pickTech(tech: string[], variant: ResumeVariant, max: number): string[] {
  const focus = variantFocus[variant];
  if (!focus) return tech.slice(0, max);
  const focused = tech.filter((item) => focus.includes(item));
  const rest = tech.filter((item) => !focus.includes(item));
  return [...focused, ...rest].slice(0, max);
}

export interface ResumeOptions {
  lang?: Lang;
  variant?: ResumeVariant;
}

export function ResumeDocument({
  lang = DEFAULT_LANG,
  variant = "full",
}: ResumeOptions) {
  const s = resumeConfig.sections;
  const years = getYearsOfExperience();

  const contact = [
    personal.location,
    personal.phone,
    personal.email,
  ];

  const links: { label: string; url: string }[] = [
    { label: "LinkedIn", url: socialUrls.linkedin },
    { label: "GitHub", url: socialUrls.github },
    { label: t(resumeConfig.labels.portfolio, lang), url: socialUrls.portfolio },
  ];

  const shownExperience = experience
    .filter((item) => item.onResume !== false)
    .slice(0, resumeConfig.maxExperience);

  const shownProjects = projects
    .filter((item) => item.onResume !== false)
    .slice(0, resumeConfig.maxProjects);

  return (
    <Document
      title={`${personal.legalName} - ${t(personal.title, lang)}`}
      author={personal.legalName}
      subject={t(personal.title, lang)}
      language={lang}
    >
      <Page size="A4" style={styles.page}>
        <View>
          <Text style={styles.name}>{personal.legalName}</Text>
          <View style={styles.contactRow}>
            {contact.map((value, i) => (
              <React.Fragment key={value}>
                {i > 0 && <Text style={styles.contactSep}>|</Text>}
                <Text>{value}</Text>
              </React.Fragment>
            ))}
            {links.map((item) => (
              <React.Fragment key={item.label}>
                <Text style={styles.contactSep}>|</Text>
                <Link src={item.url} style={styles.link}>
                  {item.label}
                </Link>
              </React.Fragment>
            ))}
          </View>
        </View>

        <Section title={t(s.summary, lang)}>
          <Text style={styles.summaryText}>{t(resumeConfig.summary, lang)}</Text>
        </Section>

        <Section title={t(s.experience, lang)}>
          {shownExperience.map((item) => {
            const tech = pickTech(item.tech, variant, resumeConfig.maxTechPerEntry);
            return (
              <View key={item.company + t(item.period, lang)} style={styles.entry} wrap={false}>
                <View style={styles.entryHead}>
                  <Text style={styles.entryTitle}>{item.company}</Text>
                  <Text style={styles.entryPeriod}>{t(item.period, lang)}</Text>
                </View>
                <Text style={styles.entryMeta}>
                  {t(item.role, lang)} | {t(item.type, lang)} | {item.location}
                </Text>
                {item.description.map((point, i) => (
                  <Bullet key={i}>{t(point, lang)}</Bullet>
                ))}
                {tech.length > 0 && <Text style={styles.tech}>{tech.join(" · ")}</Text>}
              </View>
            );
          })}
        </Section>

        <Section title={t(s.education, lang)}>
          {education.map((item) => (
            <View key={item.institution} style={styles.entry} wrap={false}>
              <View style={styles.entryHead}>
                <Text style={styles.entryTitle}>{item.institution}</Text>
                <Text style={styles.entryPeriod}>{t(item.period, lang)}</Text>
              </View>
              <Text style={styles.entryMeta}>
                {t(item.degree, lang)} | {item.location}
              </Text>
            </View>
          ))}
        </Section>

        <Section title={t(s.projects, lang)}>
          {shownProjects.map((item) => (
            <View key={item.name} style={styles.entry} wrap={false}>
              <View style={styles.entryHead}>
                <Text style={styles.entryTitle}>{item.name}</Text>
                <Text style={styles.entryPeriod}>{t(item.period, lang)}</Text>
              </View>
              <Text style={styles.entryMeta}>
                {t(item.role, lang)}
                {item.url ? " | " : ""}
                {item.url && (
                  <Link src={item.url} style={styles.link}>
                    {item.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </Link>
                )}
              </Text>
              {/* One line per project: the experience section carries the detail. */}
              {item.description.slice(0, 1).map((point, i) => (
                <Bullet key={i}>{t(point, lang)}</Bullet>
              ))}
              {item.subProjects && item.subProjects.length > 0 && (
                <Text style={styles.tech}>
                  {item.subProjects.map((sub) => sub.name).join(" · ")}
                </Text>
              )}
            </View>
          ))}
        </Section>

        <Section title={t(s.skills, lang)}>
          <View style={styles.twoCol}>
            <View style={styles.col}>
              {skills.map((group) => (
                <Text key={t(group.category, lang)} style={styles.entryMeta}>
                  <Text style={styles.entryTitle}>{t(group.category, lang)}: </Text>
                  {group.items.map((entry) => t(entry, lang)).join(", ")}
                </Text>
              ))}
            </View>
            <View style={styles.col}>
              <Text style={styles.entryMeta}>
                <Text style={styles.entryTitle}>{t(s.languages, lang)}: </Text>
                {personal.languages.map((entry) => t(entry, lang)).join(", ")}
              </Text>
              <Text style={styles.entryMeta}>
                <Text style={styles.entryTitle}>{t(s.hobbies, lang)}: </Text>
                {personal.hobbies.map((entry) => t(entry, lang)).join(", ")}
              </Text>
              <Text style={styles.entryMeta}>
                <Text style={styles.entryTitle}>{t(personal.title, lang)}: </Text>
                {years} {t(resumeConfig.labels.yearsOfExperience, lang)}
              </Text>
            </View>
          </View>
        </Section>
      </Page>
    </Document>
  );
}

/** File name served to the visitor, e.g. vincent-youmssi-resume-fr.pdf */
export function resumeFileName({ lang = DEFAULT_LANG, variant = "full" }: ResumeOptions) {
  const parts = ["vincent-youmssi-resume"];
  if (variant !== "full") parts.push(variant);
  if (lang !== DEFAULT_LANG) parts.push(lang);
  return `${parts.join("-")}.pdf`;
}
