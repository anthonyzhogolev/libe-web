import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import type { EntryDto } from "@/lib/api/types";

import { moodEmoji } from "./mood";

type Props = {
  entries: EntryDto[];
  locale: string;
};

function groupByMonth(
  entries: EntryDto[],
  locale: string,
): [string, EntryDto[]][] {
  const formatter = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  });
  const groups = new Map<string, EntryDto[]>();
  for (const entry of entries) {
    const key = formatter.format(new Date(entry.createdAt));
    const group = groups.get(key);
    if (group) {
      group.push(entry);
    } else {
      groups.set(key, [entry]);
    }
  }
  return [...groups.entries()];
}

export function EntryList({ entries, locale }: Props) {
  const t = useTranslations("diary");

  if (entries.length === 0) {
    return (
      <p className="p-4 text-sm text-muted-foreground">{t("emptyList")}</p>
    );
  }

  const dayFormatter = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
  });

  return (
    <div className="flex flex-col gap-4 p-4">
      {groupByMonth(entries, locale).map(([month, monthEntries]) => (
        <section key={month} className="flex flex-col gap-1">
          <h2 className="px-2 text-xs font-medium uppercase text-muted-foreground">
            {month}
          </h2>
          {monthEntries.map((entry) => (
            <Link
              key={entry.id}
              href={`/diary/${entry.id}`}
              className="flex flex-col gap-1 rounded-md px-2 py-2 transition-colors hover:bg-accent"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-sm font-medium">
                  {entry.title ?? t("untitled")}
                </span>
                <span aria-hidden>{moodEmoji(entry.moodScore)}</span>
              </div>
              <p className="line-clamp-2 text-sm text-muted-foreground">
                {entry.content}
              </p>
              <div className="flex items-center gap-2">
                <time
                  dateTime={entry.createdAt}
                  className="text-xs text-muted-foreground"
                >
                  {dayFormatter.format(new Date(entry.createdAt))}
                </time>
                {entry.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
}
