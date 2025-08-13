import { MainLayout } from "@/components/layout/main-layout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Linkedin } from "lucide-react";

export default function SettingsPage() {
  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold font-headline">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account and content generation preferences.
          </p>
        </div>
        <Separator />
        <Card>
          <CardHeader>
            <CardTitle>Brand Voice</CardTitle>
            <CardDescription>
              Define the tone for AI-generated content to match your personal
              brand. This will be used as a guide for all content creation.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="brand-voice">
                Your Brand Voice Description
              </Label>
              <Textarea
                id="brand-voice"
                placeholder="e.g., Professional and insightful, with a friendly and approachable tone. Use emojis sparingly."
                className="min-h-32"
                defaultValue="Professional and insightful, with an emphasis on clarity and actionable advice."
              />
            </div>
            <Button className="bg-accent hover:bg-accent/90">
              Save Changes
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>LinkedIn Integration</CardTitle>
            <CardDescription>
              Connect or disconnect your LinkedIn account.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Linkedin className="h-6 w-6 text-primary" />
              <div>
                <p className="font-semibold">Connected as Alex Johnson</p>
                <p className="text-sm text-muted-foreground">
                  Automation is active.
                </p>
              </div>
            </div>
            <Button variant="destructive">Disconnect</Button>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
