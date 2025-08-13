"use client";

import { useState } from "react";
import { analyzeLinkedInProfile } from "@/ai/flows/analyze-linkedin-profile";
import type { AnalyzeLinkedInProfileOutput } from "@/ai/flows/analyze-linkedin-profile";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles, ThumbsUp, UserCheck, Wrench } from "lucide-react";
import { Label } from "../ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import { Badge } from "../ui/badge";

export function ProfileAnalyzer() {
  const [profileText, setProfileText] = useState("");
  const [analysis, setAnalysis] =
    useState<AnalyzeLinkedInProfileOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!profileText.trim()) {
      toast({
        title: "Profile text is empty",
        description: "Please paste your LinkedIn profile text to analyze.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setAnalysis(null);
    try {
      const result = await analyzeLinkedInProfile({ profileText });
      setAnalysis(result);
    } catch (error) {
      toast({
        title: "Analysis failed",
        description: "Could not analyze the profile. Please try again.",
        variant: "destructive",
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full" variant="outline">
          <UserCheck className="mr-2 h-4 w-4" /> Analyze Profile
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>LinkedIn Profile Analysis</DialogTitle>
          <DialogDescription>
            Paste your profile content below to get AI-powered insights.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
          <div className="space-y-4">
            <Label htmlFor="profile-text">Your Profile Text</Label>
            <Textarea
              id="profile-text"
              placeholder="Paste your 'About' section, experience, etc. here..."
              className="h-[450px] resize-none"
              value={profileText}
              onChange={(e) => setProfileText(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Analysis Results</h3>
            {isLoading && (
              <div className="flex items-center justify-center h-[450px] rounded-md border border-dashed">
                <div className="text-center">
                  <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                  <p className="mt-2 text-muted-foreground">
                    Analyzing your profile...
                  </p>
                </div>
              </div>
            )}
            {analysis && (
              <ScrollArea className="h-[450px] rounded-md border p-4">
                <div className="space-y-4">
                  <Card>
                    <CardHeader className="p-4">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Sparkles className="text-primary" /> Summary
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 text-sm">
                      <p>{analysis.summary}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="p-4">
                      <CardTitle className="text-base flex items-center gap-2">
                        <ThumbsUp className="text-green-500" /> Strengths
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 flex flex-wrap gap-2">
                      {analysis.strengths.map((strength, index) => (
                        <Badge key={index} variant="secondary">
                          {strength}
                        </Badge>
                      ))}
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="p-4">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Wrench className="text-orange-500" /> Areas for
                        Improvement
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 space-y-2">
                      {analysis.areasForImprovement.map((area, index) => (
                        <p
                          key={index}
                          className="text-sm border-l-2 border-primary pl-2"
                        >
                          {area}
                        </p>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            )}
            {!isLoading && !analysis && (
              <div className="flex items-center justify-center h-[450px] rounded-md border border-dashed">
                <p className="text-muted-foreground">
                  Your analysis will appear here.
                </p>
              </div>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button
            onClick={handleAnalyze}
            disabled={isLoading}
            className="bg-accent hover:bg-accent/90"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Analyze
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
