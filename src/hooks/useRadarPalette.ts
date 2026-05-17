import { useEffect, useMemo, useState } from "react";
import { radarPalettes } from "@/data/themes/radar-theme";

const STORAGE_KEY = "black-box-radar-palette";

export function useRadarPalette() {
  const [paletteId, setPaletteId] = useState<string>(() => {
    if (typeof window === "undefined") {
      return radarPalettes[0].id;
    }

    return localStorage.getItem(STORAGE_KEY) ?? radarPalettes[0].id;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, paletteId);
  }, [paletteId]);

  const palette = useMemo(
    () => radarPalettes.find((item) => item.id === paletteId) ?? radarPalettes[0],
    [paletteId],
  );

  return {
    palette,
    paletteId,
    setPaletteId,
    palettes: radarPalettes,
  };
}
