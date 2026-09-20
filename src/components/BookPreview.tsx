"use client";

import type { Book } from "@/lib/books";
import { useLanguage } from "@/lib/language-context";
import { ui } from "@/lib/ui-strings";

// "Take a Look Inside" — sits between a book's description and its Buy
// button, and links out to the publisher's page-flip preview. (Their preview
// is a widget inside their own page with no embed URL, so nothing is
// embedded or copied here.)
export default function BookPreview({ book }: { book: Book }) {
  const { language } = useLanguage();
  if (!book.lookInsideUrl) return null;

  return (
    <section className="mt-10">
      <h4 className="font-serif text-sm uppercase tracking-[0.25em] text-muted">
        {ui.books.lookInsideHeading[language]}
      </h4>
      <a
        href={book.lookInsideUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-4 inline-flex items-center gap-2 border border-accent px-5 py-2 text-sm text-accent transition-colors hover:bg-accent hover:text-background"
      >
        {ui.books.lookInside[language]}
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </a>
    </section>
  );
}
