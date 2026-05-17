import type { CaseData, EvidenceItem } from "@/types/case";

type EvidenceInfoGraphicProps = {
  caseData: CaseData;
  evidence: EvidenceItem;
};

export function EvidenceInfoGraphic({ caseData, evidence }: EvidenceInfoGraphicProps) {
  const title = evidence.title.toLowerCase();
  const categoryId = evidence.categoryId.toLowerCase();

  if (categoryId === "weather") {
    return <WeatherGraphic caseData={caseData} evidence={evidence} />;
  }

  if (categoryId === "maintenance" || categoryId === "ops" || categoryId === "training") {
    return <DocumentGraphic caseData={caseData} evidence={evidence} />;
  }

  if (
    categoryId === "runway" ||
    categoryId === "automation" ||
    title.includes("轨迹") ||
    title.includes("approach") ||
    title.includes("speed") ||
    title.includes("模式")
  ) {
    return <TraceGraphic caseData={caseData} evidence={evidence} />;
  }

  return null;
}

function WeatherGraphic({ caseData, evidence }: EvidenceInfoGraphicProps) {
  const joined = evidence.content.join(" ");
  const visibility = matchText(joined, /(\d+(?:\.\d+)?)\s*(?:km|公里|米)/i) ?? "3.5 km";
  const ceiling = matchText(joined, /(\d+\s*(?:ft|英尺))/i) ?? "500 ft";
  const wind = matchText(joined, /(\d{3}\/\d+\s*(?:kt|节))/i) ?? "230/12 kt";

  return (
    <div className="h-[320px] w-full bg-[linear-gradient(160deg,#0b1624_0%,#102336_100%)] p-5 text-slate-100">
      <div className="grid h-full gap-4 md:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[20px] border border-cyan-300/20 bg-slate-950/30 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-100/70">Weather Brief</p>
              <h3 className="mt-2 text-lg font-semibold">{caseData.meta.subtitle}</h3>
            </div>
            <div className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
              METAR-Like Sheet
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <MetricTile label="能见度" value={visibility} tone="cyan" />
            <MetricTile label="云底" value={ceiling} tone="sky" />
            <MetricTile label="地面风" value={wind} tone="amber" />
          </div>

          <div className="mt-4 rounded-[18px] border border-cyan-300/15 bg-slate-950/40 p-4">
            <div className="flex items-end justify-between text-xs text-slate-400">
              <span>天气趋势</span>
              <span>最近 20 分钟</span>
            </div>
            <svg viewBox="0 0 520 130" className="mt-3 h-32 w-full">
              <defs>
                <linearGradient id="weatherFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#67e8f9" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M20 105 C100 95, 160 88, 230 76 S360 52, 500 28" fill="none" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round" />
              <path d="M20 105 C100 95, 160 88, 230 76 S360 52, 500 28 L500 118 L20 118 Z" fill="url(#weatherFill)" />
              {[20, 140, 260, 380, 500].map((x) => (
                <circle key={x} cx={x} cy={x === 500 ? 28 : x === 380 ? 48 : x === 260 ? 70 : x === 140 ? 84 : 105} r="5" fill="#bae6fd" />
              ))}
              {[20, 140, 260, 380, 500].map((x) => (
                <line key={`grid-${x}`} x1={x} y1="18" x2={x} y2="118" stroke="rgba(186,230,253,0.12)" strokeDasharray="6 6" />
              ))}
            </svg>
          </div>
        </div>

        <div className="space-y-3">
          <InfoCard title="趋势判断" body="天气持续恶化，但没有单独足以解释事故的极端突变，更像是压缩处置窗口的背景条件。" />
          <InfoCard title="证据摘录" body={evidence.content.join(" / ")} />
          <InfoCard title="调查提醒" body="先判断天气是在放大风险，还是在直接制造风险，不要一开始就把天气当成唯一答案。" />
        </div>
      </div>
    </div>
  );
}

