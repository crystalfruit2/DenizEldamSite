import type { Metadata } from "next";
import { stories } from "@/lib/stories";
import StoryCard from "@/components/StoryCard";
import Reveal from "@/components/Reveal";
import StoriesHeading from "./StoriesHeading";

export const metadata: Metadata = {
  title: "Stories",
};

export default function StoriesPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <Reveal>
        <StoriesHeading />
      </Reveal>
      <div className="mt-16 space-y-10">
        {stories.map((story, i) => (
          <Reveal key={story.slug} delay={i * 0.08}>
            <StoryCard story={story} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
