"use client";

import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LANGUAGES } from "@/lib/i18n";
import type { LanguageCode } from "@/lib/types";

interface LanguageSwitcherProps {
  value: LanguageCode;
  onChange: (lang: LanguageCode) => void;
}

export function LanguageSwitcher({ value, onChange }: LanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center gap-1 rounded-md border bg-card p-1"
    >
      <Languages className="ml-1 h-4 w-4 text-muted-foreground" aria-hidden />
      {LANGUAGES.map((l) => (
        <Button
          key={l.code}
          type="button"
          size="sm"
          variant={value === l.code ? "default" : "ghost"}
          onClick={() => onChange(l.code)}
          className={
            value === l.code ? "h-7 bg-sky-600 hover:bg-sky-700" : "h-7"
          }
        >
          {l.code.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}
