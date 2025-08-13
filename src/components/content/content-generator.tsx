"use client";

import { useState } from "react";
import { generateLinkedInContent } from "@/ai/flows/generate-linkedin-content";
import type { GenerateLinkedInContentOutput } from "@/ai/flows/generate-linkedin-content";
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
import { BrainCircuit, Copy, Loader2, Sparkles } from "lucide-react";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { ScrollArea } from "../ui/scroll-area";
import { Textarea } from "../ui/textarea";

export function ContentGenerator() {
  const [topic, setTopic] = useState("The impact of AI on project management");
  const [contentType, setContentType] = useState("post");
  const [generatedContent, setGeneratedContent] =
    useState<GenerateLinkedInContentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast({
        title: "Topic is empty",
        description: "Please provide a topic for content generation.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setGeneratedContent(null);
    try {
      // In a real app, userProfile and industryTrends would be fetched dynamically
      const result = await generateLinkedInContent({
        userProfile: `A senior software engineer specializing in AI and cloud computing. The user wants to create content about: ${topic}`,
        industryTrends:
          "Generative AI is transforming software development, project management, and team collaboration.",
        contentType: contentType as "post" | "article" | "poll",
        brandVoice: "Professional and insightful",
      });
      setGeneratedContent(result);
    } catch (error) {
      toast({
        title: "Generation failed",
        description: "Could not generate content. Please try again.",
        variant: "destructive",
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (generatedContent) {
      navigator.clipboard.writeText(generatedContent.content);
      toast({ title: "Copied to clipboard!" });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full">
          <BrainCircuit className="mr-2 h-4 w-4" /> Create Content
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>AI Content Generator</DialogTitle>
          <DialogDescription>
            Generate engaging LinkedIn content based on a topic and content
            type.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="topic">Topic or Idea</Label>
              <Input
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., The impact of AI on project management"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="content-type">Content Type</Label>
              <Select value={contentType} onValueChange={setContentType}>
                <SelectTrigger id="content-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="post">Post</SelectItem>
                  <SelectItem value="article">Article</SelectItem>
                  <SelectItem value="poll">Poll</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {isLoading && (
            <div className="flex items-center justify-center h-64 rounded-md border border-dashed">
              <div className="text-center">
                <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                <p className="mt-2 text-muted-foreground">
                  Generating content...
                </p>
              </div>
            </div>
          )}
          {generatedContent && (
            <div className="space-y-2 pt-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Generated Content:</h3>
                <Button variant="ghost" size="icon" onClick={handleCopy}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <ScrollArea className="h-64 rounded-md border bg-secondary p-4">
                <Textarea
                    readOnly
                    value={generatedContent.content}
                    className="h-full w-full resize-none border-0 bg-transparent focus-visible:ring-0"
                />
              </ScrollArea>
            </div>
          )}
          {!isLoading && !generatedContent && (
            <div className="flex items-center justify-center h-64 rounded-md border border-dashed">
              <p className="text-muted-foreground text-center">
                Generated content will appear here. <br /> Click Generate to start.
              </p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button
            onClick={handleGenerate}
            disabled={isLoading}
            className="bg-accent hover:bg-accent/90"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Generate
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
