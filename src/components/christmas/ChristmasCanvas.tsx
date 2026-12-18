
"use client";

import { useEffect, useRef } from "react";

export default function ChristmasCanvas() {
  const backRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    let scene: { start(): void; destroy(): void } | null = null;

    async function boot() {
      try {
        const { ChristmasScene } = await import("./scene");

        if (
          cancelled ||
          !backRef.current ||
          !frontRef.current
        ) {
          return;
        }

        scene = new ChristmasScene(
          backRef.current,
          frontRef.current
        );

        scene.start();
      } catch (error) {
        console.error(
          "[Christmas] Error al iniciar las animaciones:",
          error
        );
      }
    }

    void boot();

    return () => {
      cancelled = true;
      scene?.destroy();
      scene = null;
    };
  }, []);

  return (
    <>
      <canvas
        ref={backRef}
        aria-hidden="true"
        className="xmas-canvas xmas-canvas--back"
      />

      <canvas
        ref={frontRef}
        aria-hidden="true"
        className="xmas-canvas xmas-canvas--front"
      />
    </>
  );
}
