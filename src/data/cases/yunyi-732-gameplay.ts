export interface EvidenceHotspot {
  id: string;
  label: string;
  top: string;
  left: string;
  clueId: string;
}

export interface EvidenceSentenceHint {
  lineIndex: number;
  clueId: string;
}

export const yunyi732Hotspots: Record<string, EvidenceHotspot[]> = {
  "evidence-maintenance-01": [
    {
      id: "maintenance-part-id",
      label: "零件型号标记",
      top: "34%",
      left: "62%",
      clueId: "clue-part-mismatch",
    },
  ],
  "evidence-maintenance-02": [
    {
      id: "maintenance-signoff",
      label: "复核签字区",
      top: "42%",
      left: "70%",
      clueId: "clue-missing-check",
    },
  ],
  "evidence-wreckage-01": [
    {
      id: "wreckage-linkage",
      label: "控制连接部位",
      top: "48%",
      left: "52%",
      clueId: "clue-rudder-jam",
    },
  ],
};

export const yunyi732SentenceHints: Record<string, EvidenceSentenceHint[]> = {
  "evidence-cvr-01": [
    { lineIndex: 1, clueId: "clue-rudder-jam" },
    { lineIndex: 2, clueId: "clue-yaw-callout" },
  ],
  "evidence-weather-01": [
    { lineIndex: 0, clueId: "clue-low-cloud" },
    { lineIndex: 1, clueId: "clue-crosswind" },
  ],
  "evidence-wreckage-02": [
    { lineIndex: 0, clueId: "clue-cruise-normal" },
    { lineIndex: 1, clueId: "clue-crosswind" },
  ],
};
