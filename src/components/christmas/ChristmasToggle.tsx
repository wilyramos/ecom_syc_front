
"use client";

import { Snowflake } from "lucide-react";

interface Props {
  enabled: boolean;
  onToggle: () => void;
}

export default function ChristmasToggle({
  enabled,
  onToggle,
}: Props) {
  return (
    <button
      type="button"
      className="xmas-toggle"
      aria-pressed={enabled}
      aria-label={
        enabled
          ? "Desactivar animaciones navideñas"
          : "Activar animaciones navideñas"
      }
      title={
        enabled
          ? "Desactivar animaciones navideñas"
          : "Activar animaciones navideñas"
      }
      onClick={onToggle}
    >
      <Snowflake
        size={18}
        aria-hidden="true"
      />
    </button>
  );
}
