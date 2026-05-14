"use client";

import { Badge } from "@/components/ui/badge";
import {
  QuestionType,
  type AnswerValue,
  type LanguageCode,
  type SurveyQuestion,
} from "@/lib/types";
import { t } from "@/lib/i18n";
import { CheckboxQuestion } from "./checkbox-question";
import { InfoQuestion } from "./info-question";
import { RadioQuestion } from "./radio-question";
import { TextQuestion } from "./text-question";

interface QuestionRendererProps {
  question: SurveyQuestion;
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
  lang: LanguageCode;
}

function helperLabel(type: QuestionType, lang: LanguageCode): string | null {
  if (type === QuestionType.Single) return t(lang, "pickOne");
  if (type === QuestionType.Multiple) return t(lang, "pickOneOrMore");
  if (type === QuestionType.Text) return t(lang, "optional");
  return null;
}

export function QuestionRenderer({
  question,
  value,
  onChange,
  lang,
}: QuestionRendererProps) {
  const helper = helperLabel(question.type, lang);

  if (question.type === QuestionType.Info) {
    return <InfoQuestion text={question.text} />;
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          {question.text}
        </h2>
        {helper && (
          <Badge variant="secondary" className="mt-2 font-normal">
            {helper}
          </Badge>
        )}
      </div>

      {question.type === QuestionType.Single && (
        <RadioQuestion
          question={question}
          value={typeof value === "number" ? value : undefined}
          onChange={(v) => onChange(v)}
        />
      )}

      {question.type === QuestionType.Multiple && (
        <CheckboxQuestion
          question={question}
          value={Array.isArray(value) ? value : []}
          onChange={(v) => onChange(v)}
        />
      )}

      {question.type === QuestionType.Text && (
        <TextQuestion
          id={`q${question.id}`}
          lang={lang}
          value={typeof value === "string" ? value : ""}
          onChange={(v) => onChange(v)}
        />
      )}
    </div>
  );
}
