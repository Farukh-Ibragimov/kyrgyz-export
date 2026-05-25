import clsx from 'clsx';
import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import styles from './NonSeekableVideo.module.scss';

type NonSeekableVideoProps = {
  src: string;
  className?: string;
  poster?: string;
  autoPlay?: boolean;
  muted?: boolean;
  playsInline?: boolean;
};

const formatTime = (time: number) => {
  if (!Number.isFinite(time)) return '0:00';

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, '0');

  return `${minutes}:${seconds}`;
};

export const NonSeekableVideo: React.FC<NonSeekableVideoProps> = ({
  src,
  className,
  poster,
  autoPlay = false,
  muted = false,
  playsInline = true,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(muted);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoPlay) return;

    video.play().catch(() => {
      setIsPlaying(false);
    });
  }, [autoPlay]);

  const togglePlay = () => {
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

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const enterFullscreen = () => {
    videoRef.current?.requestFullscreen?.();
  };

  const progress = duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0;

  return (
    <div className={clsx(styles.player, className)}>
      <video
        ref={videoRef}
        className={styles.video}
        src={src}
        poster={poster}
        preload='metadata'
        autoPlay={autoPlay}
        muted={muted}
        playsInline={playsInline}
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
      />
      <div className={styles.controls}>
        <button className={styles.button} type='button' onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <div className={styles.progress} aria-hidden='true'>
          <div className={styles.progressFill} style={{ '--progress': `${progress}%` } as React.CSSProperties} />
        </div>
        <span className={styles.time}>
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
        <button className={styles.button} type='button' onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <button className={styles.button} type='button' onClick={enterFullscreen} aria-label='Fullscreen'>
          <Maximize size={18} />
        </button>
      </div>
    </div>
  );
};
