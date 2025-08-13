"use client";

import { useState } from "react";
import { researchIndustryTrends } from "@/ai/flows/research-industry-trends";
import type { ResearchIndustryTrendsOutput } from "@/ai/flows/research-industry-trends";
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
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Search, Sparkles, TrendingUp } from "lucide-react";
import { Label } from "../ui/label";
import { ScrollArea } from "../ui/scroll-area";

export function TrendResearcher() {
  const [industry, setIndustry] = useState("Artificial Intelligence");
  const [keywords, setKeywords] = useState("LLMs, generative AI, agents");
  const [trends, setTrends] = useState<ResearchIndustryTrendsOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleResearch = async () => {
    if (!industry.trim() || !keywords.trim()) {
      toast({
        title: "Missing information",
        description: "Please provide both an industry and keywords.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setTrends(null);
    try {
      const result = await researchIndustryTrends({ industry, keywords });
      setTrends(result);
    } catch (error) {
      toast({
        title: "Research failed",
        description: "Could not fetch industry trends. Please try again.",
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
          <TrendingUp className="mr-2 h-4 w-4" /> Research Trends
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Industry Trend Research</DialogTitle>
          <DialogDescription>
            Enter an industry and keywords to discover the latest trends.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="industry">Industry</Label>
              <Input
                id="industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g., Artificial Intelligence"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="keywords">Keywords</Label>
              <Input
                id="keywords"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g., LLMs, generative AI"
              />
            </div>
          </div>
          {isLoading && (
            <div className="flex items-center justify-center h-64 rounded-md border border-dashed">
              <div className="text-center">
                <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                <p className="mt-2 text-muted-foreground">
                  Researching trends...
                </p>
              </div>
            </div>
          )}
          {trends && (
            <div className="space-y-2 pt-4">
              <h3 className="font-semibold">Latest Trends:</h3>
              <ScrollArea className="h-64 rounded-md border bg-secondary p-4">
                <p className="text-sm whitespace-pre-wrap">{trends.trends}</p>
              </ScrollArea>
            </div>
          )}
          {!isLoading && !trends && (
            <div className="flex items-center justify-center h-64 rounded-md border border-dashed">
              <p className="text-muted-foreground text-center">
                Trend analysis will appear here. <br /> Click Research to start.
              </p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button
            onClick={handleResearch}
            disabled={isLoading}
            className="bg-accent hover:bg-accent/90"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Search className="mr-2 h-4 w-4" />
            )}
            Research
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
