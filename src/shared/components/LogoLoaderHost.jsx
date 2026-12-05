import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BrandMark } from "./BrandLogo.jsx";
import {
  closePageSession,
  getPageLoadingSnapshot,
  subscribePageLoading,
} from "../loading/pageLoadingStore.js";
import {
  getLoadingSnapshot,
  subscribeLoading,
} from "../loading/loadingStore.js";
import t from "../i18n/t.js";

// Fast loads do not flash the logo.
const PAGE_SHOW_DELAY_MS = 120;
const ACTION_SHOW_DELAY_MS = 180;
// When the logo shows, it stays long enough to read as intentional.
const MIN_VISIBLE_MS = 560;
// Time for the parts of a new page to start their own loads and join.
const SETTLE_MS = 140;
const FLIGHT_MS = 780;
// No flight: wait for the backdrop fade (logo-loader.css: 180ms + 560ms).
const FADE_ONLY_MS = 760;

/** The header logo that is on screen now (the place the logo flies to). */
function findHeaderLogo() {
  for (const element of document.querySelectorAll("[data-logo-anchor]")) {
    const box = element.getBoundingClientRect();
    if (
      box.width > 0 &&
      box.height > 0 &&
      box.bottom > 0 &&
      box.top < window.innerHeight
    )
      return element;
  }
  return null;
}

/**
 * Moves the center logo onto the header logo, then calls `done`.
 * Returns a cleanup function that stops the flight.
 */
function flyToHeader(flyer, done) {
  const anchor = findHeaderLogo();
  const reducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (
    !flyer ||
    !anchor ||
    reducedMotion ||
    typeof flyer.animate !== "function"
  ) {
    const timer = window.setTimeout(done, FADE_ONLY_MS);
    return () => window.clearTimeout(timer);
  }

  const from = flyer.getBoundingClientRect();
  const to = anchor.getBoundingClientRect();
  const deltaX = to.left + to.width / 2 - (from.left + from.width / 2);
  const deltaY = to.top + to.height / 2 - (from.top + from.height / 2);
  const scale = to.width / from.width;

  // Hide the real header logo while the flying copy moves onto it.
  anchor.classList.add("is-logo-landing");
  const flight = flyer.animate(
    [
      { transform: "translate3d(0, 0, 0) scale(1)" },
      {
        transform: `translate3d(${deltaX * 0.55}px, ${deltaY * 0.35}px, 0) scale(${(1 + scale) / 2}) rotate(-6deg)`,
        offset: 0.55,
      },
      {
        transform: `translate3d(${deltaX}px, ${deltaY}px, 0) scale(${scale})`,
      },
    ],
    {
      duration: FLIGHT_MS,
      easing: "cubic-bezier(0.65, 0, 0.25, 1)",
      fill: "forwards",
    },
  );

  let finished = false;
  flight.onfinish = () => {
    finished = true;
    anchor.classList.remove("is-logo-landing");
    done();
  };

  return () => {
    if (finished) return;
    flight.cancel();
    anchor.classList.remove("is-logo-landing");
  };
}

/**
 * The one loading screen of the app. Mount it once.
 *
 * 1. A page or an action starts to load: the logo shows in the middle.
 * 2. All of the data is ready: the logo flies to its place in the header,
 *    and the page shows under it.
 *
 * "page" mode covers the page (its content is not ready yet).
 * "action" mode blurs the page and shows what the app does now.
 */
export default function LogoLoaderHost() {
  const page = useSyncExternalStore(
    subscribePageLoading,
    getPageLoadingSnapshot,
    getPageLoadingSnapshot,
  );
  const action = useSyncExternalStore(
    subscribeLoading,
    getLoadingSnapshot,
    getLoadingSnapshot,
  );
  const pageBusy = page.count > 0;
  const busy = pageBusy || action.active;

  // The app starts with the logo on screen (the first page load).
  const [phase, setPhase] = useState(pageBusy ? "showing" : "hidden");
  const [mode, setMode] = useState("page");
  const [message, setMessage] = useState("");
  const shownAt = useRef(0);
  const flyerRef = useRef(null);

  // Derived state: a page load in the middle of an action covers the page,
  // and the message keeps its last text while the logo leaves.
  if (phase === "showing" && pageBusy && mode !== "page") setMode("page");
  if (action.active && action.message !== message) setMessage(action.message);

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  // Show the logo when a load takes longer than the show delay.
  useEffect(() => {
    if (!busy || phase !== "hidden") return undefined;
    const timer = window.setTimeout(
      () => {
        shownAt.current = Date.now();
        setMode(pageBusy ? "page" : "action");
        setPhase("showing");
      },
      pageBusy ? PAGE_SHOW_DELAY_MS : ACTION_SHOW_DELAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, [busy, phase, pageBusy]);

  // A fast page load ended before the logo showed: close its session.
  useEffect(() => {
    if (busy || phase !== "hidden" || !page.sessionOpen) return undefined;
    const timer = window.setTimeout(closePageSession, SETTLE_MS);
    return () => window.clearTimeout(timer);
  }, [busy, phase, page.sessionOpen]);

  // All loads ended: start the flight to the header.
  useEffect(() => {
    if (busy || phase !== "showing") return undefined;
    const elapsed = Date.now() - shownAt.current;
    const timer = window.setTimeout(
      () => {
        closePageSession();
        setPhase("leaving");
      },
      Math.max(SETTLE_MS, MIN_VISIBLE_MS - elapsed),
    );
    return () => window.clearTimeout(timer);
  }, [busy, phase]);

  useEffect(() => {
    if (phase !== "leaving") return undefined;
    return flyToHeader(flyerRef.current, () => setPhase("hidden"));
  }, [phase]);

  if (phase === "hidden") return null;

  const leaving = phase === "leaving";
  return (
    <div
      className={`logo-loader-host is-${mode} ${leaving ? "is-leaving" : ""}`.trim()}
      role="status"
      aria-live="polite"
      aria-busy={!leaving}
    >
      <div className="logo-loader-backdrop" aria-hidden="true" />
      <div className="logo-loader-center">
        <div className="logo-loader-stage" aria-hidden="true">
          <span className="logo-loader-glow" />
          <span className="logo-loader-orbit" />
          <div className="logo-loader-flyer" ref={flyerRef}>
            <BrandMark className="brand-logo-mark logo-loader-mark" />
          </div>
        </div>
        {mode === "action" ? (
          <p className="logo-loader-message">{message}</p>
        ) : (
          <span className="sr-only">{t("SalonHub is loading")}</span>
        )}
      </div>
    </div>
  );
}
