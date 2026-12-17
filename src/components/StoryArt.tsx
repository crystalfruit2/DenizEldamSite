// Optional hairline artwork for a story card — single-weight line drawings in
// currentColor (the card sets it to the navy accent), no fills, no glow.
// Add a key here and to `StoryArtName` in src/lib/stories.ts to give another
// story its own plate. Stories without `art` get no plate at all.

export type StoryArtName = "crescent";

export default function StoryArt({
  name,
  className,
}: {
  name: StoryArtName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    >
      {name === "crescent" && (
        <>
          {/* Henna crescent moon with a small sun resting in its hollow. */}
          <path d="M66 10A40 40 0 1 0 92 68A32 32 0 0 1 66 10Z" />
          <circle cx="64" cy="40" r="5" />
          <path d="M64 28v4M64 48v4M52 40h4M72 40h4M55.5 31.5l2.8 2.8M69.7 45.7l2.8 2.8M72.5 31.5l-2.8 2.8M58.3 45.7l-2.8 2.8" />
        </>
      )}
    </svg>
  );
}
