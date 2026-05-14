"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { RotateCcw } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LanguageSwitcher } from "./language-switcher";
import { ProgressBar } from "./progress-bar";
import { QuestionRenderer } from "./question-renderer";
import { SurveyNavigation } from "./survey-navigation";
import { t, normalizeLanguage } from "@/lib/i18n";
import {
  QuestionType,
  type AnswerMap,
  type AnswerValue,
  type LanguageCode,
  type Survey,
  type SurveySubmission,
} from "@/lib/types";

interface SurveyRunnerProps {
  token: string;
  survey: Survey;
}

interface StoredProgress {
  answers: AnswerMap;
  index: number;
  lang: LanguageCode;
  updatedAt: number;
}

const STORAGE_PREFIX = "oscar.survey:";

function storageKey(token: string): string {
  return `${STORAGE_PREFIX}${token}`;
}

function loadProgress(token: string): StoredProgress | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(storageKey(token));
    if (!raw) return null;
    return JSON.parse(raw) as StoredProgress;
  } catch {
    return null;
  }
}

function saveProgress(token: string, progress: StoredProgress): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey(token), JSON.stringify(progress));
  } catch {
    // quota or disabled — ignore
  }
}

function clearProgress(token: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(storageKey(token));
  } catch {
    // ignore
  }
}

export function SurveyRunner({ token, survey }: SurveyRunnerProps) {
  const router = useRouter();
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [index, setIndex] = useState(0);
  const [lang, setLang] = useState<LanguageCode>(
    normalizeLanguage(survey.languageIso),
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resumed, setResumed] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = loadProgress(token);
    if (stored) {
      setAnswers(stored.answers ?? {});
      setIndex(Math.min(stored.index ?? 0, survey.questions.length - 1));
      if (stored.lang) setLang(stored.lang);
      setResumed(true);
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveProgress(token, {
      answers,
      index,
      lang,
      updatedAt: Date.now(),
    });
  }, [token, answers, index, lang, hydrated]);

  const total = survey.questions.length;
  const currentQuestion = survey.questions[index];

  const isAnswered = useMemo(() => {
    if (!currentQuestion) return true;
    if (currentQuestion.type === QuestionType.Info) return true;
    const v = answers[currentQuestion.id];
    if (currentQuestion.type === QuestionType.Single) {
      return typeof v === "number";
    }
    if (currentQuestion.type === QuestionType.Multiple) {
      return Array.isArray(v) && v.length > 0;
    }
    if (currentQuestion.type === QuestionType.Text) {
      // text questions optional
      return true;
    }
    return true;
  }, [currentQuestion, answers]);

  const setAnswer = (id: number, value: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const goPrev = () => {
    setError(null);
    setIndex((i) => Math.max(0, i - 1));
  };

  const goNext = () => {
    setError(null);
    if (!isAnswered) {
      toast.error(
        currentQuestion?.type === QuestionType.Multiple
          ? t(lang, "pickOneOrMore")
          : t(lang, "pickOne"),
      );
      return;
    }
    setIndex((i) => Math.min(survey.questions.length - 1, i + 1));
  };

  const restart = () => {
    clearProgress(token);
    setAnswers({});
    setIndex(0);
    setResumed(false);
    setLang(normalizeLanguage(survey.languageIso));
  };

  const submit = async () => {
    if (!isAnswered) {
      toast.error(t(lang, "pickOne"));
      return;
    }

    setSubmitting(true);
    setError(null);

    const selectedAnswerIds: number[] = [];
    const textResponses: { questionId: number; text: string }[] = [];

    for (const q of survey.questions) {
      const v = answers[q.id];
      if (q.type === QuestionType.Single && typeof v === "number") {
        selectedAnswerIds.push(v);
      } else if (q.type === QuestionType.Multiple && Array.isArray(v)) {
        for (const id of v) selectedAnswerIds.push(id);
      } else if (q.type === QuestionType.Text && typeof v === "string") {
        const trimmed = v.trim();
        if (trimmed) {
          textResponses.push({ questionId: q.id, text: trimmed });
        }
      }
    }

    const submission: SurveySubmission = {
      token,
      selectedAnswerIds,
      textResponses,
    };

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(body.message ?? t(lang, "submissionFailed"));
        return;
      }
      clearProgress(token);
      router.push(`/s/${token}/complete?lang=${lang}`);
    } catch {
      setError(t(lang, "submissionFailed"));
    } finally {
      setSubmitting(false);
    }
  };

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold text-sky-700 sm:text-3xl">
            {survey.name}
          </h1>
          {survey.description && (
            <p className="mt-1 text-sm text-muted-foreground">
              {survey.description}
            </p>
          )}
        </div>
        <LanguageSwitcher value={lang} onChange={setLang} />
      </div>

      {resumed && (
        <Alert>
          <AlertDescription className="flex items-center justify-between gap-3">
            <span>{t(lang, "resumePrompt")}</span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={restart}
              className="shrink-0"
            >
              <RotateCcw className="mr-2 h-3.5 w-3.5" />
              {t(lang, "startOver")}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <ProgressBar current={index} total={total} lang={lang} />

      <Card className="border-t-4 border-t-sky-500">
        <CardHeader className="border-b">
          <CardTitle className="text-base text-muted-foreground">
            {survey.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <QuestionRenderer
            question={currentQuestion}
            value={answers[currentQuestion.id]}
            onChange={(v) => setAnswer(currentQuestion.id, v)}
            lang={lang}
          />

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <SurveyNavigation
            lang={lang}
            canPrev={index > 0}
            isLast={index === total - 1}
            submitting={submitting}
            onPrev={goPrev}
            onNext={goNext}
            onSubmit={submit}
          />
        </CardContent>
      </Card>
    </div>
  );
}
