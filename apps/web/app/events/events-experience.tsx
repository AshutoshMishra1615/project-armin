"use client";

import { useEffect, useRef, useState } from "react";
import { EventDialog } from "./components/event-dialog";
import { FeaturedStage } from "./components/featured-stage";
import { days, defaultDay, isDayId } from "./events-data";
import type { DayId, FestivalEvent } from "./events-data";
import styles from "./components/events-experience.module.css";
import { SiteNav } from "../../components/site-nav";
import { LazyFooter } from "../../components/footer/LazyFooter";

export function EventsExperience({ initialDay }: { initialDay: DayId }) {
  const [dayId, setDayId] = useState(initialDay);
  const [selected, setSelected] = useState<FestivalEvent | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const day = days.find((item) => item.id === dayId)!;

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
      <header className="pointer-events-none fixed left-0 right-0 top-0 z-40 py-[min(1rem,1vw)] wide:[--center-u:min(100vw/937,100svh/462)] phone:pt-[max(1rem,env(safe-area-inset-top))] phone:pb-4">
        <SiteNav page="events" />
      </header>
      <main className={styles.page}>
        <FeaturedStage
          day={day}
          paused={selected !== null}
          onDayChange={chooseDay}
          onOpen={setSelected}
        />
        <EventDialog
          selected={selected}
          dialogRef={dialogRef}
          onDismiss={() => setSelected(null)}
        />
      </main>
      <LazyFooter />
    </>
  );
}
