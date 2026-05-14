import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function NotFound() {
  return (
    <Card className="border-t-4 border-t-rose-500">
      <CardHeader className="items-center text-center">
        <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-600">
          <SearchX className="h-7 w-7" />
        </div>
        <CardTitle className="text-2xl">Survey not found</CardTitle>
        <CardDescription>
          The survey link is invalid or the survey is no longer available.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Button asChild variant="outline">
          <Link href="/">Back to start</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
