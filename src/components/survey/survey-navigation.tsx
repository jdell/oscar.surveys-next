"use client";

import { ArrowLeft, ArrowRight, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/i18n";
import type { LanguageCode } from "@/lib/types";

interface SurveyNavigationProps {
  lang: LanguageCode;
  canPrev: boolean;
  isLast: boolean;
  submitting: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export function SurveyNavigation({
  lang,
  canPrev,
  isLast,
  submitting,
  onPrev,
  onNext,
  onSubmit,
}: SurveyNavigationProps) {
  return (
    <div className="flex items-center justify-between gap-3 pt-2">
      <Button
        type="button"
        variant="outline"
        size="lg"
        onClick={onPrev}
        disabled={!canPrev || submitting}
        className="min-w-32"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        {t(lang, "previous")}
      </Button>
      {isLast ? (
        <Button
          type="button"
          size="lg"
          onClick={onSubmit}
          disabled={submitting}
          className="min-w-32 bg-sky-600 hover:bg-sky-700"
        >
          <Send className="mr-2 h-4 w-4" />
          {submitting ? t(lang, "submitting") : t(lang, "submit")}
        </Button>
      ) : (
        <Button
          type="button"
          size="lg"
          onClick={onNext}
          disabled={submitting}
          className="min-w-32 bg-sky-600 hover:bg-sky-700"
        >
          {t(lang, "next")}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      )}
    </div>
  );
}
