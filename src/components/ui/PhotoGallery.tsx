import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { SitePhoto } from "@/data/media";
import { useLanguage } from "@/context/LanguageContext";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

interface PhotoGalleryProps {
  photos: SitePhoto[];
  /** Tailwind grid classes for the thumbnail layout */
  gridClassName?: string;
  /** Tailwind aspect class for each thumbnail */
  aspectClassName?: string;
  /** `sizes` hint for thumbnails */
  sizes?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Thumbnail grid that opens a full-screen lightbox.
 * Keyboard: ←/→ to browse (reading-direction aware), Esc to close.
 * Focus returns to the thumbnail that opened it.
 */
export function PhotoGallery({
  photos,
  gridClassName = "grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4",
  aspectClassName = "aspect-[3/4]",
  sizes = "(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw",
}: PhotoGalleryProps) {
  const { t, locale, isRtl } = useLanguage();
  const g = t.gallery;
  const [open, setOpen] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setOpen((current) => {
      if (current !== null) triggers.current[current]?.focus();
      return null;
    });
  }, []);
  const step = useCallback(
    (dir: number) => setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // "Next" follows reading direction: → in English, ← in Arabic
      if (e.key === "ArrowRight") step(isRtl ? -1 : 1);
      if (e.key === "ArrowLeft") step(isRtl ? 1 : -1);
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step, isRtl]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <ul className={gridClassName}>
        {photos.map((p, i) => (
          <li key={p.src}>
            <button
              ref={(el) => {
                triggers.current[i] = el;
              }}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`${g.open}: ${p.alt[locale]}`}
              className={`group relative block w-full ${aspectClassName} overflow-hidden rounded-2xl bg-primary/5 shadow-sm ring-1 ring-outline-variant/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed`}
            >
              <Image
                src={p.src}
                alt={p.alt[locale]}
                fill
                sizes={sizes}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a1040]/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <MaterialIcon
                name="zoom_in"
                className="pointer-events-none absolute bottom-3 end-3 text-2xl text-surface-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {current && open !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.alt[locale]}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#140820]/92 backdrop-blur-sm p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <motion.figure
              key={current.src}
              className="relative flex max-h-full max-w-5xl flex-col items-center"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={current.alt[locale]}
                width={current.width}
                height={current.height}
                sizes="(min-width: 1024px) 60vw, 92vw"
                className="h-auto max-h-[78vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-center text-sm text-surface-white/85">
                {current.alt[locale]}
                <span className="ms-3 text-surface-white/50" dir="ltr">
                  {open + 1} / {photos.length}
                </span>
              </figcaption>
            </motion.figure>

            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={g.close}
              className="absolute top-4 end-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-white/10 text-surface-white transition-colors hover:bg-surface-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed"
            >
              <MaterialIcon name="close" className="text-2xl" />
            </button>
            {photos.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label={g.previous}
                  className="absolute start-2 md:start-6 top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-white/10 text-surface-white transition-colors hover:bg-surface-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed"
                >
                  <MaterialIcon name={isRtl ? "chevron_right" : "chevron_left"} className="text-3xl" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label={g.next}
                  className="absolute end-2 md:end-6 top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-white/10 text-surface-white transition-colors hover:bg-surface-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed"
                >
                  <MaterialIcon name={isRtl ? "chevron_left" : "chevron_right"} className="text-3xl" />
                </button>
              </>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
