export interface RadarPalette {
  id: string;
  name: string;
  surface: string;
  panel: string;
  panelStrong: string;
  line: string;
  text: string;
  muted: string;
  accent: string;
  accentSoft: string;
  glowA: string;
  glowB: string;
}

export const radarPalettes: RadarPalette[] = [
  {
    id: "night",
    name: "深空蓝",
    surface: "#08101f",
    panel: "rgba(10, 19, 38, 0.76)",
    panelStrong: "rgba(7, 14, 29, 0.92)",
    line: "rgba(103, 232, 249, 0.18)",
    text: "#e6f4ff",
    muted: "rgba(191, 219, 254, 0.72)",
    accent: "#67e8f9",
    accentSoft: "rgba(103, 232, 249, 0.12)",
    glowA: "rgba(34, 211, 238, 0.18)",
    glowB: "rgba(59, 130, 246, 0.16)",
  },
  {
    id: "mint",
    name: "雷达绿",
    surface: "#071812",
    panel: "rgba(8, 27, 22, 0.78)",
    panelStrong: "rgba(6, 20, 17, 0.92)",
    line: "rgba(52, 211, 153, 0.18)",
    text: "#d7fbe8",
    muted: "rgba(167, 243, 208, 0.7)",
    accent: "#34d399",
    accentSoft: "rgba(52, 211, 153, 0.12)",
    glowA: "rgba(16, 185, 129, 0.18)",
    glowB: "rgba(5, 150, 105, 0.18)",
  },
  {
    id: "amber",
    name: "信标橙",
    surface: "#18110a",
    panel: "rgba(35, 24, 16, 0.78)",
    panelStrong: "rgba(24, 16, 11, 0.92)",
    line: "rgba(251, 191, 36, 0.18)",
    text: "#fff1cf",
    muted: "rgba(253, 230, 138, 0.7)",
    accent: "#fbbf24",
    accentSoft: "rgba(251, 191, 36, 0.12)",
    glowA: "rgba(245, 158, 11, 0.18)",
    glowB: "rgba(217, 119, 6, 0.18)",
  },
];
