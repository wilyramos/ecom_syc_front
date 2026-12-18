"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BURST_EVENT } from "./events";

interface Props {
  title?: string;
  subtitle?: string;
  /** Opcional: enlace dentro de la sorpresa (por defecto no hay ninguno). */
  ctaHref?: string;
  ctaLabel?: string;
  autoCloseMs?: number;
}

export default function ChristmasGift({
  title = "Felices Fiestas",
  subtitle = "De parte de todo el equipo de S&C Mobile",
  ctaHref,
  ctaLabel,
  autoCloseMs = 9000,
}: Props) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  const onClick = () => {
    if (open) {
      close();
      return;
    }
    setOpen(true);
    const r = btnRef.current?.getBoundingClientRect();
    if (r) {
      window.dispatchEvent(
        new CustomEvent(BURST_EVENT, {
          detail: { x: r.left + r.width / 2, y: r.top + r.height * 0.35 },
        }),
      );
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        btnRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!cardRef.current?.contains(t) && !btnRef.current?.contains(t)) close();
    };
    const timer = window.setTimeout(close, autoCloseMs);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, close, autoCloseMs]);

  return (
    <div className="xmas-giftwrap">
      {open && (
        <div className="xmas-reveal">
          <div className="xmas-rays" aria-hidden="true" />
          <div ref={cardRef} role="status" className="xmas-card">
            <p className="xmas-card__title">{title}</p>
            <p className="xmas-card__text">{subtitle}</p>
            {ctaHref && ctaLabel && (
              <a href={ctaHref} className="xmas-card__cta">
                {ctaLabel}
              </a>
            )}
            <button type="button" className="xmas-card__close" onClick={close} aria-label="Cerrar">
              <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <button
        ref={btnRef}
        type="button"
        className="xmas-gift"
        data-open={open}
        aria-expanded={open}
        aria-label="Abrir regalo navideño"
        onClick={onClick}
      >
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="xmas-gBox" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#b3261e" />
              <stop offset="1" stopColor="#6f0f0c" />
            </linearGradient>
            <linearGradient id="xmas-gLid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c8362b" />
              <stop offset="1" stopColor="#8a1712" />
            </linearGradient>
            <linearGradient id="xmas-gRib" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#8a6418" />
              <stop offset="0.5" stopColor="#f6dd8f" />
              <stop offset="1" stopColor="#b98a2a" />
            </linearGradient>
            <linearGradient id="xmas-gShine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="xmas-gBeam" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#ffe9b0" stopOpacity="0.95" />
              <stop offset="1" stopColor="#ffe9b0" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="xmas-gLight">
              <stop offset="0" stopColor="#fff6d8" />
              <stop offset="1" stopColor="#ffd77a" stopOpacity="0" />
            </radialGradient>
          </defs>

          <path className="xmas-beam" d="M18 31 L26 2 H38 L46 31Z" fill="url(#xmas-gBeam)" />
          <rect x="11" y="31" width="42" height="28" rx="3" fill="url(#xmas-gBox)" />
          <rect x="29" y="31" width="6" height="28" fill="url(#xmas-gRib)" />
          <rect x="11" y="31" width="14" height="28" rx="3" fill="url(#xmas-gShine)" />
          <ellipse className="xmas-inner" cx="32" cy="31" rx="19" ry="5" fill="url(#xmas-gLight)" />

          <g className="xmas-lid">
            <rect x="8" y="22" width="48" height="10" rx="3" fill="url(#xmas-gLid)" />
            <rect x="29" y="22" width="6" height="10" fill="url(#xmas-gRib)" />
            <path
              d="M32 22 C24 10 14 14 22 21 C26 24 30 23 32 22Z"
              fill="url(#xmas-gRib)"
              stroke="#8a6418"
              strokeWidth="0.6"
            />
            <path
              d="M32 22 C40 10 50 14 42 21 C38 24 34 23 32 22Z"
              fill="url(#xmas-gRib)"
              stroke="#8a6418"
              strokeWidth="0.6"
            />
            <circle cx="32" cy="22" r="3" fill="#f6dd8f" stroke="#8a6418" strokeWidth="0.5" />
          </g>

          <path
            className="xmas-glint"
            d="M52 9 L53.4 13.6 L58 15 L53.4 16.4 L52 21 L50.6 16.4 L46 15 L50.6 13.6Z"
            fill="#fff3c4"
          />
        </svg>
      </button>
    </div>
  );
}