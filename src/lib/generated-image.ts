export type GeneratedImageSize =
  | "square_hd"
  | "square"
  | "portrait_4_3"
  | "portrait_16_9"
  | "landscape_4_3"
  | "landscape_16_9";

type Palette = {
  bg: string;
  panel: string;
  accent: string;
  accentSoft: string;
  text: string;
  muted: string;
};

type SceneKind =
  | "cockpit"
  | "weather"
  | "maintenance"
  | "wreckage"
  | "approach"
  | "archive"
  | "investigation"
  | "automation"
  | "runway"
  | "timeline"
  | "default";

function getCanvasSize(imageSize: GeneratedImageSize) {
  switch (imageSize) {
    case "square_hd":
    case "square":
      return { width: 1200, height: 1200 };
    case "portrait_4_3":
      return { width: 1200, height: 1600 };
    case "portrait_16_9":
      return { width: 1080, height: 1920 };
    case "landscape_4_3":
      return { width: 1600, height: 1200 };
    case "landscape_16_9":
    default:
      return { width: 1600, height: 900 };
  }
}

function inferSceneKind(prompt: string): SceneKind {
  const lower = prompt.toLowerCase();

  if (lower.includes("cockpit")) return "cockpit";
  if (lower.includes("weather") || lower.includes("meteorological") || lower.includes("cloud")) return "weather";
  if (lower.includes("maintenance") || lower.includes("logbook") || lower.includes("component tag")) return "maintenance";
  if (lower.includes("wreckage") || lower.includes("linkage") || lower.includes("forensic table")) return "wreckage";
  if (lower.includes("runway") || lower.includes("threshold") || lower.includes("tire marks")) return "runway";
  if (lower.includes("approach") || lower.includes("flight path") || lower.includes("corridor")) return "approach";
  if (lower.includes("archive") || lower.includes("case file") || lower.includes("documents")) return "archive";
  if (lower.includes("automation") || lower.includes("autopilot") || lower.includes("avionics")) return "automation";
  if (lower.includes("progression") || lower.includes("sequence") || lower.includes("timeline")) return "timeline";
  if (lower.includes("investigation board") || lower.includes("command room") || lower.includes("analysis room")) return "investigation";
  return "default";
}

function getPalette(kind: SceneKind): Palette {
  const palettes: Record<SceneKind, Palette> = {
    cockpit: {
      bg: "#07121f",
      panel: "#0f2236",
      accent: "#45d0ff",
      accentSoft: "#143b56",
      text: "#eaf6ff",
      muted: "#9bbbd1",
    },
    weather: {
      bg: "#0b1624",
      panel: "#132438",
      accent: "#73e0ff",
      accentSoft: "#17384e",
      text: "#edf7ff",
      muted: "#99b9d2",
    },
    maintenance: {
      bg: "#101724",
      panel: "#1a2638",
      accent: "#ffbf66",
      accentSoft: "#4a3820",
      text: "#fff7ea",
      muted: "#cfbeaa",
    },
    wreckage: {
      bg: "#12161f",
      panel: "#232c38",
      accent: "#ff8d6b",
      accentSoft: "#4b2c26",
      text: "#fff1ec",
      muted: "#ccb1a8",
    },
    approach: {
      bg: "#071520",
      panel: "#132939",
      accent: "#59f3b0",
      accentSoft: "#11392e",
      text: "#ebfff8",
      muted: "#9ecdbd",
    },
    archive: {
      bg: "#111723",
      panel: "#1b2433",
      accent: "#b9c8ff",
      accentSoft: "#2b3554",
      text: "#f2f5ff",
      muted: "#acb7d8",
    },
    investigation: {
      bg: "#08131f",
      panel: "#12263a",
      accent: "#57d5ff",
      accentSoft: "#16384e",
      text: "#eaf8ff",
      muted: "#9fbed5",
    },
    automation: {
      bg: "#09111d",
      panel: "#132033",
      accent: "#77f2c7",
      accentSoft: "#173a32",
      text: "#effff9",
      muted: "#a3d2c2",
    },
    runway: {
      bg: "#0b1220",
      panel: "#152135",
      accent: "#ffd166",
      accentSoft: "#493d1f",
      text: "#fff8e7",
      muted: "#d0c29c",
    },
    timeline: {
      bg: "#0a1420",
      panel: "#15283d",
      accent: "#8cc8ff",
      accentSoft: "#1d3d5a",
      text: "#eff7ff",
      muted: "#abc0d8",
    },
    default: {
      bg: "#0b1320",
      panel: "#142437",
      accent: "#62d4ff",
      accentSoft: "#1c3a54",
      text: "#eef8ff",
      muted: "#a6bdd2",
    },
  };

  return palettes[kind];
}

