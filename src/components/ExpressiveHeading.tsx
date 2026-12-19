interface ExpressiveTextProps {
  text: string;
  accentWord?: string;
  withUnderline?: boolean;
  animate?: boolean;
}

/**
 * Renders a heading string while giving a single chosen word or short phrase
 * an understated Caveat handwritten accent (falling back cleanly to Space Grotesk
 * in Devanagari scripts via CSS).
 */
export function ExpressiveText({
  text,
  accentWord,
  withUnderline = false,
  animate = false,
}: ExpressiveTextProps) {
  if (!accentWord) {
    return <>{text}</>;
  }

  const idx = text.indexOf(accentWord);
  if (idx === -1) {
    return <>{text}</>;
  }

  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + accentWord.length);
  const after = text.slice(idx + accentWord.length);

  return (
    <>
      {before}
      <span
        className={`accent-inline text-[#1D4ED8] dark:text-[#60A5FA] ${
          withUnderline ? 'accent-underline-wrap' : ''
        } ${animate ? 'animate-accent-word' : ''}`}
      >
        {match}
        {withUnderline && (
          <svg
            viewBox="0 0 120 12"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="accent-underline-svg text-[#1D4ED8]/45 dark:text-[#60A5FA]/50"
          >
            <path
              d="M2 8.5C28 3.2 76 2.8 118 7.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>
      {after}
    </>
  );
}
