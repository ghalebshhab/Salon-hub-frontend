import { Link } from "react-router-dom";
import { MapPin, Clock, ArrowRight, RotateCw } from "lucide-react";
import SalonCoverPlaceholder from "./SalonCoverPlaceholder.jsx";
import SalonPlanBadge from "./SalonPlanBadge.jsx";
import SalonShowcaseSkeleton from "./SalonShowcaseSkeleton.jsx";
import t from "../../../shared/i18n/t.js";

const defaultImages = (salon) => salon?.Images || salon?.images || [];
const defaultTime = (time) => (time ? time.toString().slice(0, 5) : "—");

/*
 * Salon cards. The parent loads the data (useSalonShowcase) and passes it in,
 * so one request can feed more than one part of the page.
 */
function SalonShowcase({
  salons = [],
  loading = false,
  error = null,
  refetch,
  getImages = defaultImages,
  formatTime = defaultTime,
  emptyTitle,
  emptyText,
}) {
  if (loading) {
    return (
      <div role="status" aria-label={t("Loading salons")}>
        <div aria-hidden="true">
          <SalonShowcaseSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state ea-inline-error" role="alert">
        <h3>{t("We could not load the salons")}</h3>
        <p>{t("Check your connection, then try again.")}</p>
        {refetch && (
          <button type="button" className="btn btn-secondary" onClick={refetch}>
            <RotateCw size={16} /> {t("Try again")}
          </button>
        )}
      </div>
    );
  }

  if (salons.length === 0) {
    return (
      <div className="empty-state">
        <h3>{emptyTitle || t("No salons yet")}</h3>
        <p>
          {emptyText ||
            t("Salon profiles will appear here when owners create them.")}
        </p>
      </div>
    );
  }

  return (
    <div className="salon-showcase-grid">
      {salons.map((salon) => {
        const coverImage = getImages(salon).find(Boolean);
        const isOpen = salon.state === "OPEN";

        return (
          <Link
            to={`/salons/${salon.salonId}`}
            className="salon-showcase-card"
            key={salon.salonId}
          >
            <div className="salon-showcase-image">
              {coverImage ? (
                <img src={coverImage} alt={salon.name} loading="lazy" />
              ) : (
                <SalonCoverPlaceholder name={salon.name} />
              )}

              <span
                className={
                  isOpen ? "salon-state-badge open" : "salon-state-badge closed"
                }
              >
                {t(salon.state)}
              </span>
              <SalonPlanBadge
                badge={salon.planBadge}
                className="salon-plan-badge-overlay"
              />
            </div>

            <div className="salon-showcase-body">
              <h3>{salon.name}</h3>

              <p className="salon-location">
                <MapPin size={16} aria-hidden="true" />
                <span>{t(salon.city)}</span>
              </p>

              <p className="salon-time">
                <Clock size={16} aria-hidden="true" />
                <span>
                  {formatTime(salon.openTime)} – {formatTime(salon.closeTime)}
                </span>
              </p>

              <div className="salon-showcase-footer">
                <span>{t("View & book")}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default SalonShowcase;
