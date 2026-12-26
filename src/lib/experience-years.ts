/**
 * Years of professional experience, counted from the start date and stepping up
 * on every anniversary. Kept in one place so the portfolio and the generated
 * resume can never drift apart.
 */
export const CAREER_START = { year: 2022, month: 10 } as const; // October 2022

export function getYearsOfExperience(now: Date = new Date()): number {
  const years = now.getFullYear() - CAREER_START.year;
  const beforeAnniversary = now.getMonth() + 1 < CAREER_START.month;
  return Math.max(0, beforeAnniversary ? years - 1 : years);
}

/** Display form used across the site, e.g. "4+". */
export function getYearsOfExperienceLabel(now: Date = new Date()): string {
  return `${getYearsOfExperience(now)}+`;
}
