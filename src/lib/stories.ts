// Short stories that can be read online (published elsewhere — we link out,
// we never copy the text here). Each story is a plain object; the home page
// and /oykuler both map over this array, so adding one is a one-object edit.
// Newest first. Titles stay as published; the blurb is bilingual.

import type { Localized } from "./language-context";
import type { StoryArtName } from "@/components/StoryArt";

export type Story = {
  slug: string;
  title: string;
  publisher: string; // who published this edition
  url: string; // where to read it
  // Language of the edition that lives at `url`.
  edition: Localized<string>;
  // Set when the story was written in another language than the edition.
  note?: Localized<string>;
  blurb: Localized<string>;
  // Optional hairline artwork shown on the card (see StoryArt.tsx).
  art?: StoryArtName;
};

export const stories: Story[] = [
  {
    slug: "uterus-dentata",
    art: "crescent",
    title: "Uterus Dentata",
    publisher: "Rondanini Publishing · Beyond the Page",
    url: "https://rondanini.com/beyond-the-page/uterus-dentata",
    edition: { en: "English edition", tr: "İngilizce baskı" },
    note: {
      en: "Originally written in Turkish.",
      tr: "Özgün dili Türkçe.",
    },
    // Our own one-line description (not the publisher's wording). The Turkish
    // line is Claude's draft — Deniz to check before it is treated as final.
    blurb: {
      en: "A woman takes her mother home from a nursing home that has sent her away for biting, and faces a night alone with her.",
      tr: "Bir kadın, birini ısırdığı için huzurevinden gönderilen annesini eve getirir ve onunla geçecek bir geceyle yüzleşir.",
    },
  },
];
