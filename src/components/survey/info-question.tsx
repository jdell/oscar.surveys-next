import { Info } from "lucide-react";

export function InfoQuestion({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-sky-100 bg-sky-50 p-4 text-sm text-sky-900">
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div className="flex-1 whitespace-pre-wrap">{text}</div>
    </div>
  );
}
