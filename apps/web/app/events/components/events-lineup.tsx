import type { FestivalEvent, Filter } from "../events-data";
import { filters } from "../events-data";
import styles from "./events-lineup.module.css";
import sharedStyles from "./events-shared.module.css";
import type { CSSProperties } from "react";

type CustomProperties = CSSProperties & Record<`--${string}`, string | number>;

export function EventsLineup({
  visibleEvents,
  filter,
  query,
  onFilterChange,
  onQueryChange,
  onSelect,
}: {
  visibleEvents: FestivalEvent[];
  filter: Filter;
  query: string;
  onFilterChange: (filter: Filter) => void;
  onQueryChange: (query: string) => void;
  onSelect: (event: FestivalEvent) => void;
}) {
  return (
    <section className={styles.lineup} id="lineup" aria-labelledby="lineup-title">
      <div className={styles.lineupInner}>
        <div className={styles.lineupHeading}>
          <div>
            <p className={`${sharedStyles.eyebrow} ${sharedStyles.darkEyebrow}`}>
              <span lang="hi">कार्यक्रम</span> <span>/</span> NITRUTSAV ’26
            </p>
            <h2 className={styles.lineupTitle} id="lineup-title">Full lineup</h2>
          </div>
          <label className={styles.search}>
            <span>Find an event</span>
            <input
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search events"
              type="search"
            />
          </label>
        </div>
        <div className={styles.filters} role="group" aria-label="Filter events">
          {filters.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={filter === item}
              onClick={() => onFilterChange(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p className={styles.resultCount} aria-live="polite">
          {visibleEvents.length === 0
            ? "No events match. Try another search."
            : `${visibleEvents.length} ${visibleEvents.length === 1 ? "event" : "events"}.`}
        </p>
        <div className={styles.lineupGrid}>
          {visibleEvents.map((event) => (
            <button
              className={styles.lineupCard}
              type="button"
              key={event.name}
              style={{ "--poster-color": event.color } as CustomProperties}
              onClick={() => onSelect(event)}
            >
              <span>{event.label}</span>
              <strong>{event.name}</strong>
              <span>View event ↗</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
