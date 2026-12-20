import Image from "next/image";
import { useRef, useState } from "react";
import { officeTourVideo } from "@/data/media";
import { useLanguage } from "@/context/LanguageContext";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

/**
 * Vertical office-tour video in a phone-style frame.
 * Nothing is downloaded until the visitor presses play (preload="none"),
 * so the ~15 MB file never slows the page down. Plays with sound + controls.
 */
export function OfficeTourVideo({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  const v = t.about.office;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    // Start inside the click handler so browsers allow playback with sound
    void videoRef.current?.play();
  };

  return (
    <div
      className={`relative mx-auto w-full max-w-[340px] rounded-[2.25rem] bg-[#1b0b2b] p-2.5 shadow-2xl ring-1 ring-surface-white/10 ${className}`}
    >
      <div className="relative overflow-hidden rounded-[1.8rem] bg-black" style={{ aspectRatio: `${officeTourVideo.width} / ${officeTourVideo.height}` }}>
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={officeTourVideo.src}
          preload="none"
          playsInline
          controls={started}
          aria-label={v.videoLabel}
          onEnded={() => setStarted(false)}
        />

        {!started ? (
          <button
            type="button"
            onClick={play}
            aria-label={v.playVideo}
            className="group absolute inset-0 flex flex-col items-center justify-end gap-3 pb-10 text-surface-white focus-visible:outline-none"
          >
            <Image
              src={officeTourVideo.poster}
              alt=""
              fill
              sizes="340px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#2a1040]/90 via-[#2a1040]/20 to-transparent" />
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-secondary-fixed text-on-secondary-fixed shadow-[0_0_0_10px_rgba(255,145,0,0.25)] transition-transform duration-300 group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-surface-white">
              <MaterialIcon name="play_arrow" className="text-5xl" />
            </span>
            <span className="relative text-sm font-semibold tracking-wide">{v.playVideo}</span>
            <span className="relative text-xs text-surface-white/70" dir="ltr">
              0:56
            </span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
