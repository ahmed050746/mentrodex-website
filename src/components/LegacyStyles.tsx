type Stylesheet = {
  href: string;
  media?: string;
};

/**
 * Home blocking sheets — mobile defers style.css + bundles via HomeDeferredStylesheets.
 */
const homeBlockingStyles: Stylesheet[] = [
  { href: "/styles/design-tokens.css" },
  { href: "/styles/design-system.css", media: "(min-width: 900px)" },
  { href: "/styles/mobile-critical.css", media: "(max-width: 899px)" },
  { href: "/styles/style.css", media: "(min-width: 900px)" },
  { href: "/styles/desktop-hero-fallback.css", media: "(min-width: 900px)" },
  { href: "/styles/testimonial-player.css", media: "(min-width: 900px)" },
];

const pageStyles: Record<string, readonly Stylesheet[]> = {
  home: homeBlockingStyles,
  pay: [
    { href: "/styles/design-tokens.css" },
    { href: "/styles/design-system.css" },
    { href: "/styles/style.css" },
    { href: "/styles/pay-page.css" },
  ],
};

export function LegacyStyles({ page }: { page: keyof typeof pageStyles }) {
  return (
    <>
      {pageStyles[page].map(({ href, media }) => (
        <link
          key={href}
          rel="stylesheet"
          href={href}
          {...(media ? { media } : {})}
        />
      ))}
    </>
  );
}