function DocumentGraphic({ caseData, evidence }: EvidenceInfoGraphicProps) {
  const title = evidence.title.toLowerCase();
  const documentType = title.includes("训练")
    ? "Training Dossier"
    : title.includes("运行") || title.includes("brief")
      ? "Operations Note"
      : "Maintenance Release";

  const checklist = [
    evidence.content[0] ?? "关键记录条目",
    evidence.content[1] ?? "型号或程序比对",
    evidence.content[2] ?? "复核与放行状态",
  ];

  return (
    <div className="h-[320px] w-full bg-[linear-gradient(160deg,#0f1724_0%,#182538_100%)] p-5 text-slate-100">
      <div className="grid h-full gap-4 md:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[20px] border border-amber-200/20 bg-[#f3e9cf] p-5 text-slate-900 shadow-[0_18px_50px_rgba(15,23,36,0.35)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">{documentType}</p>
              <h3 className="mt-2 text-lg font-semibold">{evidence.title}</h3>
            </div>
            <div className="rounded-md border border-slate-400/30 px-2 py-1 text-[10px] tracking-[0.18em] text-slate-500">
              {caseData.meta.slug.toUpperCase()}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-slate-600">
            <DocField label="航段" value={caseData.meta.route} />
            <DocField label="机型" value={caseData.meta.aircraft} />
            <DocField label="案件地" value={caseData.meta.location} />
            <DocField label="文档状态" value="需复核" />
          </div>

          <div className="mt-4 rounded-[18px] border border-slate-300/70 bg-white/70 p-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">关键记录</p>
            <div className="mt-3 space-y-2">
              {checklist.map((item) => (
                <div key={item} className="flex items-start gap-2 border-b border-dashed border-slate-300/80 pb-2 text-sm leading-6 text-slate-700 last:border-b-0">
                  <span className="mt-1 h-2 w-2 rounded-full bg-amber-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <InfoCard title="字段比对" body="把维修单、运行文件或训练记录做成资料卡后，用户更容易理解“编号/程序/复核”这种结构化证据。" />
          <InfoCard title="可疑点提示" body={evidence.summary} />
          <div className="rounded-[20px] border border-amber-200/15 bg-slate-950/30 p-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-amber-100/80">复核检查表</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <CheckBadge label="编号一致性" active={title.includes("记录") || title.includes("log")} />
              <CheckBadge label="独立签字" active={title.includes("复核") || title.includes("release")} />
              <CheckBadge label="程序覆盖" active={title.includes("训练") || title.includes("运行")} />
              <CheckBadge label="放行完整性" active />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TraceGraphic({ caseData, evidence }: EvidenceInfoGraphicProps) {
  const points = evidence.categoryId === "automation"
    ? "M30 150 C110 132, 160 112, 230 116 S360 132, 430 88 S560 40, 650 30"
    : "M30 150 C120 138, 200 124, 270 110 S410 80, 500 92 S610 140, 650 56";

  return (
    <div className="h-[320px] w-full bg-[linear-gradient(160deg,#091422_0%,#13263b_100%)] p-5 text-slate-100">
      <div className="grid h-full gap-4 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[20px] border border-cyan-300/20 bg-slate-950/35 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-cyan-100/70">Approach / Trace Panel</p>
              <h3 className="mt-2 text-lg font-semibold">{evidence.title}</h3>
            </div>
            <div className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
              Analysis View
            </div>
          </div>

          <div className="mt-4 rounded-[18px] border border-cyan-300/15 bg-[#07111a] p-3">
            <svg viewBox="0 0 680 180" className="h-44 w-full">
              <g opacity="0.18" stroke="#8bdcff" strokeWidth="1">
                {[20, 120, 220, 320, 420, 520, 620].map((x) => (
                  <line key={x} x1={x} y1="16" x2={x} y2="162" />
                ))}
                {[24, 72, 120, 168].map((y) => (
                  <line key={y} x1="20" y1={y} x2="650" y2={y} />
                ))}
              </g>
              <path d={points} fill="none" stroke="#67e8f9" strokeWidth="5" strokeLinecap="round" />
              <path d="M530 92 L560 98 L602 126 L650 56" fill="none" stroke="#fbbf24" strokeWidth="4" strokeDasharray="8 8" />
              <circle cx="530" cy="92" r="6" fill="#67e8f9" />
              <circle cx="602" cy="126" r="6" fill="#fbbf24" />
              <circle cx="650" cy="56" r="7" fill="#fb7185" />
              <text x="545" y="82" fill="#bae6fd" fontSize="14">偏差开始放大</text>
              <text x="568" y="145" fill="#fde68a" fontSize="14">修正滞后</text>
              <text x="560" y="42" fill="#fecdd3" fontSize="14">事故阈值</text>
            </svg>
          </div>
        </div>

        <div className="space-y-3">
          <InfoCard title="轨迹解读" body={evidence.summary} />
          <InfoCard title="关键节点" body={evidence.content.join(" / ")} />
          <div className="rounded-[20px] border border-cyan-300/15 bg-slate-950/30 p-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-cyan-100/70">阶段摘要</p>
            <div className="mt-3 grid gap-2">
              <TraceStep label="背景" value={caseData.meta.route} />
              <TraceStep label="异常暴露" value={evidence.title} />
              <TraceStep label="结果指向" value="需要与 CVR / 文档线索交叉验证" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricTile({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "cyan" | "sky" | "amber";
}) {
  const toneMap = {
    cyan: "border-cyan-300/25 bg-cyan-300/10 text-cyan-50",
    sky: "border-sky-300/25 bg-sky-300/10 text-sky-50",
    amber: "border-amber-300/25 bg-amber-300/10 text-amber-50",
  };

  return (
    <div className={`rounded-[18px] border p-4 ${toneMap[tone]}`}>
      <p className="text-[11px] uppercase tracking-[0.22em] opacity-75">{label}</p>
      <p className="mt-2 text-lg font-semibold">{value}</p>
    </div>
  );
}

function DocField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-300/70 bg-white/65 px-3 py-2">
      <p className="text-[10px] uppercase tracking-[0.16em] text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-medium text-slate-800">{value}</p>
    </div>
  );
}

function CheckBadge({ label, active }: { label: string; active: boolean }) {
  return (
    <div
      className={`rounded-[16px] border px-3 py-3 text-sm ${
        active
          ? "border-amber-300/30 bg-amber-300/10 text-amber-50"
          : "border-white/10 bg-white/[0.04] text-slate-300"
      }`}
    >
      {label}
    </div>
  );
}

function InfoCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[20px] border border-white/10 bg-slate-950/30 p-4">
      <p className="text-[11px] uppercase tracking-[0.24em] text-slate-400">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-200">{body}</p>
    </div>
  );
}

function TraceStep({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] border border-white/10 bg-white/[0.04] px-3 py-3">
      <p className="text-[10px] uppercase tracking-[0.16em] text-slate-500">{label}</p>
      <p className="mt-1 text-sm text-slate-200">{value}</p>
    </div>
  );
}

function matchText(source: string, pattern: RegExp) {
  const result = source.match(pattern);
  return result?.[1] ?? null;
}
