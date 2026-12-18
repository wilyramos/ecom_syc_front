
"use client";

import { createPortal } from "react-dom";
import ChristmasCanvas from "./ChristmasCanvas";
import ChristmasGift from "./ChristmasGift";
import ChristmasToggle from "./ChristmasToggle";
import { useChristmasSettings } from "./useChristmasSettings";

export default function ChristmasExperience() {
  const { ready, enabled, toggle } = useChristmasSettings();

  if (!ready || typeof document === "undefined") return null;

  return createPortal(
    <>
      {enabled && <ChristmasCanvas />}

      <div className="xmas-dock">
        {enabled && <ChristmasGift />}

        <ChristmasToggle
          enabled={enabled}
          onToggle={toggle}
        />
      </div>
    </>,
    document.body
  );
}
