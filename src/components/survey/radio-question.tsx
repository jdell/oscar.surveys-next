"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import type { SurveyQuestion } from "@/lib/types";

interface RadioQuestionProps {
  question: SurveyQuestion;
  value: number | undefined;
  onChange: (value: number | undefined) => void;
}

export function RadioQuestion({ question, value, onChange }: RadioQuestionProps) {
  return (
    <RadioGroup
      value={value != null ? String(value) : ""}
      onValueChange={(v) => {
        if (v) onChange(Number(v));
      }}
      className="flex flex-col gap-2"
    >
      {question.answers.map((ans) => {
        const id = `q${question.id}-a${ans.id}`;
        return (
          <Label
            key={ans.id}
            htmlFor={id}
            className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted/50 has-data-[state=checked]:border-sky-500 has-data-[state=checked]:bg-sky-50"
          >
            <RadioGroupItem id={id} value={String(ans.id)} />
            <span className="flex-1 text-base">{ans.text}</span>
          </Label>
        );
      })}
    </RadioGroup>
  );
}
