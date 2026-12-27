import type { CSSProperties } from "react";
import { days, featuredEvents } from "../events-data";
import type { DayId, FestivalDay, FestivalEvent } from "../events-data";
import { PosterCard } from "./poster-card";
import { frameCount, framePose, posterPose, spiralPath } from "./stage-motion";
import type { StageLook } from "./stage-motion";
import { useStageMotion } from "./use-stage-motion";
import styles from "./featured-stage.module.css";
import sharedStyles from "./events-shared.module.css";

type CustomProperties = CSSProperties & Record<`--${string}`, string | number>;

const count = featuredEvents.length;

/** The posters form a loop, repeated once so both sides are always filled. */
const slots = [0, 1].flatMap((copy) =>
  featuredEvents.map((event, index) => ({ event, slot: copy * count + index, duplicate: copy > 0 })),
);
const marqueeCopies = [0, 1, 2, 3, 4];
const frames = Array.from({ length: frameCount }, (_, frame) => ({
  frame,
  style: framePose(frame, 0),
}));

/** Where each poster stands before the first animation frame. */
const openingPoses = Object.fromEntries(
  days.map(({ look }) => [
    look,
    slots.map(({ slot }) =>
      posterPose(look, slot < count ? slot : slot - slots.length, slot, false),
    ),
  ]),
) as Record<StageLook, ReturnType<typeof posterPose>[]>;

export function FeaturedStage({
  day,
  paused,
  onDayChange,
  onOpen,
}: {
  day: FestivalDay;
  paused: boolean;
  onDayChange: (day: DayId) => void;
  onOpen: (event: FestivalEvent) => void;
}) {
  const { look } = day;
  const {
    regionRef,
    stageRef,
    progressRef,
    activeIndex,
    compact,
    scrollToIndex,
    step,
    holdMarquee,
  } = useStageMotion({ look, count, slotCount: slots.length, paused });

  function chooseDay(next: DayId) {
    if (next === day.id) return;
    onDayChange(next);
    // Each day opens on its first poster.
    scrollToIndex(0, true);
  }

  return (
    <section
      ref={regionRef}
      className={styles.scrollRegion}
      style={{ "--steps": count - 1 } as CustomProperties}
      data-look={look}
      aria-label="Featured events"
    >
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.stageInner}>
          <div className={styles.heading}>
            <div>
              <p className={`${sharedStyles.eyebrow} ${look === "gallery" ? sharedStyles.darkEyebrow : ""}`}>
                <span lang="hi">कार्यक्रम</span> <span>/</span> NITRUTSAV ’26
              </p>
              <h1 className={styles.stageTitle}>{day.name}</h1>
            </div>
            <nav className={styles.dayNav} aria-label="Festival days">
              {days.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => chooseDay(item.id)}
                  aria-pressed={item.id === day.id}
                >
                  {item.name}
                </button>
              ))}
            </nav>
          </div>

          {look === "marquee" ? (
            <div
              key={look}
              className={styles.marquee}
              role="group"
              aria-label="Featured event posters"
              data-gallery
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") holdMarquee({ hover: true });
              }}
              onPointerLeave={() => holdMarquee({ hover: false })}
              onBlur={() => holdMarquee({ focus: null })}
              onFocus={(event) => {
                if (!event.target.matches(":focus-visible")) return;
                const siblings = event.target.parentElement?.children ?? [];
                const focus = [...siblings].indexOf(event.target);
                if (focus < count) holdMarquee({ focus });
              }}
            >
              {[0, 1].map((row) => (
                <div className={styles.marqueeViewport} key={row}>
                  <div className={styles.marqueeTrack} data-row={row} data-copies={marqueeCopies.length}>
                    {marqueeCopies.flatMap((copy) =>
                      featuredEvents.map((event) => (
                        <PosterCard
                          key={`${copy}-${event.name}`}
                          event={event}
                          onOpen={onOpen}
                          variant={row === 0 ? "marquee" : "marquee-reverse"}
                          duplicate={row === 1 || copy > 0}
                        />
                      )),
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              key={look}
              className={styles.gallery}
              role="group"
              aria-label="Featured event posters"
              data-gallery
              onFocus={(event) => {
                // Tabbing to a poster brings it to centre stage.
                const slot = Number(event.target.dataset.slot);
                if (slot < count && event.target.matches(":focus-visible")) scrollToIndex(slot);
              }}
            >
              {look === "spiral" && (
                <svg
                  className={styles.spiral}
                  viewBox="-50 -50 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d={spiralPath(compact, 90)} />
                  <path d={spiralPath(compact)} />
                </svg>
              )}
              {look === "rang" && (
                <div className={styles.tunnel} aria-hidden="true">
                  {frames.map(({ frame, style }) => (
                    <i key={frame} data-frame={frame} style={style} />
                  ))}
                </div>
              )}
              {(look === "gallery" || look === "stack") && (
                <div className={styles.ornament} aria-hidden="true" />
              )}
              {slots.map(({ event, slot, duplicate }) => (
                <PosterCard
                  key={slot}
                  event={event}
                  onOpen={onOpen}
                  className={styles.galleryPoster}
                  style={openingPoses[look][slot]}
                  slot={slot}
                  duplicate={duplicate}
                />
              ))}
            </div>
          )}

          <div className={styles.controls}>
            <div className={styles.arrows}>
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={activeIndex === 0}
                aria-label="Previous event"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={activeIndex === count - 1}
                aria-label="Next event"
              >
                →
              </button>
            </div>
            <div className={styles.progress} aria-hidden="true">
              <span ref={progressRef} style={{ transform: `scaleX(${1 / count})` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
