import { useEffect } from "react";
import { ArrowRight, CircleAlert, Plane, Route as RouteIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { RadarShell } from "@/components/layout/RadarShell";
import { getCaseBundle } from "@/data/cases/registry";
import { useInvestigationStore } from "@/store/investigation";

export default function Briefing() {
  const currentCaseSlug = useInvestigationStore((state) => state.currentCaseSlug);
  const currentBundle = getCaseBundle(currentCaseSlug);
  const currentCase = currentBundle.caseData;

  useEffect(() => {
    document.title = `黑匣子剧场 | ${currentCase.meta.subtitle}`;
  }, [currentCase.meta.subtitle]);

  return (
    <RadarShell
      eyebrow="事故简报 / Briefing"
      title="建立初始事故态势"
      subtitle="这一页负责把当前案件的背景、已知事实和调查目标交代清楚，为进入证据中心做准备。"
      metrics={[
        { label: "案件编号", value: currentBundle.archiveLabel },
        { label: "航班", value: currentCase.meta.slug.toUpperCase() },
        { label: "调查目标", value: "识别直接与间接原因" },
      ]}
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_0.95fr]">
        <section className="rounded-[26px] border border-[color:var(--line)] bg-[var(--panel)] p-5">
          <div className="overflow-hidden rounded-[24px] border border-[color:var(--line)] bg-[var(--panel-strong)]">
            <img
              src={currentBundle.visuals.briefing.scene}
              alt="事故进近背景图"
              className="h-[260px] w-full object-cover"
            />
          </div>

          <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">Background</p>
          <h2 className="mt-3 text-2xl font-semibold text-[var(--text)]">{currentCase.meta.subtitle}</h2>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <MetaBlock icon={Plane} label="机型" value={currentCase.meta.aircraft} />
            <MetaBlock icon={RouteIcon} label="航线" value={currentCase.meta.route} />
            <MetaBlock icon={CircleAlert} label="地点" value={currentCase.meta.location} />
          </div>

          <div className="mt-5 space-y-3">
            {currentCase.briefing.map((item) => (
              <div key={item} className="rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)] px-4 py-4 text-sm leading-7 text-[var(--text)]">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="overflow-hidden rounded-[26px] border border-[color:var(--line)] bg-[var(--panel)]">
            <img
              src={currentBundle.visuals.briefing.route}
              alt="进近偏离与航迹示意图"
              className="h-[230px] w-full object-cover"
            />
            <div className="border-t border-[color:var(--line)] p-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">Approach Visualization</p>
              <p className="mt-2 text-sm leading-6 text-[var(--text)]">
                用于帮助玩家快速理解事故发生在最终进近、低能见度和偏航修正压力叠加的阶段。
              </p>
            </div>
          </div>

          <div className="rounded-[26px] border border-[color:var(--line)] bg-[var(--panel)] p-5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">Initial Facts</p>
            <div className="mt-4 space-y-3">
              {currentCase.initialFacts.map((fact, index) => (
                <div key={fact} className="rounded-[20px] border border-[color:var(--line)] bg-[var(--panel-strong)] px-4 py-3">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">Fact 0{index + 1}</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--text)]">{fact}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[26px] border border-[color:var(--line)] bg-[var(--panel)] p-5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">Investigation Goal</p>
            <div className="mt-4 space-y-3">
              {[
                "识别事故的直接原因",
                "判断更关键的间接原因",
                "从资料中建立自己的因果解释，而不是直接点标准答案",
              ].map((goal) => (
                <div key={goal} className="rounded-[20px] border border-[color:var(--line)] bg-[var(--panel-strong)] px-4 py-3 text-sm text-[var(--text)]">
                  {goal}
                </div>
              ))}
            </div>

            <Link
              to="/evidence"
              className="mt-5 flex items-center justify-between rounded-[20px] border border-[color:var(--line)] bg-[var(--accent-soft)] px-4 py-4 text-[var(--text)] transition hover:translate-x-1"
            >
              <div>
                <p className="text-sm font-medium">进入证据中心</p>
                <p className="mt-1 text-xs text-[var(--muted)]">开始阅读 CVR、天气、维修与残骸资料</p>
              </div>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </RadarShell>
  );
}

function MetaBlock({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Plane;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] px-4 py-3">
      <Icon className="h-4 w-4 text-[var(--accent)]" />
      <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-sm font-medium text-[var(--text)]">{value}</p>
    </div>
  );
}
