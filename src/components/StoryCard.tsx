"use client";

import type { Story } from "@/lib/stories";
import { useLanguage } from "@/lib/language-context";
import { ui } from "@/lib/ui-strings";

// A short-story card — a typographic "title page" rather than a picture, so
// nothing is hotlinked from the publisher. Same lift-and-shadow hover as
// BookCard/VideoCard. The whole card links out to where the story is read.
export default function StoryCard({ story }: { story: Story }) {
  const { language } = useLanguage();

  return (
    <a
      href={story.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block border border-line bg-background p-8 shadow-[0_12px_32px_-18px_rgba(32,31,28,0.45)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_-20px_rgba(32,31,28,0.55)] sm:p-10"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-muted">
        {story.edition[language]} ·{" "}
        {/* Publisher name is English: lang="en" stops Turkish uppercasing it into "RONDANİNİ PUBLİSHİNG". */}
        <span lang="en">{story.publisher}</span>
      </p>
      <h3 className="mt-4 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
        {story.title}
      </h3>
      <p className="mt-5 max-w-xl font-serif text-lg leading-relaxed text-foreground/85">
        {story.blurb[language]}
      </p>
      {story.note && (
        <p className="mt-3 text-sm italic text-muted">{story.note[language]}</p>
      )}
      <span className="mt-8 inline-block text-sm text-accent transition-transform duration-300 group-hover:translate-x-1">
        {ui.stories.read[language]} →
      </span>
      <span className="sr-only"> ({ui.stories.newTab[language]})</span>
    </a>
  );
}
