/**
 * Event announcements (text lives in translations under expertisePage.bookFair).
 * Times are Cairo local time; Egypt is UTC+2 in January (no daylight saving then).
 */

export const cairoBookFair2027 = {
  /** 21 January 2027, 6–7 PM Cairo time */
  start: "2027-01-21T18:00:00+02:00",
  end: "2027-01-21T19:00:00+02:00",
  posters: {
    wide: { src: "/images/events/cairo-book-fair-2027-wide.webp", width: 1920, height: 1080 },
    portrait: { src: "/images/events/cairo-book-fair-2027-portrait.webp", width: 1080, height: 1350 },
  },
  /** Official video on the foundation's YouTube channel */
  youtubeId: "nY8w7_x2Tmk",
  foundationUrl: "https://www.albatel-research.org/",
  bookUrl: "https://www.albatel-research.org/publications/corruption",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Egypt International Exhibition Center, New Cairo"),
} as const;

export const youtubeWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** Privacy-enhanced embed — no YouTube cookies until the visitor presses play */
export const youtubeEmbedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;

/** Google Calendar "add event" link (dates in UTC, basic format) */
export function googleCalendarUrl(opts: {
  title: string;
  details: string;
  location: string;
  start: string;
  end: string;
}) {
  const fmt = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: opts.title,
    details: opts.details,
    location: opts.location,
    dates: `${fmt(opts.start)}/${fmt(opts.end)}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
