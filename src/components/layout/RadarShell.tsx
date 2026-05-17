import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Radar, Waves } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useRadarPalette } from "@/hooks/useRadarPalette";

interface MetricItem {
  label: string;
  value: string;
}

interface RadarShellProps {
  title: string;
  subtitle: string;
  eyebrow: string;
  metrics: MetricItem[];
  children: ReactNode;
}

const navItems = [
  { to: "/", label: "首页" },
  { to: "/briefing", label: "事故简报" },
  { to: "/evidence", label: "证据中心" },
  { to: "/result", label: "结果反馈" },
];

export function RadarShell({ title, subtitle, eyebrow, metrics, children }: RadarShellProps) {
  const location = useLocation();
  const { palette, palettes, paletteId, setPaletteId } = useRadarPalette();

  const style = {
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

  return (
    <main
      style={style}
      className="min-h-screen bg-[var(--surface)] text-[var(--text)] [background-image:radial-gradient(circle_at_top,var(--glow-a),transparent_28%),radial-gradient(circle_at_right,var(--glow-b),transparent_24%)]"
    >
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-5 sm:px-6 lg:px-8">
        <header className="rounded-[26px] border border-[color:var(--line)] bg-[var(--panel)] p-5 shadow-[0_16px_50px_rgba(2,6,23,0.28)]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--line)] bg-[var(--accent-soft)] px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">
                <Radar className="h-3.5 w-3.5 text-[var(--accent)]" />
                {eyebrow}
              </div>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)]">{subtitle}</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] px-4 py-3">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">{metric.label}</p>
                  <p className="mt-2 text-sm font-medium text-[var(--text)]">{metric.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <nav className="flex flex-wrap gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm transition",
                    location.pathname === item.to
                      ? "border-[color:var(--line)] bg-[var(--accent-soft)] text-[var(--text)]"
                      : "border-[color:var(--line)] bg-[var(--panel-strong)] text-[var(--muted)] hover:bg-[var(--accent-soft)]",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              {palettes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPaletteId(item.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition",
                    paletteId === item.id
                      ? "border-[color:var(--line)] bg-[var(--accent-soft)] text-[var(--text)]"
                      : "border-[color:var(--line)] bg-[var(--panel-strong)] text-[var(--muted)]",
                  )}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.accent }} />
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </header>

        <section className="mt-5 flex-1">{children}</section>

        <footer className="mt-5 flex items-center justify-between rounded-[22px] border border-[color:var(--line)] bg-[var(--panel)] px-4 py-3 text-sm text-[var(--muted)]">
          <span className="flex items-center gap-2">
            <Waves className="h-4 w-4 text-[var(--accent)]" />
            雷达战情板风格已设为默认界面
          </span>
          <span className="flex items-center gap-2">
            下一步建议
            <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
            继续补全交互状态
          </span>
        </footer>
      </div>
    </main>
  );
}
