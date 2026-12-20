import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  cairoBookFair2027 as event,
  googleCalendarUrl,
  youtubeEmbedUrl,
  youtubeWatchUrl,
} from "@/data/events";
import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui/Container";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

const EASE = [0.22, 1, 0.36, 1] as const;
const TEAL = "#2ec4b6";

/**
 * Wide announcement band above the publications: Cairo International Book Fair 2027.
 * Mirrors the official poster palette (deep navy + teal) so it reads as a special event,
 * while the buttons follow the site's own style.
 *
 * - Desktop shows the wide poster, phones the portrait one (only one is downloaded).
 * - The YouTube player loads only after the visitor presses play (privacy-enhanced domain).
 * - After the event ends the badge switches from "Upcoming" to "Held" automatically.
 */
export function BookFairAnnouncement() {
  const { t, locale } = useLanguage();
  const b = t.expertisePage.bookFair;
  const [isPast, setIsPast] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Client-only check so the static HTML never mismatches during hydration
  useEffect(() => {
    setIsPast(Date.now() > new Date(event.end).getTime());
  }, []);

  const closeVideo = useCallback(() => {
    setVideoOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!videoOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeVideo();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [videoOpen, closeVideo]);

  const calendarUrl = googleCalendarUrl({
    title: b.calendarTitle,
    details: `${b.calendarDetails}\n${youtubeWatchUrl(event.youtubeId)}`,
    location: `${b.venue} — ${b.hall}`,
    start: event.start,
    end: event.end,
  });

  const secondaryBtn =
    "inline-flex items-center justify-center gap-2 rounded-lg border border-surface-white/25 bg-surface-white/5 px-4 py-2.5 text-sm font-semibold text-surface-white transition-all duration-300 hover:border-[#2ec4b6]/70 hover:bg-surface-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ec4b6]";

  return (
    <section className="pt-section-gap bg-background" aria-labelledby="book-fair-title">
      <Container>
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden rounded-[2rem] text-surface-white shadow-2xl ring-1 ring-surface-white/10"
          style={{ background: "linear-gradient(135deg, #0b1626 0%, #0f2536 45%, #10343f 100%)" }}
        >
          {/* Stadium-light glow + teal accents */}
          <div className="pointer-events-none absolute -top-32 -start-24 h-80 w-80 rounded-full bg-[#2ec4b6]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -end-16 h-96 w-96 rounded-full bg-primary/40 blur-3xl" />
          <span
            className="pointer-events-none absolute inset-x-0 top-0 h-1"
            style={{ background: `linear-gradient(90deg, transparent, ${TEAL}, #ff9100, ${TEAL}, transparent)` }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-5 sm:p-8 lg:p-12 items-center">
            {/* Poster — opens the official video */}
            <div className="lg:col-span-6 lg:order-2">
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setVideoOpen(true)}
                aria-label={b.watchVideo}
                className="group relative block w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-surface-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ec4b6]"
              >
                {/* Portrait poster on phones/tablets, wide poster on desktop */}
                <Image
                  src={event.posters.portrait.src}
                  alt={b.posterAlt}
                  width={event.posters.portrait.width}
                  height={event.posters.portrait.height}
                  loading="lazy"
                  sizes="(min-width: 640px) 80vw, 92vw"
                  className="lg:hidden w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <Image
                  src={event.posters.wide.src}
                  alt={b.posterAlt}
                  width={event.posters.wide.width}
                  height={event.posters.wide.height}
                  loading="lazy"
                  sizes="(min-width: 1280px) 600px, 46vw"
                  className="hidden lg:block w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <span className="pointer-events-none absolute inset-0 bg-[#0b1626]/0 transition-colors duration-300 group-hover:bg-[#0b1626]/35" />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span
                    className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full text-[#0b1626] shadow-[0_0_0_10px_rgba(46,196,182,0.25)] transition-transform duration-300 group-hover:scale-110"
                    style={{ background: TEAL }}
                  >
                    <MaterialIcon name="play_arrow" className="text-4xl md:text-5xl" />
                  </span>
                </span>
              </button>
            </div>

            {/* Details */}
            <div className="lg:col-span-6 lg:order-1">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e85d4a] px-3 py-1 text-xs font-bold uppercase tracking-wide">
                  <MaterialIcon name="campaign" className="text-sm" />
                  {b.badge}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
                  style={{ borderColor: `${TEAL}80`, color: TEAL }}
                >
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    {!isPast ? (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ background: TEAL }} />
                    ) : null}
                    <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: TEAL }} />
                  </span>
                  {isPast ? b.past : b.upcoming}
                </span>
              </div>

              <p className="mb-2 text-sm font-semibold tracking-wide" style={{ color: TEAL }}>
                {b.eyebrow}
              </p>
              <h2 id="book-fair-title" className="font-headline-lg text-headline-md md:text-headline-lg leading-tight mb-4">
                {b.title}
              </h2>
              <p className="text-sm md:text-base leading-relaxed text-surface-white/80 mb-6">{b.description}</p>

              {/* Date tile + time/place */}
              <div className="flex overflow-hidden rounded-2xl ring-1 ring-surface-white/10 bg-surface-white/[0.04] mb-5">
                <div
                  className="flex w-24 sm:w-28 shrink-0 flex-col items-center justify-center py-4 text-[#0b1626]"
                  style={{ background: `linear-gradient(160deg, ${TEAL}, #1a9e94)` }}
                >
                  <span className="text-xs font-bold">{b.weekday}</span>
                  <span className="font-display-hero text-4xl leading-none my-1" dir="ltr">
                    {b.day}
                  </span>
                  <span className="text-[11px] font-semibold">{b.monthYear}</span>
                </div>
                <ul className="flex-1 space-y-2.5 p-4 text-sm">
                  <li className="flex items-start gap-2.5">
                    <MaterialIcon name="schedule" className="mt-0.5 text-lg shrink-0 text-[#2ec4b6]" />
                    <span>{b.time}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MaterialIcon name="location_on" className="mt-0.5 text-lg shrink-0 text-[#2ec4b6]" />
                    <span>
                      {b.venue}
                      <span className="block font-semibold text-surface-white" dir="auto">
                        {b.hall}
                      </span>
                    </span>
                  </li>
                </ul>
              </div>

              <p className="mb-1 text-sm text-surface-white/85">
                <span className="text-surface-white/55">{b.authorsLabel}: </span>
                {b.authors}
              </p>
              <p className="mb-7 text-xs md:text-sm leading-relaxed text-surface-white/60">{b.sponsor}</p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-secondary-fixed px-5 py-2.5 text-sm font-bold text-on-secondary-fixed shadow-lg transition-all duration-300 hover:brightness-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-white"
                >
                  <MaterialIcon name="smart_display" className="text-lg" />
                  {b.watchVideo}
                </button>
                {!isPast ? (
                  <a href={calendarUrl} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
                    <MaterialIcon name="event" className="text-lg" />
                    {b.addToCalendar}
                  </a>
                ) : null}
                <a href={event.mapsUrl} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
                  <MaterialIcon name="directions" className="text-lg" />
                  {b.directions}
                </a>
                <a href={event.bookUrl} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
                  <MaterialIcon name="menu_book" className="text-lg" />
                  {b.aboutBook}
                </a>
                <a href={event.foundationUrl} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
                  <MaterialIcon name="language" className="text-lg" />
                  {b.foundationSite}
                </a>
              </div>
            </div>
          </div>
        </motion.article>
      </Container>

      {/* Video dialog — iframe mounts only when opened */}
      <AnimatePresence>
        {videoOpen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={b.watchVideo}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07101b]/90 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeVideo}
          >
            <motion.div
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-2xl"
              style={{ aspectRatio: "16 / 9" }}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={youtubeEmbedUrl(event.youtubeId)}
                title={b.title}
                className="absolute inset-0 h-full w-full border-0"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                lang={locale}
              />
            </motion.div>
            <button
              ref={closeRef}
              type="button"
              onClick={closeVideo}
              aria-label={b.closeVideo}
              className="absolute top-4 end-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-white/10 text-surface-white transition-colors hover:bg-surface-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ec4b6]"
            >
              <MaterialIcon name="close" className="text-2xl" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
