import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import t from "../../../shared/i18n/t.js";

/**
 * Narrow screens hide the side booking card. This bar takes its place: it
 * comes up from the bottom once the visitor scrolls past the hero, so the
 * main action is always one tap away. CSS shows it only on narrow screens,
 * and hides it while the services menu shows its own booking bar.
 */
export default function SalonBookingDock({ salon, status, primary, heroEndRef }) {
  const [visible, setVisible] = useState(false);
  const PrimaryIcon = primary.icon;

  useEffect(() => {
    const marker = heroEndRef.current;
    if (!marker || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) =>
      // Visible once the end of the hero has moved above the screen.
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    observer.observe(marker);
    return () => observer.disconnect();
  }, [heroEndRef]);

  return (
    <div
      className={`sp-dock${visible ? " is-visible" : ""}`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="sp-dock-copy">
        <strong>{salon.name}</strong>
        <span className={`sp-dock-status tone-${status.tone}`}>
          <span className="sh-dot" aria-hidden="true" />
          {t(status.title)}
        </span>
      </div>
      <Link
        className="btn btn-primary sp-dock-book"
        to={primary.to}
        state={primary.state}
      >
        <PrimaryIcon size={18} aria-hidden="true" />
        {t(primary.label)}
      </Link>
    </div>
  );
}
