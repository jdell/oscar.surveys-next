import { ClipboardList } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="flex flex-1 items-center justify-center py-12">
      <Card className="w-full">
        <CardHeader className="items-center text-center">
          <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-sky-600">
            <ClipboardList className="h-7 w-7" />
          </div>
          <CardTitle className="text-2xl">Enter your survey link</CardTitle>
          <CardDescription>
            Please use the survey link that was shared with you to begin.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-center text-sm text-muted-foreground">
          <p>
            Survey links look like
            <code className="ml-1 rounded bg-muted px-1.5 py-0.5 font-mono text-foreground">
              /s/your-token
            </code>
          </p>
          <p>
            If you don&apos;t have a link, contact the staff member who invited
            you.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
