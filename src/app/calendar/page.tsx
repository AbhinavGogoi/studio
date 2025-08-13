import { MainLayout } from "@/components/layout/main-layout";
import { ContentCalendar } from "@/components/content/content-calendar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function CalendarPage() {
  return (
    <MainLayout>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-3xl font-bold font-headline">
              Content Calendar
            </h1>
            <p className="text-muted-foreground">
              Plan and visualize your LinkedIn posting schedule.
            </p>
          </div>
          <Button className="bg-accent hover:bg-accent/90">
            <PlusCircle className="mr-2 h-4 w-4" />
            Schedule Post
          </Button>
        </div>
        <Card className="shadow-lg">
          <CardContent className="p-0">
            <ContentCalendar />
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
