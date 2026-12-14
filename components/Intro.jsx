'use client';
import { useRef, useState } from 'react';

export default function Intro() {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => (video.current.paused ? video.current.play() : video.current.pause());
  return (
    <figure className="intro">
      <video ref={video} src="/video/intro.mp4" poster="/images/intro-poster.jpg" preload="none" playsInline
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onClick={toggle} />
      <button onClick={toggle}>{playing ? '❚❚  Pause' : '▶  Play my introduction'}</button>
    </figure>
  );
}
