"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { SurveyQuestion } from "@/lib/types";

interface CheckboxQuestionProps {
  question: SurveyQuestion;
  value: number[];
  onChange: (value: number[]) => void;
}

export function CheckboxQuestion({
  question,
  value,
  onChange,
}: CheckboxQuestionProps) {
  const toggle = (answerId: number, checked: boolean) => {
    if (checked) {
      onChange([...value.filter((v) => v !== answerId), answerId]);
    } else {
      onChange(value.filter((v) => v !== answerId));
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {question.answers.map((ans) => {
        const id = `q${question.id}-a${ans.id}`;
        const checked = value.includes(ans.id);
        return (
          <Label
            key={ans.id}
            htmlFor={id}
            className={`flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-4 transition-colors hover:bg-muted/50 ${
              checked ? "border-sky-500 bg-sky-50" : "border-border"
            }`}
          >
            <Checkbox
              id={id}
              checked={checked}
              onCheckedChange={(c) => toggle(ans.id, Boolean(c))}
            />
            <span className="flex-1 text-base">{ans.text}</span>
          </Label>
        );
      })}
    </div>
  );
}
