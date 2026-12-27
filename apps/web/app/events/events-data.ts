export type EventCategory =
  | "Theatre"
  | "Dance"
  | "Literary"
  | "Fashion"
  | "Performance";

export type FestivalEvent = {
  name: string;
  label: string;
  category: EventCategory;
  description: string;
  color: string;
  ink: "dark" | "light";
  artwork?: string;
  link?: { href: string; label: string };
};

const eventInformation = {
  href: "https://drive.google.com/drive/folders/1mhJPIqkhvivsAPsKli1a7xEq2tXqdt91",
  label: "Official event information",
};

export const events: FestivalEvent[] = [
  {
    name: "Lalkaar",
    label: "Street play",
    category: "Theatre",
    description:
      "A nukkad natak competition where teams use street theatre to bring real-life issues and social messages to the crowd.",
    color: "#e76832",
    ink: "dark",
    artwork: "/assets/events/lalkaar-artwork.png",
    link: eventInformation,
  },
  {
    name: "Spotlight",
    label: "Monoact",
    category: "Theatre",
    description:
      "One performer, one stage, one round. Bring drama, satire or a story of your own.",
    color: "#57409a",
    ink: "light",
    artwork: "/assets/events/spotlight-artwork.png",
    link: eventInformation,
  },
  {
    name: "Breakbeats",
    label: "Street dance",
    category: "Dance",
    description: "A 1 vs 1 Open Style and 3 vs 3 All Style street dance battle.",
    color: "#c22b60",
    ink: "light",
    artwork: "/assets/events/breakbeats-artwork.png",
    link: eventInformation,
  },
  {
    name: "Footloose",
    label: "Flagship dance",
    category: "Dance",
    description:
      "NITR’s flagship dance event welcomes solos, duets and full crews across dance styles.",
    color: "#007d70",
    ink: "light",
    artwork: "/assets/events/footloose-artwork.png",
    link: eventInformation,
  },
  {
    name: "MUN",
    label: "Model United Nations",
    category: "Literary",
    description:
      "Debate, negotiate and draft resolutions with delegates from across the country.",
    color: "#ffbd35",
    ink: "dark",
    artwork: "/assets/events/mun-artwork.png",
  },
  {
    name: "Fashionista",
    label: "Fashion",
    category: "Fashion",
    description:
      "Runway event from the Figma planning draft. Event details are pending.",
    color: "#d05e48",
    ink: "dark",
  },
  {
    name: "Open Mic",
    label: "Performance",
    category: "Performance",
    description:
      "Music, mimicry and stand-up from the Figma planning draft. Event details are pending.",
    color: "#5c478e",
    ink: "light",
  },
];

export const featuredEvents = [
  events[0]!,
  events[1]!,
  events[2]!,
  events[3]!,
  events[4]!,
];

export const filters = [
  "All",
  "Theatre",
  "Dance",
  "Literary",
  "Fashion",
  "Performance",
] as const;

export type Filter = (typeof filters)[number];

/**
 * The festival days. `look` is the visual treatment the featured stage uses
 * for that day (see featured-stage.module.css).
 */
export const days = [
  { id: "1", name: "Day 1", look: "gallery" },
  { id: "2", name: "Day 2", look: "stack" },
  { id: "3", name: "Day 3", look: "marquee" },
  { id: "4", name: "Day 4", look: "spiral" },
  { id: "5", name: "Day 5", look: "rang" },
] as const;

export type FestivalDay = (typeof days)[number];
export type DayId = FestivalDay["id"];

export const defaultDay: DayId = "1";

export function isDayId(value: string | null): value is DayId {
  return days.some((day) => day.id === value);
}