function buildLabel(prompt: string, kind: SceneKind) {
  const labels: Record<SceneKind, { title: string; subtitle: string }> = {
    cockpit: { title: "CVR / COCKPIT", subtitle: "进近阶段驾驶舱状态示意" },
    weather: { title: "WEATHER DOSSIER", subtitle: "天气、云底与能见度资料" },
    maintenance: { title: "MAINTENANCE RECORD", subtitle: "维修单据与部件匹配检查" },
    wreckage: { title: "WRECKAGE INSPECTION", subtitle: "残骸检查与结构痕迹比对" },
    approach: { title: "APPROACH PATH", subtitle: "进近阶段轨迹与姿态示意" },
    archive: { title: "CASE ARCHIVE", subtitle: "案件卷宗与线索整理视图" },
    investigation: { title: "INVESTIGATION ROOM", subtitle: "调查板与证据汇总视图" },
    automation: { title: "AUTOMATION TRACE", subtitle: "模式变化与监控链路示意" },
    runway: { title: "RUNWAY EVIDENCE", subtitle: "跑道与接地痕迹示意" },
    timeline: { title: "ACCIDENT TIMELINE", subtitle: "事故链过程与节点回放" },
    default: { title: "CASE VISUAL", subtitle: "事故调查辅助图示" },
  };

  const label = labels[kind];
  const shortPrompt = prompt.split(",")[0]?.trim() ?? "";
  return {
    title: label.title,
    subtitle: shortPrompt ? `${label.subtitle} / ${shortPrompt}` : label.subtitle,
  };
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildSceneShapes(kind: SceneKind, width: number, height: number, palette: Palette) {
  const commonGrid = `
    <g opacity="0.12" stroke="${palette.accent}" stroke-width="1">
      <path d="M0 ${height * 0.22}H${width}" />
      <path d="M0 ${height * 0.5}H${width}" />
      <path d="M0 ${height * 0.78}H${width}" />
      <path d="M${width * 0.2} 0V${height}" />
      <path d="M${width * 0.5} 0V${height}" />
      <path d="M${width * 0.8} 0V${height}" />
    </g>
  `;

  const sceneMap: Record<SceneKind, string> = {
    cockpit: `
      ${commonGrid}
      <rect x="${width * 0.08}" y="${height * 0.14}" width="${width * 0.84}" height="${height * 0.68}" rx="36" fill="${palette.panel}" stroke="${palette.accent}" stroke-width="3" />
      <rect x="${width * 0.16}" y="${height * 0.22}" width="${width * 0.68}" height="${height * 0.2}" rx="24" fill="${palette.accentSoft}" />
      <rect x="${width * 0.12}" y="${height * 0.5}" width="${width * 0.34}" height="${height * 0.22}" rx="20" fill="#07111a" stroke="${palette.accent}" />
      <rect x="${width * 0.54}" y="${height * 0.5}" width="${width * 0.34}" height="${height * 0.22}" rx="20" fill="#07111a" stroke="${palette.accent}" />
      <circle cx="${width * 0.29}" cy="${height * 0.61}" r="${height * 0.045}" fill="${palette.accent}" opacity="0.75" />
      <circle cx="${width * 0.71}" cy="${height * 0.61}" r="${height * 0.045}" fill="${palette.accent}" opacity="0.75" />
    `,
    weather: `
      ${commonGrid}
      <rect x="${width * 0.08}" y="${height * 0.14}" width="${width * 0.84}" height="${height * 0.72}" rx="30" fill="${palette.panel}" />
      <path d="M${width * 0.18} ${height * 0.58} C ${width * 0.28} ${height * 0.36}, ${width * 0.44} ${height * 0.34}, ${width * 0.56} ${height * 0.52}" fill="none" stroke="${palette.accent}" stroke-width="8" stroke-linecap="round" />
      <path d="M${width * 0.22} ${height * 0.32} C ${width * 0.25} ${height * 0.24}, ${width * 0.35} ${height * 0.24}, ${width * 0.38} ${height * 0.32}" fill="${palette.accentSoft}" />
      <path d="M${width * 0.48} ${height * 0.28} C ${width * 0.52} ${height * 0.18}, ${width * 0.63} ${height * 0.18}, ${width * 0.67} ${height * 0.28}" fill="${palette.accentSoft}" />
      <path d="M${width * 0.72} ${height * 0.34} C ${width * 0.76} ${height * 0.24}, ${width * 0.86} ${height * 0.24}, ${width * 0.9} ${height * 0.34}" fill="${palette.accentSoft}" />
      <g stroke="${palette.accent}" stroke-width="4" stroke-linecap="round" opacity="0.8">
        <path d="M${width * 0.22} ${height * 0.66} L${width * 0.3} ${height * 0.74}" />
        <path d="M${width * 0.44} ${height * 0.66} L${width * 0.52} ${height * 0.74}" />
        <path d="M${width * 0.66} ${height * 0.66} L${width * 0.74} ${height * 0.74}" />
      </g>
    `,
    maintenance: `
      ${commonGrid}
      <rect x="${width * 0.08}" y="${height * 0.16}" width="${width * 0.34}" height="${height * 0.62}" rx="28" fill="${palette.panel}" />
      <rect x="${width * 0.12}" y="${height * 0.22}" width="${width * 0.26}" height="${height * 0.06}" rx="10" fill="${palette.accentSoft}" />
      <rect x="${width * 0.12}" y="${height * 0.33}" width="${width * 0.24}" height="${height * 0.02}" rx="4" fill="${palette.muted}" />
      <rect x="${width * 0.12}" y="${height * 0.4}" width="${width * 0.2}" height="${height * 0.02}" rx="4" fill="${palette.muted}" />
      <rect x="${width * 0.5}" y="${height * 0.22}" width="${width * 0.34}" height="${height * 0.5}" rx="28" fill="${palette.panel}" stroke="${palette.accent}" stroke-width="3" />
      <circle cx="${width * 0.67}" cy="${height * 0.47}" r="${height * 0.09}" fill="${palette.accentSoft}" stroke="${palette.accent}" stroke-width="6" />
      <rect x="${width * 0.58}" y="${height * 0.66}" width="${width * 0.18}" height="${height * 0.05}" rx="10" fill="${palette.accent}" opacity="0.9" />
    `,
    wreckage: `
      ${commonGrid}
      <rect x="${width * 0.12}" y="${height * 0.2}" width="${width * 0.76}" height="${height * 0.56}" rx="30" fill="${palette.panel}" />
      <path d="M${width * 0.22} ${height * 0.62} L${width * 0.44} ${height * 0.4} L${width * 0.63} ${height * 0.58} L${width * 0.78} ${height * 0.34}" fill="none" stroke="${palette.accent}" stroke-width="10" stroke-linecap="round" />
      <circle cx="${width * 0.22}" cy="${height * 0.62}" r="${height * 0.03}" fill="${palette.accent}" />
      <circle cx="${width * 0.44}" cy="${height * 0.4}" r="${height * 0.03}" fill="${palette.accent}" />
      <circle cx="${width * 0.63}" cy="${height * 0.58}" r="${height * 0.03}" fill="${palette.accent}" />
      <circle cx="${width * 0.78}" cy="${height * 0.34}" r="${height * 0.03}" fill="${palette.accent}" />
      <rect x="${width * 0.17}" y="${height * 0.28}" width="${width * 0.14}" height="${height * 0.05}" rx="8" fill="${palette.accentSoft}" />
      <rect x="${width * 0.69}" y="${height * 0.62}" width="${width * 0.14}" height="${height * 0.05}" rx="8" fill="${palette.accentSoft}" />
    `,
    approach: `
      ${commonGrid}
      <rect x="${width * 0.06}" y="${height * 0.12}" width="${width * 0.88}" height="${height * 0.76}" rx="32" fill="${palette.panel}" />
      <path d="M${width * 0.34} ${height * 0.82} L${width * 0.5} ${height * 0.2} L${width * 0.66} ${height * 0.82} Z" fill="#0a1118" stroke="${palette.accent}" stroke-width="4" />
      <path d="M${width * 0.5} ${height * 0.22} L${width * 0.56} ${height * 0.36} L${width * 0.5} ${height * 0.34} L${width * 0.44} ${height * 0.36} Z" fill="${palette.accent}" />
      <path d="M${width * 0.2} ${height * 0.34} C ${width * 0.28} ${height * 0.24}, ${width * 0.36} ${height * 0.24}, ${width * 0.44} ${height * 0.34}" fill="${palette.accentSoft}" />
      <path d="M${width * 0.58} ${height * 0.3} C ${width * 0.66} ${height * 0.22}, ${width * 0.76} ${height * 0.22}, ${width * 0.84} ${height * 0.3}" fill="${palette.accentSoft}" />
    `,
    archive: `
      ${commonGrid}
      <rect x="${width * 0.08}" y="${height * 0.14}" width="${width * 0.84}" height="${height * 0.72}" rx="30" fill="${palette.panel}" />
      <rect x="${width * 0.14}" y="${height * 0.22}" width="${width * 0.22}" height="${height * 0.22}" rx="20" fill="${palette.accentSoft}" />
      <rect x="${width * 0.42}" y="${height * 0.22}" width="${width * 0.22}" height="${height * 0.22}" rx="20" fill="${palette.accentSoft}" />
      <rect x="${width * 0.7}" y="${height * 0.22}" width="${width * 0.16}" height="${height * 0.22}" rx="20" fill="${palette.accentSoft}" />
      <rect x="${width * 0.18}" y="${height * 0.54}" width="${width * 0.2}" height="${height * 0.16}" rx="16" fill="${palette.panel}" stroke="${palette.accent}" />
      <rect x="${width * 0.44}" y="${height * 0.54}" width="${width * 0.2}" height="${height * 0.16}" rx="16" fill="${palette.panel}" stroke="${palette.accent}" />
      <rect x="${width * 0.7}" y="${height * 0.54}" width="${width * 0.12}" height="${height * 0.16}" rx="16" fill="${palette.panel}" stroke="${palette.accent}" />
      <path d="M${width * 0.26} ${height * 0.54} L${width * 0.53} ${height * 0.38} L${width * 0.76} ${height * 0.54}" fill="none" stroke="${palette.accent}" stroke-width="4" opacity="0.7" />
    `,
    investigation: `
      ${commonGrid}
      <rect x="${width * 0.08}" y="${height * 0.12}" width="${width * 0.84}" height="${height * 0.76}" rx="30" fill="${palette.panel}" />
      <rect x="${width * 0.14}" y="${height * 0.2}" width="${width * 0.2}" height="${height * 0.18}" rx="18" fill="${palette.accentSoft}" />
      <rect x="${width * 0.4}" y="${height * 0.22}" width="${width * 0.18}" height="${height * 0.14}" rx="18" fill="${palette.accentSoft}" />
      <rect x="${width * 0.66}" y="${height * 0.18}" width="${width * 0.18}" height="${height * 0.18}" rx="18" fill="${palette.accentSoft}" />
      <rect x="${width * 0.22}" y="${height * 0.54}" width="${width * 0.18}" height="${height * 0.14}" rx="18" fill="${palette.accentSoft}" />
      <rect x="${width * 0.52}" y="${height * 0.54}" width="${width * 0.22}" height="${height * 0.18}" rx="18" fill="${palette.accentSoft}" />
      <path d="M${width * 0.24} ${height * 0.38} L${width * 0.49} ${height * 0.29} L${width * 0.75} ${height * 0.36} L${width * 0.31} ${height * 0.61} L${width * 0.63} ${height * 0.61}" fill="none" stroke="${palette.accent}" stroke-width="4" />
    `,
    automation: `
      ${commonGrid}
      <rect x="${width * 0.08}" y="${height * 0.14}" width="${width * 0.84}" height="${height * 0.72}" rx="30" fill="${palette.panel}" />
      <rect x="${width * 0.12}" y="${height * 0.22}" width="${width * 0.76}" height="${height * 0.14}" rx="18" fill="#0a1118" stroke="${palette.accent}" />
      <rect x="${width * 0.12}" y="${height * 0.44}" width="${width * 0.34}" height="${height * 0.26}" rx="18" fill="#0a1118" stroke="${palette.accent}" />
      <rect x="${width * 0.54}" y="${height * 0.44}" width="${width * 0.34}" height="${height * 0.26}" rx="18" fill="#0a1118" stroke="${palette.accent}" />
      <path d="M${width * 0.18} ${height * 0.61} L${width * 0.24} ${height * 0.55} L${width * 0.31} ${height * 0.58} L${width * 0.38} ${height * 0.5}" fill="none" stroke="${palette.accent}" stroke-width="5" />
      <path d="M${width * 0.6} ${height * 0.64} L${width * 0.66} ${height * 0.56} L${width * 0.73} ${height * 0.6} L${width * 0.8} ${height * 0.48}" fill="none" stroke="${palette.accent}" stroke-width="5" />
    `,
    runway: `
      ${commonGrid}
      <rect x="${width * 0.06}" y="${height * 0.12}" width="${width * 0.88}" height="${height * 0.76}" rx="30" fill="${palette.panel}" />
      <path d="M${width * 0.38} ${height * 0.84} L${width * 0.5} ${height * 0.18} L${width * 0.62} ${height * 0.84} Z" fill="#12161c" stroke="${palette.accent}" stroke-width="4" />
      <rect x="${width * 0.49}" y="${height * 0.26}" width="${width * 0.02}" height="${height * 0.06}" fill="${palette.text}" />
      <rect x="${width * 0.49}" y="${height * 0.42}" width="${width * 0.02}" height="${height * 0.06}" fill="${palette.text}" />
      <rect x="${width * 0.49}" y="${height * 0.58}" width="${width * 0.02}" height="${height * 0.06}" fill="${palette.text}" />
      <path d="M${width * 0.28} ${height * 0.66} C ${width * 0.32} ${height * 0.68}, ${width * 0.38} ${height * 0.72}, ${width * 0.44} ${height * 0.74}" fill="none" stroke="${palette.accent}" stroke-width="5" opacity="0.8" />
    `,
    timeline: `
      ${commonGrid}
      <rect x="${width * 0.08}" y="${height * 0.18}" width="${width * 0.84}" height="${height * 0.6}" rx="30" fill="${palette.panel}" />
      <path d="M${width * 0.16} ${height * 0.48} H${width * 0.84}" stroke="${palette.accent}" stroke-width="6" stroke-linecap="round" />
      <circle cx="${width * 0.22}" cy="${height * 0.48}" r="${height * 0.04}" fill="${palette.accent}" />
      <circle cx="${width * 0.4}" cy="${height * 0.48}" r="${height * 0.04}" fill="${palette.accent}" />
      <circle cx="${width * 0.58}" cy="${height * 0.48}" r="${height * 0.04}" fill="${palette.accent}" />
      <circle cx="${width * 0.76}" cy="${height * 0.48}" r="${height * 0.04}" fill="${palette.accent}" />
      <rect x="${width * 0.17}" y="${height * 0.28}" width="${width * 0.1}" height="${height * 0.08}" rx="12" fill="${palette.accentSoft}" />
      <rect x="${width * 0.35}" y="${height * 0.58}" width="${width * 0.1}" height="${height * 0.08}" rx="12" fill="${palette.accentSoft}" />
      <rect x="${width * 0.53}" y="${height * 0.28}" width="${width * 0.1}" height="${height * 0.08}" rx="12" fill="${palette.accentSoft}" />
      <rect x="${width * 0.71}" y="${height * 0.58}" width="${width * 0.1}" height="${height * 0.08}" rx="12" fill="${palette.accentSoft}" />
    `,
    default: `
      ${commonGrid}
      <rect x="${width * 0.08}" y="${height * 0.14}" width="${width * 0.84}" height="${height * 0.72}" rx="30" fill="${palette.panel}" />
      <circle cx="${width * 0.32}" cy="${height * 0.46}" r="${height * 0.09}" fill="${palette.accentSoft}" />
      <circle cx="${width * 0.66}" cy="${height * 0.54}" r="${height * 0.12}" fill="${palette.accentSoft}" />
      <path d="M${width * 0.2} ${height * 0.68} L${width * 0.8} ${height * 0.32}" stroke="${palette.accent}" stroke-width="6" />
    `,
  };

  return sceneMap[kind];
}

export function buildGeneratedImageUrl(prompt: string, imageSize: GeneratedImageSize) {
  const kind = inferSceneKind(prompt);
  const palette = getPalette(kind);
  const { width, height } = getCanvasSize(imageSize);
  const label = buildLabel(prompt, kind);

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${palette.bg}" />
          <stop offset="100%" stop-color="${palette.panel}" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" rx="42" fill="url(#bg)" />
      <rect x="${width * 0.035}" y="${height * 0.05}" width="${width * 0.93}" height="${height * 0.9}" rx="36" fill="none" stroke="${palette.accent}" stroke-opacity="0.35" stroke-width="3" />
      ${buildSceneShapes(kind, width, height, palette)}
      <rect x="${width * 0.06}" y="${height * 0.78}" width="${width * 0.88}" height="${height * 0.14}" rx="24" fill="${palette.bg}" fill-opacity="0.82" />
      <text x="${width * 0.09}" y="${height * 0.845}" fill="${palette.text}" font-family="Inter, Arial, sans-serif" font-size="${Math.round(width * 0.028)}" font-weight="700" letter-spacing="2">${escapeXml(label.title)}</text>
      <text x="${width * 0.09}" y="${height * 0.885}" fill="${palette.muted}" font-family="Inter, Arial, sans-serif" font-size="${Math.round(width * 0.015)}">${escapeXml(label.subtitle)}</text>
    </svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function buildRemoteGeneratedImageUrl(prompt: string, imageSize: GeneratedImageSize) {
  return `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt,
  )}&image_size=${imageSize}`;
}
