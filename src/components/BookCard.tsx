"use client";

import Image from "next/image";
import type { Book } from "@/lib/books";
import { useLanguage } from "@/lib/language-context";
import { ui } from "@/lib/ui-strings";
import BookPreview from "./BookPreview";

// A reusable book display. `detailed` switches between the compact home-page
// version (cover + title) and the full books-page version (with description).
// Hover: the cover lifts and the image gently zooms — pure CSS, no JS.
export default function BookCard({
  book,
  detailed = false,
}: {
  book: Book;
  detailed?: boolean;
}) {
  const { language } = useLanguage();
  const coverAlt =
    book.coverAlt?.[language] ?? `${book.title} — ${ui.books.coverAlt[language]}`;
  // Every cover sits in the same 2:3 frame so the shelf lines up. A cover
  // with another ratio is shown whole (contain) rather than cropped; its
  // shadow then follows the picture itself instead of the frame.
  const contain = book.coverFit === "contain";

  return (
    <article
      className={
        detailed
          ? "grid gap-8 sm:grid-cols-[210px_1fr] sm:gap-12"
          : "flex flex-col gap-5"
      }
    >
      {/* On the compact card the title below is the accessible link, so the
          cover link is hidden from assistive tech to avoid a duplicate. */}
      <a
        href={book.buyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
        aria-hidden={detailed ? undefined : true}
        tabIndex={detailed ? undefined : -1}
      >
        <div
          className={
            contain
              ? "relative aspect-[2/3] w-full transition-transform duration-500 group-hover:-translate-y-1.5"
              : "relative aspect-[2/3] w-full overflow-hidden bg-line/40 shadow-[0_12px_32px_-14px_rgba(32,31,28,0.5)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_22px_48px_-16px_rgba(32,31,28,0.6)]"
          }
        >
          <Image
            src={book.cover}
            alt={coverAlt}
            fill
            sizes={
              detailed
                ? "(max-width: 640px) calc(100vw - 48px), 210px"
                : "(max-width: 640px) calc(100vw - 48px), (max-width: 896px) 30vw, 261px"
            }
            className={
              contain
                ? "object-contain drop-shadow-[0_12px_18px_rgba(32,31,28,0.35)] transition-[filter] duration-500 group-hover:drop-shadow-[0_22px_24px_rgba(32,31,28,0.4)]"
                : "object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            }
          />
        </div>
      </a>

      <div className={detailed ? "min-w-0" : "text-center"}>
        <h3
          className={
            detailed
              ? "font-serif text-2xl text-foreground text-balance"
              : "font-serif text-2xl text-foreground text-balance sm:text-xl md:text-2xl"
          }
        >
          {detailed ? (
            book.title
          ) : (
            <a
              href={book.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              {book.title}
            </a>
          )}
        </h3>
        <p className="mt-1.5 text-sm text-muted">
          {book.year} · {book.pages} {ui.books.pages[language]} · {book.publisher}
        </p>

        {detailed && (
          <>
            {book.kind && (
              <p className="mt-1 text-sm italic text-muted">{book.kind[language]}</p>
            )}
            {book.illustrator && (
              <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                {ui.books.writtenBy[language]} Deniz Eldam
                <br />
                {ui.books.illustratedBy[language]} {book.illustrator}
              </p>
            )}

            <div className="mt-5 max-w-prose space-y-4 leading-relaxed text-foreground/85">
              {book.description[language].map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-4 text-xs tracking-wide text-muted">
              ISBN {book.isbn}
            </p>

            <BookPreview book={book} />

            <a
              href={book.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 border border-accent px-5 py-2 text-sm text-accent transition-colors hover:bg-accent hover:text-background"
            >
              {ui.books.buy[language]}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </>
        )}
      </div>
    </article>
  );
}
