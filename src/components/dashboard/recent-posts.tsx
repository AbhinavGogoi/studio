import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "../ui/button";
import { ThumbsUp, MessageSquare } from "lucide-react";

const posts = [
  {
    id: 1,
    content:
      "Excited to share my latest article on the future of AI in marketing! 🚀 #AI #Marketing #FutureTech",
    likes: 128,
    comments: 15,
  },
  {
    id: 2,
    content:
      "Just launched a new feature for LinkedAI that helps you analyze your profile strength. Check it out!",
    likes: 256,
    comments: 32,
  },
  {
    id: 3,
    content: "Poll: What's your biggest challenge with LinkedIn content creation?",
    likes: 95,
    comments: 48,
  },
];

export function RecentPosts() {
  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <div key={post.id} className="flex items-start gap-4">
          <Avatar className="h-10 w-10 border flex-shrink-0">
            <AvatarImage src="https://placehold.co/100x100.png" alt="User" data-ai-hint="person face" />
            <AvatarFallback>UA</AvatarFallback>
          </Avatar>
          <div className="space-y-2">
            <p className="text-sm">{post.content}</p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <Button variant="ghost" size="sm" className="p-1 h-auto text-xs gap-1">
                    <ThumbsUp className="h-3 w-3" /> {post.likes}
                </Button>
                 <Button variant="ghost" size="sm" className="p-1 h-auto text-xs gap-1">
                    <MessageSquare className="h-3 w-3" /> {post.comments}
                </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
