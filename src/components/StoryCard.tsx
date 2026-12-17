"use client";

import type { Story } from "@/lib/stories";
import { useLanguage } from "@/lib/language-context";
import { ui } from "@/lib/ui-strings";
import StoryArt from "./StoryArt";

// A short-story card styled as an entry in her father's Shorter Oxford English
// Dictionary — the same device as the bio's dictionary spine and the çikoçiki
// tooltip: headword + italic part-of-speech label, a short rule, the blurb as
// sense "1.", the original language as a bracketed note. A double frame echoes
// the spine's inner gold frame. Optional hairline artwork (story.art) sits in
// the top-right corner; stories without it simply use the full width.
// The card is a link out to where the story is read (we never copy the text).
export default function StoryCard({ story }: { story: Story }) {
  const { language } = useLanguage();
  // Keep the top lines clear of the corner artwork; the blurb below may run full width.
  const pad = story.art ? "pr-16 sm:pr-32" : "";

  return (
    <a
      href={story.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block border border-line bg-background px-7 py-9 shadow-[0_12px_32px_-18px_rgba(32,31,28,0.45)] outline-none transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_-20px_rgba(32,31,28,0.55)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-[7px] focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-12 sm:py-12"
    >
      {/* Inner frame — warms to navy on hover/focus. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-2 border border-line transition-colors duration-500 group-hover:border-accent/35 group-focus-visible:border-accent/60 motion-reduce:transition-none"
      />

      {story.art && (
        <StoryArt
          name={story.art}
          className="absolute right-6 top-6 h-14 w-14 text-accent/70 transition-transform duration-700 group-hover:-rotate-6 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 sm:right-12 sm:top-12 sm:h-24 sm:w-24"
        />
      )}

      <div className="relative">
        <p className={`text-xs uppercase tracking-[0.2em] text-muted ${pad}`}>
          {story.edition[language]} ·{" "}
          {/* Publisher name is English: lang="en" stops Turkish uppercasing it into "RONDANİNİ PUBLİSHİNG". */}
          <span lang="en">{story.publisher}</span>
        </p>

        <h3 className={`mt-5 font-serif text-4xl leading-none text-foreground sm:text-5xl ${pad}`}>
          {story.title}
          <span className="ml-3 align-baseline text-lg italic text-muted">
            {ui.stories.kind[language]}
          </span>
        </h3>

        {/* Short rule under the headword; lengthens on hover. */}
        <span
          aria-hidden
          className="mt-5 block h-px w-10 origin-left bg-accent transition-transform duration-500 group-hover:scale-x-[2.2] motion-reduce:transition-none motion-reduce:group-hover:scale-x-100"
        />

        <p className="mt-6 grid max-w-xl grid-cols-[1.75rem_1fr] font-serif text-lg leading-relaxed text-foreground/85">
          <span aria-hidden className="text-accent">
            1.
          </span>
          <span>{story.blurb[language]}</span>
        </p>
        {story.note && (
          <p className="mt-3 pl-7 text-sm italic text-muted">
            [{story.note[language]}]
          </p>
        )}

        <span className="mt-8 inline-block pl-7 text-sm text-accent transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
          {ui.stories.read[language]} →
        </span>
        <span className="sr-only"> ({ui.stories.newTab[language]})</span>
      </div>
    </a>
  );
}
