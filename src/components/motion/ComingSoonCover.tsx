import React from "react";

interface ComingSoonCoverProps {
  title: string;
  subtitle?: string;
  variant?: "pearl" | "navy";
  compact?: boolean;
}

/**
 * Luxury ANOTYPE placeholder card shown on demos & upcoming categories
 * until final bespoke templates and previews are published.
 */
export function ComingSoonCover({
  title,
  subtitle = "Wedding Website Demo",
  variant = "pearl",
  compact = false,
}: ComingSoonCoverProps) {
  return (
    <span className={`an-coming-cover is-${variant}${compact ? " is-compact" : ""}`}>
      <span className="an-cs-frame" aria-hidden="true" />
      <span className="an-cs-pill">Coming Soon</span>
      <strong className="an-cs-title">{title}</strong>
      {!compact && <small className="an-cs-sub">{subtitle}</small>}
      <span className="an-cs-brand" aria-hidden="true">
        ANOTYPE STUDIO
      </span>
    </span>
  );
}
