"use client";

import { Progress } from "@/components/ui/progress";
import { t } from "@/lib/i18n";
import type { LanguageCode } from "@/lib/types";

interface ProgressBarProps {
  current: number;
  total: number;
  lang: LanguageCode;
}

export function ProgressBar({ current, total, lang }: ProgressBarProps) {
  const pct = total > 0 ? ((current + 1) / total) * 100 : 0;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {t(lang, "question")} {current + 1} {t(lang, "of")} {total}
        </span>
        <span>{Math.round(pct)}%</span>
      </div>
      <Progress value={pct} className="h-2" />
    </div>
  );
}
