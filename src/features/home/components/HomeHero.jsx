import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  MapPin,
  Scissors,
  Search,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import ScrollReveal from "../../../shared/components/ScrollReveal.jsx";
import t from "../../../shared/i18n/t.js";
import SalonCoverPlaceholder from "../../salons/components/SalonCoverPlaceholder.jsx";

const COLLAGE_SIZE = 3;

function salonCover(salon) {
  return (salon?.Images || salon?.images || []).find(Boolean) || null;
}

/* Up to three real salons. Salons with a photo come first. */
function pickCollage(salons) {
  const withPhoto = salons.filter((salon) => salonCover(salon));
  const withoutPhoto = salons.filter((salon) => !salonCover(salon));
  return [...withPhoto, ...withoutPhoto].slice(0, COLLAGE_SIZE);
}

function HeroSearch() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");

  const submit = (event) => {
    event.preventDefault();
    const value = query.trim();
    navigate(
      value ? `/?q=${encodeURIComponent(value)}#discover` : "/#discover",
    );
    window.requestAnimationFrame(() =>
      document
        .getElementById("discover")
        ?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  return (
    <form className="ea-search" role="search" onSubmit={submit}>
      <label className="ea-search-field" htmlFor="ea-search-input">
        <span className="ea-search-label">{t("Find a salon")}</span>
        <span className="ea-search-control">
          <Search size={18} aria-hidden="true" />
          <input
            id="ea-search-input"
            type="search"
            name="q"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("Salon name or area")}
            autoComplete="off"
          />
        </span>
      </label>
      <button type="submit" className="btn btn-primary ea-search-button">
        {t("Search")}
      </button>
    </form>
  );
}

function HeroCollage({ salons }) {
  const picks = pickCollage(salons);
  const openCount = salons.filter((salon) => salon.state === "OPEN").length;

  return (
    <div className="ea-collage">
      {picks.map((salon, index) => {
        const cover = salonCover(salon);
        return (
          <Link
            key={salon.salonId}
            to={`/salons/${salon.salonId}`}
            className={`ea-collage-tile is-${index + 1}`}
          >
            {cover ? (
              <img src={cover} alt="" loading="lazy" />
            ) : (
              <SalonCoverPlaceholder name={salon.name} />
            )}
            <span className="ea-collage-chip">{salon.name}</span>
          </Link>
        );
      })}
      <div className="ea-open-card" aria-live="polite">
        <span className="ea-open-dot" aria-hidden="true" />
        <div>
          <strong>
            {t("Open now")}: {openCount}
          </strong>
          <small>
            {t("of")} {salons.length} {t("approved salons")}
          </small>
        </div>
      </div>
    </div>
  );
}

function AppointmentCard() {
  return (
    <>
      <div className="editorial-appointment-card">
        <div className="editorial-card-heading">
          <div>
            <span className="editorial-eyebrow">{t("A simpler visit")}</span>
            <h2>{t("Everything stays clear.")}</h2>
          </div>
          <span className="editorial-icon-tile">
            <Scissors size={22} />
          </span>
        </div>
        <div className="editorial-appointment-line">
          <span>
            <CalendarDays size={17} /> {t("Appointment request")}
          </span>
          <strong>{t("Pending")}</strong>
        </div>
        <div className="editorial-appointment-line">
          <span>
            <UserCheck size={17} /> {t("Qualified employee")}
          </span>
          <strong>{t("Matched")}</strong>
        </div>
        <div className="editorial-progress" aria-hidden="true">
          <span />
        </div>
        <p>
          {t(
            "From service selection to the salon's decision, every step is easy to follow.",
          )}
        </p>
      </div>
      <div className="editorial-mini-stats">
        <div>
          <span>{t("For customers")}</span>
          <strong>{t("Book")}</strong>
          <small>{t("with confidence")}</small>
        </div>
        <div>
          <span>{t("For professionals")}</span>
          <strong>{t("Grow")}</strong>
          <small>{t("with the right team")}</small>
        </div>
      </div>
    </>
  );
}

export default function HomeHero({ salons = [], loading = false }) {
  const showCollage = !loading && salons.length > 0;

  return (
    <section className="editorial-hero ea-hero" id="welcome">
      <div className="container editorial-hero-grid">
        <ScrollReveal className="editorial-hero-copy">
          <span className="editorial-eyebrow">
            <Sparkles size={15} /> {t("Beauty in Jordan, booked well")}
          </span>
          <h1>
            {t("Your next")} <em>{t("salon visit,")}</em>
            <br />
            {t("booked in a minute.")}
          </h1>
          <span className="ea-comb-rule" aria-hidden="true" />
          <p>{t("Trusted salons. Clear booking. Made for Jordan.")}</p>

          <HeroSearch />

          <div className="editorial-hero-actions ea-hero-links">
            <Link className="btn btn-secondary" to="/register">
              {t("Get started")} <ArrowRight size={17} />
            </Link>
            <Link className="ea-text-link" to="/hiring-posts">
              {t("Explore careers")} <ArrowRight size={15} />
            </Link>
          </div>
          <div className="editorial-trust-row">
            <span>
              <BadgeCheck size={17} /> {t("Approved salons")}
            </span>
            <span>
              <ShieldCheck size={17} /> {t("Protected accounts")}
            </span>
            <span>
              <MapPin size={17} /> {t("Made for Jordan")}
            </span>
          </div>
          <Link
            className="editorial-scroll-cue"
            to="/#discover"
            aria-label={t("Scroll to discover salons")}
          >
            {t("Scroll to explore")}
            <span aria-hidden="true">
              <ArrowDown size={15} />
            </span>
          </Link>
        </ScrollReveal>

        <ScrollReveal className="editorial-hero-aside" delay={120}>
          {showCollage ? <HeroCollage salons={salons} /> : <AppointmentCard />}
        </ScrollReveal>
      </div>
    </section>
  );
}
