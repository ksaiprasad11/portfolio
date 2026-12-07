import { useRef, useState, useEffect } from 'react';
import { Play, Pause, Maximize2, X } from 'lucide-react';

function formatTimestamp(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * ProjectShowcaseVideo renders an auto-playing, looping project demo video
 * with smooth rounded edges, centered hover play/pause, and an expandable lightbox view
 * with an interactive timestamp scrubber when enlarged.
 */
export default function ProjectShowcaseVideo({ src, label }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!isExpanded) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExpanded]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (e) => {
    const nextTime = parseFloat(e.target.value);
    const video = videoRef.current;
    if (video) {
      video.currentTime = nextTime;
    }
    setCurrentTime(nextTime);
  };

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      {isExpanded && (
        <div
          className="project-video-backdrop"
          onClick={() => setIsExpanded(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`project-video-card ${!isPlaying ? 'is-paused' : ''} ${isExpanded ? 'is-expanded' : ''}`}
        onClick={togglePlayback}
        role="button"
        tabIndex={0}
        aria-label={`${label} video — ${isPlaying ? 'Pause' : 'Play'}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            togglePlayback();
          }
        }}
      >
        <video
          ref={videoRef}
          className="project-video-el"
          src={src}
          autoPlay
          muted
          loop
          playsInline
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        />

        <div className="project-video-overlay">
          <button
            type="button"
            className="project-video-expand-btn"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded((prev) => !prev);
            }}
            title={isExpanded ? 'Exit enlarged view' : 'Enlarge video'}
            aria-label={isExpanded ? 'Cancel enlarged view' : 'Enlarge video'}
          >
            {isExpanded ? <X size={16} /> : <Maximize2 size={14} />}
          </button>

          <span className="project-video-toggle" aria-hidden="true">
            {isPlaying ? <Pause size={22} /> : <Play size={22} />}
          </span>

          {isExpanded && (
            <div
              className="project-video-scrubber"
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
            >
              <input
                type="range"
                className="project-video-range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                style={{ '--progress': `${progressPct}%` }}
                aria-label="Seek video timestamp"
              />
              <span className="project-video-time">
                {formatTimestamp(currentTime)} / {formatTimestamp(duration)}
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
