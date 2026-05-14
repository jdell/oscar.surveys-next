import { CheckCircle2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { t, normalizeLanguage } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function SurveyCompletePage({
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang: langParam } = await searchParams;
  const lang = normalizeLanguage(langParam);

  return (
    <Card className="border-t-4 border-t-emerald-500">
      <CardHeader className="items-center pb-2 text-center">
        <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <CardTitle className="text-3xl">{t(lang, "thankYou")}</CardTitle>
        <CardDescription className="text-base">
          {t(lang, "responseSubmitted")}
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center text-sm text-muted-foreground">
        {t(lang, "closeTab")}
      </CardContent>
    </Card>
  );
}
