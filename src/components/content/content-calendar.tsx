"use client";

import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { addDays, format, isSameDay } from "date-fns";

const scheduledPosts: { [key: string]: { time: string; title: string }[] } = {
  [format(new Date(), "yyyy-MM-dd")]: [
    { time: "09:00 AM", title: "Article on AI trends" },
  ],
  [format(addDays(new Date(), 2), "yyyy-MM-dd")]: [
    { time: "02:30 PM", title: "Poll: Remote Work Productivity" },
  ],
  [format(addDays(new Date(), 5), "yyyy-MM-dd")]: [
    { time: "11:00 AM", title: "Post about new project launch" },
    { time: "04:00 PM", title: "Share industry news" },
  ],
  [format(addDays(new Date(), -3), "yyyy-MM-dd")]: [
    { time: "10:00 AM", title: "Thoughts on personal branding" },
  ],
};

export function ContentCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="grid md:grid-cols-3">
      <div className="md:col-span-2 p-2 sm:p-4">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md"
          components={{
            DayContent: ({ date, ...props }) => {
              const posts = scheduledPosts[format(date, "yyyy-MM-dd")];
              const isSelected = date && isSameDay(date, props.activeDate);
              return (
                <div
                  className="relative h-full w-full flex items-center justify-center"
                >
                  <span
                    className={
                      isSelected
                        ? "relative text-primary-foreground"
                        : "relative"
                    }
                  >
                    {format(date, "d")}
                  </span>
                  {posts && (
                    <div className="absolute bottom-1.5 flex gap-1">
                      {posts.map((_, index) => (
                        <div
                          key={index}
                          className={`h-1.5 w-1.5 rounded-full ${
                            isSelected ? "bg-primary-foreground" : "bg-primary"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            },
          }}
        />
      </div>
      <div className="border-l bg-muted/50 p-4 space-y-4">
        <h3 className="font-semibold text-lg">
          {date ? format(date, "PPP") : "Select a date"}
        </h3>
        <div className="h-[450px] overflow-y-auto pr-2">
            {date && scheduledPosts[format(date, "yyyy-MM-dd")] ? (
            <ul className="space-y-3">
                {scheduledPosts[format(date, "yyyy-MM-dd")].map((post) => (
                <li
                    key={post.title}
                    className="text-sm p-3 rounded-lg bg-card shadow flex justify-between items-center transition-transform hover:scale-105"
                >
                    <span className="font-medium">{post.title}</span>
                    <Badge variant="outline">{post.time}</Badge>
                </li>
                ))}
            </ul>
            ) : (
            <div className="flex items-center justify-center h-full">
                <p className="text-sm text-muted-foreground text-center">
                    No posts scheduled for this day.
                </p>
            </div>
            )}
        </div>
      </div>
    </div>
  );
}
