"use client";

import { useEffect, useRef, useState } from "react";
import { EventDialog } from "./components/event-dialog";
import { EventsLineup } from "./components/events-lineup";
import { FeaturedStage } from "./components/featured-stage";
import { days, defaultDay, events, isDayId } from "./events-data";
import type { DayId, FestivalEvent, Filter } from "./events-data";
import styles from "./components/events-experience.module.css";
import { Navbar } from "../../components/Navbar";
import { LazyFooter } from "../../components/footer/LazyFooter";

export function EventsExperience({ initialDay }: { initialDay: DayId }) {
  const [dayId, setDayId] = useState(initialDay);
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<FestivalEvent | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const day = days.find((item) => item.id === dayId)!;
  const visibleEvents = events.filter((event) => {
    const matchesFilter = filter === "All" || event.category === filter;
    const search = query.trim().toLocaleLowerCase();
    return (
      matchesFilter &&
      `${event.name} ${event.label} ${event.category} ${event.description}`
        .toLocaleLowerCase()
        .includes(search)
    );
  });

  useEffect(() => {
    const onPopState = () => {
      const value = new URLSearchParams(window.location.search).get("day");
      setDayId(isDayId(value) ? value : defaultDay);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  function chooseDay(next: DayId) {
    setDayId(next);
    const url = new URL(window.location.href);
    url.searchParams.set("day", next);
    window.history.pushState(null, "", url);
  }

  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <FeaturedStage
          day={day}
          paused={selected !== null}
          onDayChange={chooseDay}
          onOpen={setSelected}
        />
        <EventsLineup
          visibleEvents={visibleEvents}
          filter={filter}
          query={query}
          onFilterChange={setFilter}
          onQueryChange={setQuery}
          onSelect={setSelected}
        />
        <EventDialog selected={selected} dialogRef={dialogRef} onDismiss={() => setSelected(null)} />
      </main>
      <LazyFooter />
    </>
  );
}
