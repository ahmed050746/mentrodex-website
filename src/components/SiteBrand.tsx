import {
  SITE_LOGO_FULL,
  SITE_LOGO_MARK,
  SITE_NAME,
} from "@/lib/site-seo";

type SiteBrandProps = {
  /** Full horizontal lockup or MD mark only. */
  variant?: "full" | "mark";
  /** Override image for full variant (default: SITE_LOGO_FULL). */
  src?: string;
  /** Visual height in px (width scales). */
  height?: number;
  className?: string;
  /** Optional padded wrapper (transparent; use only if layout needs it). */
  lockup?: boolean;
};

export function SiteBrand({
  variant = "full",
  src,
  height,
  className,
  lockup = false,
}: SiteBrandProps) {
  if (variant === "mark") {
    const size = height ?? 32;
    return (
      <span className={className ?? "site-brand"}>
        <img
          className="site-brand__img site-brand__img--mark"
          src={SITE_LOGO_MARK}
          alt={SITE_NAME}
          width={size}
          height={size}
          decoding="async"
        />
      </span>
    );
  }

  const h = height ?? 40;
  const wrapClass = [
    className,
    "site-brand",
    lockup ? "site-brand--lockup" : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={wrapClass}>
      <img
        className="site-brand__img site-brand__img--full"
        src={src ?? SITE_LOGO_FULL}
        alt={SITE_NAME}
        style={{ height: h, width: "auto" }}
        decoding="async"
      />
    </span>
  );
}