import { MainLayout } from "@/components/layout/main-layout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { ProfileAnalyzer } from "@/components/content/profile-analyzer";
import { TrendResearcher } from "@/components/content/trend-researcher";
import { ContentGenerator } from "@/components/content/content-generator";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { RecentPosts } from "@/components/dashboard/recent-posts";
import { BrainCircuit, TrendingUp, UserCheck, Users, ThumbsUp, MessageSquare } from "lucide-react";

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here&apos;s your LinkedIn performance at a glance.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="animate-slide-in-from-bottom-8 duration-500 ease-out">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Followers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5,231</div>
              <p className="text-xs text-muted-foreground">
                +201 since last month
              </p>
            </CardContent>
          </Card>
          <Card className="animate-slide-in-from-bottom-8 duration-500 ease-out delay-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Profile Views</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+2,350</div>
              <p className="text-xs text-muted-foreground">
                +180.1% from last month
              </p>
            </CardContent>
          </Card>
           <Card className="animate-slide-in-from-bottom-8 duration-500 ease-out delay-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Likes</CardTitle>
              <ThumbsUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+1,253</div>
              <p className="text-xs text-muted-foreground">
                +19% from last month
              </p>
            </CardContent>
          </Card>
           <Card className="animate-slide-in-from-bottom-8 duration-500 ease-out delay-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Comments</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+342</div>
              <p className="text-xs text-muted-foreground">
                +42% from last month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="animate-slide-in-from-bottom-8 duration-500 ease-out delay-400">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCheck /> Profile Analysis
              </CardTitle>
              <CardDescription>
                Get AI-powered feedback on your LinkedIn profile.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProfileAnalyzer />
            </CardContent>
          </Card>

          <Card className="animate-slide-in-from-bottom-8 duration-500 ease-out delay-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp /> Trend Research
              </CardTitle>
              <CardDescription>
                Discover what&apos;s trending in your industry.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TrendResearcher />
            </CardContent>
          </Card>

          <Card className="animate-slide-in-from-bottom-8 duration-500 ease-out delay-600">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BrainCircuit /> Content Generation
              </CardTitle>
              <CardDescription>
                Generate engaging posts, articles, or polls.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContentGenerator />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-5">
          <Card className="md:col-span-3 animate-slide-in-from-bottom-8 duration-500 ease-out delay-700">
            <CardHeader>
              <CardTitle>Engagement Analytics</CardTitle>
              <CardDescription>
                Monthly views and likes on your content.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AnalyticsChart />
            </CardContent>
          </Card>
          <Card className="md:col-span-2 animate-slide-in-from-bottom-8 duration-500 ease-out delay-800">
            <CardHeader>
              <CardTitle>Recent Posts</CardTitle>
              <CardDescription>
                A quick look at your latest activity.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RecentPosts />
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}