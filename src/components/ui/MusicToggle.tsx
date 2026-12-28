"use client";

import { Volume2, VolumeX } from "lucide-react";

interface MusicToggleProps {
  playing: boolean;
  onToggle: () => void;
}

export function MusicToggle({ playing, onToggle }: MusicToggleProps) {
  return (
    <button
      type="button"
      className={`music-toggle${playing ? " is-playing" : ""}`}
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? "Pause background music" : "Play background music"}
    >
      {playing ? <Volume2 size={15} strokeWidth={1.6} /> : <VolumeX size={15} strokeWidth={1.6} />}
      <span>{playing ? "Music on" : "Music off"}</span>
    </button>
  );
}
