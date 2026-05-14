import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, AlertCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getSurveyByToken } from "@/lib/api";
import { isValidToken } from "@/lib/token";
import { SurveyRunner } from "@/components/survey/survey-runner";

export const dynamic = "force-dynamic";

export default async function SurveyPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  if (!isValidToken(token)) {
    notFound();
  }

  const result = await getSurveyByToken(token);

  if (result.kind === "not-found") {
    notFound();
  }

  if (result.kind === "completed") {
    return (
      <Card className="border-t-4 border-t-emerald-500">
        <CardHeader className="items-center text-center">
          <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <CardTitle className="text-2xl">Survey already completed</CardTitle>
          <CardDescription>
            You have already submitted a response to this survey. Thank you!
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Button asChild variant="outline">
            <Link href="/">Close</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (result.kind === "error") {
    return (
      <Card className="border-t-4 border-t-rose-500">
        <CardHeader className="items-center text-center">
          <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-600">
            <AlertCircle className="h-7 w-7" />
          </div>
          <CardTitle className="text-2xl">Unable to load survey</CardTitle>
          <CardDescription>
            We couldn&apos;t load this survey right now. Please try again later.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return <SurveyRunner token={token} survey={result.survey} />;
}
