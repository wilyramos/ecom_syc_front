"use client";

import { useCallback, useEffect, useState } from "react";

export function useChristmasSettings() {
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    setReady(true);
  }, []);

  const toggle = useCallback(() => {
    setEnabled((previous) => !previous);
  }, []);

  return {
    ready,
    enabled,
    toggle,
  };
}