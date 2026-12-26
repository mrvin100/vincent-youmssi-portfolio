import type { SkillGroup as SkillGroupType } from "@/data/skills";
import { t, type Lang } from "@/lib/i18n";

export function SkillGroup({
  group,
  lang,
}: {
  group: SkillGroupType;
  lang: Lang;
}) {
  return (
    <div>
      <h3 className="mb-2 font-semibold text-foreground">
        {t(group.category, lang)}
      </h3>
      <ul className="list-inside list-disc space-y-1 text-muted-foreground">
        {group.items.map((item) => {
          const label = t(item, lang);
          return <li key={label}>{label}</li>;
        })}
      </ul>
    </div>
  );
}
