import { useEffect } from "react";
import { BrandMark } from "./BrandLogo.jsx";
import {
  holdPageLoading,
  joinPageLoading,
  releasePageLoading,
} from "../loading/pageLoadingStore.js";
import t from "../i18n/t.js";

/**
 * The one loading state of the app.
 *
 * - variant "page": the whole page loads. The logo shows in the middle of the
 *   screen (see LogoLoaderHost). This element only keeps the page height.
 * - variant "section": a part of the page loads. If the page is still
 *   loading, it holds the big logo until its data is ready. If the page is
 *   already on screen, it shows a small logo in its own place.
 *
 * `compact` makes the small logo smaller (for cards, dialogs and panels).
 * `joinPage={false}` stops a slow section (for example an AI answer) from
 * holding the big logo.
 */
export default function LogoLoader({
  variant = "page",
  label = t("Loading…"),
  compact = false,
  joinPage = true,
  className = "",
}) {
  useEffect(() => {
    if (variant !== "page" && !joinPage) return undefined;
    const id = variant === "page" ? holdPageLoading() : joinPageLoading();
    return () => releasePageLoading(id);
  }, [variant, joinPage]);

  if (variant === "page") {
    return (
      <div
        className={`logo-loader-placeholder ${className}`.trim()}
        role="status"
        aria-busy="true"
      >
        <span className="sr-only">{label}</span>
      </div>
    );
  }

  return (
    <div
      className={`logo-loader-inline ${compact ? "is-compact" : ""} ${className}`.trim()}
      role="status"
      aria-busy="true"
    >
      <BrandMark className="brand-logo-mark logo-loader-inline-mark" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
