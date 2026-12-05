import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ScrollReveal from "../../../shared/components/ScrollReveal.jsx";
import SalonShowcase from "../../salons/components/SalonShowcase.jsx";
import t from "../../../shared/i18n/t.js";

function matches(salon, needle) {
  return [
    salon.name,
    salon.location,
    salon.address,
    salon.city,
    salon.description,
    salon.descriptionAr,
  ].some((value) =>
    String(value || "")
      .toLocaleLowerCase()
      .includes(needle),
  );
}

export default function SalonDiscoverySection({ showcase }) {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") || "").trim();

  const salons = useMemo(() => {
    const needle = query.toLocaleLowerCase();
    if (!needle) return showcase.salons;
    return showcase.salons.filter((salon) => matches(salon, needle));
  }, [showcase.salons, query]);

  return (
    <section className="editorial-section container" id="discover">
      <ScrollReveal className="editorial-section-heading">
        <div>
          <span className="editorial-index">{t("01 / Discover")}</span>
          <h2>{t("Find your next favorite place.")}</h2>
          <p>
            {t(
              "Browse active salons and open a profile for its location, working hours, team, services, reviews, and booking options.",
            )}
          </p>
        </div>
        <span className="editorial-heading-mark">{t("SH")}</span>
      </ScrollReveal>

      {query && !showcase.loading && !showcase.error && (
        <p className="ea-results-line" role="status">
          <span>
            {salons.length} {t("results for")} “{query}”
          </span>
          <Link to="/#discover" className="ea-text-link">
            {t("Clear search")}
          </Link>
        </p>
      )}

      <ScrollReveal delay={90}>
        <SalonShowcase
          {...showcase}
          salons={salons}
          emptyTitle={query ? t("No salon matches this search") : undefined}
          emptyText={
            query
              ? t("Try another salon name or area, or clear the search.")
              : undefined
          }
        />
      </ScrollReveal>
    </section>
  );
}
