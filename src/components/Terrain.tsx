"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@heroicons/react/24/solid";
import { mountTerrain } from "./terrainRenderer";
import styles from "@/app/home.module.css";

export default function Terrain() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<ReturnType<typeof mountTerrain>>(null);
  const [playing, setPlaying] = useState<boolean | null>(null);

  useEffect(() => {
    if (!canvas.current) return;
    const terrain = mountTerrain(canvas.current);
    if (!terrain) return;
    renderer.current = terrain;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const followPreference = () => setPlaying(!motion.matches);
    followPreference();
    motion.addEventListener("change", followPreference);
    return () => {
      motion.removeEventListener("change", followPreference);
      terrain.destroy();
      renderer.current = null;
    };
  }, []);

  useEffect(() => {
    if (playing !== null) renderer.current?.setPlaying(playing);
  }, [playing]);

  return (
    <>
      <div className={styles.terrain} aria-hidden="true">
        <canvas ref={canvas} />
      </div>
      {playing !== null && (
        <button
          type="button"
          className={styles.motion}
          aria-label={playing ? "Pause terrain animation" : "Play terrain animation"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
      )}
    </>
  );
}
