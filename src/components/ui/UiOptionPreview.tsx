import type { CSSProperties } from "react";
import {
  ArrowRight,
  AudioWaveform,
  BadgeAlert,
  Binary,
  BookOpenText,
  ChevronRight,
  ClipboardList,
  FileSearch,
  ScanSearch,
  ShieldAlert,
  Trophy,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type UiOptionId = "command" | "archive" | "radar";

export interface UiOptionDefinition {
  id: UiOptionId;
  name: string;
  tone: string;
  summary: string;
  highlights: string[];
}

export interface ThemePalette {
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

interface UiOptionPreviewProps {
  option: UiOptionDefinition;
  palette: ThemePalette;
}

const featurePanels = [
  {
    id: "home",
    label: "首页",
    title: "案件入口与玩法说明",
    summary: "展示项目标题、玩法流程、开始调查按钮",
    icon: BookOpenText,
  },
  {
    id: "briefing",
    label: "事故简报",
    title: "背景信息与初始事实",
    summary: "突出航班信息、事故概览和调查目标",
    icon: ClipboardList,
  },
  {
    id: "evidence",
    label: "证据中心",
    title: "分类证据与线索标记",
    summary: "按 CVR、天气、维修、残骸组织证据阅读流",
    icon: ScanSearch,
  },
  {
    id: "result",
    label: "结果反馈",
    title: "得分、等级与归因反馈",
    summary: "回收作答结果并给出调查链路反馈",
    icon: Trophy,
  },
] as const;

const evidenceItems = [
  { label: "CVR", value: "12", icon: AudioWaveform },
  { label: "维修", value: "08", icon: FileSearch },
  { label: "告警", value: "05", icon: ShieldAlert },
];

export function UiOptionPreview({ option, palette }: UiOptionPreviewProps) {
  if (option.id === "archive") {
    return <ArchivePreview option={option} palette={palette} />;
  }

  if (option.id === "radar") {
    return <RadarPreview option={option} palette={palette} />;
  }

  return <CommandPreview option={option} palette={palette} />;
}

function paletteStyle(palette: ThemePalette) {
  return {
    "--surface": palette.surface,
    "--panel": palette.panel,
    "--panel-strong": palette.panelStrong,
    "--line": palette.line,
    "--text": palette.text,
    "--muted": palette.muted,
    "--accent": palette.accent,
    "--accent-soft": palette.accentSoft,
    "--glow-a": palette.glowA,
    "--glow-b": palette.glowB,
  } as CSSProperties;
}

function CommandPreview({ option, palette }: UiOptionPreviewProps) {
  return (
    <div
      style={paletteStyle(palette)}
      className="relative overflow-hidden rounded-[24px] border border-[color:var(--line)] bg-[var(--surface)] p-4 shadow-[0_16px_48px_rgba(2,6,23,0.22)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--glow-a),transparent_34%),radial-gradient(circle_at_bottom_right,var(--glow-b),transparent_32%)]" />
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="relative space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--muted)]">UI Option / 01</p>
            <h3 className="mt-2 text-xl font-semibold text-[var(--text)]">{option.name}</h3>
          </div>
          <div className="rounded-full border border-[color:var(--line)] bg-[var(--accent-soft)] px-3 py-1 text-xs text-[var(--text)]">
            {option.tone}
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {featurePanels.map((panel, index) => {
            const Icon = panel.icon;
            return (
              <section key={panel.id} className="rounded-[20px] border border-[color:var(--line)] bg-[var(--panel)] p-4 backdrop-blur">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[var(--muted)]">
                    <Icon className="h-4 w-4 text-[var(--accent)]" />
                    {panel.label}
                  </div>
                  <span className="text-[11px] text-[var(--muted)]">0{index + 1}</span>
                </div>
                <h4 className="mt-3 text-base font-medium text-[var(--text)]">{panel.title}</h4>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{panel.summary}</p>

                {panel.id === "home" ? (
                  <div className="mt-4 rounded-[18px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-3">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">Hero</p>
                    <div className="mt-3 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-[var(--text)]">黑匣子剧场</p>
                        <p className="mt-1 text-xs text-[var(--muted)]">查看证据 / 标记线索 / 提交调查结论</p>
                      </div>
                      <div className="rounded-full border border-[color:var(--line)] bg-[var(--accent-soft)] px-3 py-1 text-xs text-[var(--text)]">
                        开始调查
                      </div>
                    </div>
                  </div>
                ) : null}

                {panel.id === "briefing" ? (
                  <div className="mt-4 space-y-2">
                    {["Flight Yunyi 732", "Final approach / low cloud", "Maintenance action 48h before flight"].map((item) => (
                      <div key={item} className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] px-3 py-2 text-sm text-[var(--text)]">
                        {item}
                      </div>
                    ))}
                  </div>
                ) : null}

                {panel.id === "evidence" ? (
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {evidenceItems.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <div key={item.label} className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] p-3">
                          <div className="flex items-center justify-between text-[var(--muted)]">
                            <ItemIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                            <span className="text-[10px]">{item.label}</span>
                          </div>
                          <p className="mt-2 text-base font-semibold text-[var(--text)]">{item.value}</p>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {panel.id === "result" ? (
                  <div className="mt-4 space-y-2">
                    <div className="rounded-2xl border border-[color:var(--line)] bg-[var(--accent-soft)] px-3 py-2">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">总分</p>
                      <p className="mt-1 text-xl font-semibold text-[var(--text)]">86 / 100</p>
                    </div>
                    <div className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] px-3 py-2 text-sm text-[var(--text)]">
                      等级：Qualified Investigator
                    </div>
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>

        <section className="space-y-3 rounded-[20px] border border-[color:var(--line)] bg-[var(--panel)] p-4">
          <div className="flex items-center justify-between text-sm text-[var(--muted)]">
            <span>这一套风格的页面统一点</span>
            <BadgeAlert className="h-4 w-4 text-[var(--accent)]" />
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {option.highlights.map((item, index) => (
              <div
                key={item}
                className={cn(
                  "rounded-2xl border p-4",
                  index === 0
                    ? "border-[color:var(--line)] bg-[var(--accent-soft)] text-[var(--text)]"
                    : "border-[color:var(--line)] bg-[var(--panel-strong)] text-[var(--text)]",
                )}
              >
                <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">Priority 0{index + 1}</p>
                <p className="mt-2 text-sm leading-6">{item}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function ArchivePreview({ option, palette }: UiOptionPreviewProps) {
  return (
    <div
      style={paletteStyle(palette)}
      className="relative overflow-hidden rounded-[24px] border border-[color:var(--line)] bg-[var(--surface)] p-4 shadow-[0_16px_48px_rgba(2,6,23,0.22)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,var(--glow-a),transparent_35%),linear-gradient(135deg,var(--glow-b),transparent_42%)]" />
      <div className="relative space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[var(--muted)]">Archive Route</p>
            <h3 className="mt-2 text-xl font-semibold text-[var(--text)]">{option.name}</h3>
          </div>
          <div className="rounded-full border border-[color:var(--line)] bg-[var(--accent-soft)] px-3 py-1 text-xs text-[var(--text)]">
            {option.tone}
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {featurePanels.map((panel, index) => {
            const Icon = panel.icon;
            return (
              <section key={panel.id} className="rounded-[20px] border border-[color:var(--line)] bg-[var(--panel)] p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
                    <Icon className="h-4 w-4 text-[var(--accent)]" />
                    {panel.label}
                  </div>
                  <div className="rounded-full border border-[color:var(--line)] px-2 py-0.5 text-[10px] text-[var(--muted)]">
                    File 0{index + 1}
                  </div>
                </div>
                <div className="mt-3 rounded-[18px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">Case File 732-A</p>
                      <h4 className="mt-2 text-base font-medium text-[var(--text)]">{panel.title}</h4>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[var(--accent)]" />
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{panel.summary}</p>
                </div>

                <div className="mt-3 space-y-2">
                  {panel.id === "home" ? ["项目标题", "三步玩法", "进入案件按钮"].map((item) => (
                    <div key={item} className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] px-3 py-2 text-sm text-[var(--text)]">
                      {item}
                    </div>
                  )) : null}
                  {panel.id === "briefing" ? ["航班与机型", "事故背景", "初始事实列表"].map((item) => (
                    <div key={item} className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] px-3 py-2 text-sm text-[var(--text)]">
                      {item}
                    </div>
                  )) : null}
                  {panel.id === "evidence" ? ["卷宗目录", "证据正文", "线索标记栏"].map((item) => (
                    <div key={item} className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] px-3 py-2 text-sm text-[var(--text)]">
                      {item}
                    </div>
                  )) : null}
                  {panel.id === "result" ? ["得分摘要", "等级卡片", "正确归因说明"].map((item) => (
                    <div key={item} className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] px-3 py-2 text-sm text-[var(--text)]">
                      {item}
                    </div>
                  )) : null}
                </div>
              </section>
            );
          })}
        </div>

        <div className="rounded-[20px] border border-[color:var(--line)] bg-[var(--panel)] p-4">
          <div className="flex items-center gap-2 text-sm text-[var(--text)]">
            <Binary className="h-4 w-4" />
            这套主题下的统一感
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {option.highlights.map((item) => (
              <div key={item} className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] px-4 py-3 text-sm text-[var(--text)]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RadarPreview({ option, palette }: UiOptionPreviewProps) {
  return (
    <div
      style={paletteStyle(palette)}
      className="relative overflow-hidden rounded-[24px] border border-[color:var(--line)] bg-[var(--surface)] p-4 shadow-[0_16px_48px_rgba(2,6,23,0.22)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--glow-a),transparent_36%)]" />
      <div className="absolute left-1/2 top-1/2 h-[18rem] w-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[color:var(--line)] opacity-40" />
      <div className="absolute left-1/2 top-1/2 h-[13rem] w-[13rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[color:var(--line)] opacity-30" />
      <div className="relative space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--muted)]">Situation Board</p>
            <h3 className="mt-2 text-xl font-semibold text-[var(--text)]">{option.name}</h3>
          </div>
          <div className="rounded-full border border-[color:var(--line)] bg-[var(--accent-soft)] px-3 py-1 text-xs text-[var(--text)]">
            适合交互型
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {featurePanels.map((panel, index) => {
            const Icon = panel.icon;
            return (
              <section key={panel.id} className="rounded-[20px] border border-[color:var(--line)] bg-[var(--panel)] p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">
                    <Icon className="h-4 w-4 text-[var(--accent)]" />
                    {panel.label}
                  </div>
                  <span className="text-[10px] text-[var(--muted)]">Node 0{index + 1}</span>
                </div>
                <h4 className="mt-3 text-base font-medium text-[var(--text)]">{panel.title}</h4>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{panel.summary}</p>

                <div className="mt-4 space-y-2">
                  {[
                    panel.id === "home" && "入口节点 -> 玩法说明 -> 开始调查",
                    panel.id === "briefing" && "背景 -> 初始事实 -> 调查目标",
                    panel.id === "evidence" && "分类浏览 -> 证据阅读 -> 线索标记",
                    panel.id === "result" && "作答提交 -> 分数等级 -> 反馈链路",
                  ]
                    .filter(Boolean)
                    .map((item) => (
                      <div key={item} className="relative rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] p-4 pl-10">
                        <div className="absolute left-4 top-4 h-3 w-3 rounded-full bg-[var(--accent)] shadow-[0_0_18px_var(--glow-a)]" />
                        <p className="text-sm leading-6 text-[var(--text)]">{item}</p>
                      </div>
                    ))}
                </div>
              </section>
            );
          })}
        </div>

        <section className="rounded-[20px] border border-[color:var(--line)] bg-[var(--panel)] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--muted)]">Board Flow</p>
              <h4 className="mt-2 text-lg font-medium text-[var(--text)]">统一的调查推进逻辑</h4>
            </div>
            <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {option.highlights.map((item, index) => (
              <div key={item} className="relative rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] p-4 pl-10">
                <div className="absolute left-4 top-4 h-3 w-3 rounded-full bg-[var(--accent)] shadow-[0_0_18px_var(--glow-a)]" />
                <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">Node 0{index + 1}</p>
                <p className="mt-2 text-sm leading-6 text-[var(--text)]">{item}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
