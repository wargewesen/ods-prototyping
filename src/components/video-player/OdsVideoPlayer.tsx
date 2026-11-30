import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { OdsButton } from '../button';
import './OdsVideoPlayer.css';

/**
 * ODS Video Player – Figma: "✅ Video Player" › ODS Video Player (70144:8649)
 * Poster / `<video>` with a close button and a gradient control panel
 * (the Figma-only "ODS Web Video Player Controls": time, progress bar, play, sound,
 * download, captions, cast, maximize). With `src` the controls drive the real video.
 */
export interface OdsVideoPlayerProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Show Close Button" */
  showCloseButton?: boolean;
  /** Figma "Show Control Panel" */
  showControlPanel?: boolean;
  /** Video source; without it the player shows the poster only */
  src?: string;
  /** Poster image */
  poster?: string;
  /** Accessible name */
  label?: string;
  /** Controls "Show Time" */
  showTime?: boolean;
  /** Controls "Show Progress bar" */
  showProgressBar?: boolean;
  /** Controls "Show Controls" */
  showControls?: boolean;
  /** Controls "Show Left Controls" */
  showLeftControls?: boolean;
  /** Controls "Show Right Controls" */
  showRightControls?: boolean;
  /** Controls "Show Download" */
  showDownload?: boolean;
  /** Controls "Show Captions" */
  showCaptions?: boolean;
  /** Controls "Show Cast" */
  showCast?: boolean;
  /** Controls "Show Maximize/Minimize" */
  showMaximizeMinimize?: boolean;
  /** Controls "Time" text when no video is loaded */
  time?: ReactNode;
  /** Progress 0–100 when no video is loaded */
  progress?: number;
  onClose?: () => void;
  onDownload?: () => void;
  onCast?: () => void;
}

const fmt = (s: number) => {
  if (!Number.isFinite(s)) return '0:00';
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = Math.floor(s % 60);
  return `${h ? `${h}:${String(m).padStart(2, '0')}` : m}:${String(sec).padStart(2, '0')}`;
};

export function OdsVideoPlayer({
  showCloseButton = true, showControlPanel = true, src, poster, label = 'Video player',
  showTime = true, showProgressBar = true, showControls = true, showLeftControls = true, showRightControls = true,
  showDownload = true, showCaptions = true, showCast = true, showMaximizeMinimize = true,
  time = '47:38 / 1:52:32', progress = 42, onClose, onDownload, onCast, className, ...rest
}: OdsVideoPlayerProps) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState(false);
  const [t, setT] = useState({ cur: 0, dur: 0 });

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const tracks = Array.from(v.textTracks);
    tracks.forEach((tr) => { tr.mode = captions ? 'showing' : 'hidden'; });
  }, [captions]);

  const pct = src ? (t.dur ? (t.cur / t.dur) * 100 : 0) : Math.max(0, Math.min(100, progress));
  const togglePlay = () => {
    const v = video.current;
    if (!v) return setPlaying(!playing);
    if (v.paused) void v.play(); else v.pause();
  };
  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = video.current;
    if (!v || !t.dur) return;
    const r = e.currentTarget.getBoundingClientRect();
    v.currentTime = ((e.clientX - r.left) / r.width) * t.dur;
  };
  const fullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void root.current?.requestFullscreen?.();
  };

  return (
    <div ref={root} role="region" aria-label={label} className={['ods-video-player', className].filter(Boolean).join(' ')} {...rest}>
      {src ? (
        <video
          ref={video}
          className="ods-video-player__media"
          src={src}
          poster={poster}
          muted={muted}
          playsInline
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setT({ cur: e.currentTarget.currentTime, dur: e.currentTarget.duration })}
          onLoadedMetadata={(e) => setT({ cur: 0, dur: e.currentTarget.duration })}
        />
      ) : poster ? (
        <img className="ods-video-player__media" src={poster} alt="" />
      ) : (
        <span className="ods-video-player__media ods-video-player__media--empty" />
      )}

      {showCloseButton ? (
        <span className="ods-video-player__close" data-ods-scheme="inverted">
          <OdsButton variant="ghost" size="large" buttonType="icon-only" buttonIcon="close" aria-label="Close video" onClick={onClose} />
        </span>
      ) : null}

      {showControlPanel ? (
        <div className="ods-video-player__controls">
          {showTime ? <div className="ods-video-player__info"><span className="ods-video-player__time">{src ? `${fmt(t.cur)} / ${fmt(t.dur)}` : time}</span></div> : null}
          {showProgressBar ? (
            <div
              className="ods-video-player__progress"
              role="slider"
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pct)}
              tabIndex={src ? 0 : -1}
              onClick={seek}
              onKeyDown={(e) => {
                const v = video.current;
                if (!v) return;
                if (e.key === 'ArrowRight') v.currentTime += 5;
                if (e.key === 'ArrowLeft') v.currentTime -= 5;
              }}
            >
              <span className="ods-video-player__progress-fill" style={{ width: `${pct}%` }} />
            </div>
          ) : null}
          {showControls ? (
            <div className="ods-video-player__panel" data-ods-scheme="inverted">
              {showLeftControls ? (
                <span className="ods-video-player__group">
                  <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon={playing ? "pause" : "play"} aria-label={playing ? "Pause" : "Play"} onClick={togglePlay} />
                  <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="sound-on" aria-label={muted ? 'Unmute' : 'Mute'} aria-pressed={muted} onClick={() => setMuted(!muted)} />
                </span>
              ) : <span />}
              {showRightControls ? (
                <span className="ods-video-player__group">
                  {showDownload ? <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="download" aria-label="Download" onClick={onDownload} /> : null}
                  {showCaptions ? <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="captions" aria-label="Captions" aria-pressed={captions} onClick={() => setCaptions(!captions)} /> : null}
                  {showCast ? <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="cast" aria-label="Cast" onClick={onCast} /> : null}
                  {showMaximizeMinimize ? <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="maximize-screen" aria-label="Full screen" onClick={fullscreen} /> : null}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
