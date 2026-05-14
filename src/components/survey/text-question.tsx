"use client";

import { Textarea } from "@/components/ui/textarea";
import type { LanguageCode } from "@/lib/types";
import { t } from "@/lib/i18n";

interface TextQuestionProps {
  value: string;
  onChange: (value: string) => void;
  lang: LanguageCode;
  id: string;
}

export function TextQuestion({ value, onChange, lang, id }: TextQuestionProps) {
  return (
    <Textarea
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={t(lang, "typeYourAnswerHere")}
      rows={5}
      className="resize-none rounded-lg p-4 text-base"
    />
  );
}
