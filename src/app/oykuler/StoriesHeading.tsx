"use client";

import { useLanguage } from "@/lib/language-context";
import { ui } from "@/lib/ui-strings";

export default function StoriesHeading() {
  const { language } = useLanguage();
  return (
    <>
      <h1 className="font-serif text-4xl text-foreground sm:text-5xl">
        {ui.stories.heading[language]}
      </h1>
      <p className="mt-4 max-w-xl text-muted">{ui.stories.intro[language]}</p>
    </>
  );
}
