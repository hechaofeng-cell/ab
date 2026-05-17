import { useEffect } from "react";
import { ArrowRight, FolderKanban, Radar, ScanSearch, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { RadarShell } from "@/components/layout/RadarShell";
import { caseList, getCaseBundle } from "@/data/cases/registry";
import { useInvestigationStore } from "@/store/investigation";

export default function Home() {
  const navigate = useNavigate();
  const currentCaseSlug = useInvestigationStore((state) => state.currentCaseSlug);
  const setCurrentCase = useInvestigationStore((state) => state.setCurrentCase);
  const currentBundle = getCaseBundle(currentCaseSlug);
  const currentCase = currentBundle.caseData;

  useEffect(() => {
    document.title = "黑匣子剧场 | 案件档案室";
  }, []);

  return (
    <RadarShell
      eyebrow="黑匣子剧场 / 案件档案室"
      title="选择要调查的事故案例"
      subtitle="现在首页改成可切换的案件档案列表。第一轮提供 3 个案例，分别覆盖机械故障、天气决策和人为因素。"
      metrics={[
        { label: "案件数量", value: `${caseList.length} 起` },
        { label: "当前案件", value: currentBundle.archiveLabel },
        { label: "证据分类", value: `${currentCase.evidenceCategories.length} 类` },
      ]}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="space-y-4 rounded-[26px] border border-[color:var(--line)] bg-[var(--panel)] p-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">Case Archive List</p>
            <h2 className="mt-3 text-xl font-semibold text-[var(--text)]">从档案列表中选择案件</h2>
          </div>

          {caseList.map((bundle) => {
            const selected = bundle.caseData.meta.slug === currentCaseSlug;

            return (
              <button
                key={bundle.caseData.meta.slug}
                type="button"
                onClick={() => setCurrentCase(bundle.caseData.meta.slug)}
                className={`w-full rounded-[22px] border p-4 text-left transition ${
                  selected
                    ? "border-[color:var(--line)] bg-[var(--accent-soft)]"
                    : "border-[color:var(--line)] bg-[var(--panel-strong)] hover:bg-[var(--panel)]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--muted)]">{bundle.archiveLabel}</p>
                    <p className="mt-2 text-base font-medium text-[var(--text)]">{bundle.caseData.meta.subtitle}</p>
                  </div>
                  <div className="rounded-full border border-[color:var(--line)] px-3 py-1 text-xs text-[var(--muted)]">
                    {bundle.difficulty}
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{bundle.archiveSummary}</p>
              </button>
            );
          })}

          <div className="rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
            <div className="flex items-center gap-2 text-sm text-[var(--text)]">
              <FolderKanban className="h-4 w-4 text-[var(--accent)]" />
              当前目录说明
            </div>
            <div className="mt-3 space-y-2">
              {[
                "MEC：机械维护与部件失效调查",
                "WXR：天气、最低标准与复飞决策调查",
                "HUM：自动化、人为因素与监控链条调查",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--muted)]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[26px] border border-[color:var(--line)] bg-[var(--panel)] p-5">
          <div className="overflow-hidden rounded-[24px] border border-[color:var(--line)] bg-[var(--panel-strong)]">
            <img
              src={currentBundle.visuals.home.hero}
              alt="黑匣子调查室主视觉"
              className="h-[280px] w-full object-cover"
            />
          </div>

          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">Case Preview</p>
              <h2 className="mt-3 text-2xl font-semibold text-[var(--text)]">{currentCase.meta.subtitle}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                {currentBundle.archiveSummary}
              </p>
            </div>
            <div className="rounded-2xl border border-[color:var(--line)] bg-[var(--accent-soft)] px-4 py-3 text-right">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">Case Type</p>
              <p className="mt-1 text-2xl font-semibold text-[var(--text)]">{currentBundle.archiveLabel}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <InfoPill label="机型" value={currentCase.meta.aircraft} />
            <InfoPill label="航线" value={currentCase.meta.route} />
            <InfoPill label="地点" value={currentCase.meta.location} />
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <ImageCard
              imageUrl={currentBundle.visuals.home.archive}
              title="卷宗档案视角"
              text="每个案例都配套主视觉、简报图、证据图和结果图，不再只靠文字支撑。"
            />
            <ImageCard
              imageUrl={currentBundle.visuals.home.approach}
              title="案件环境视角"
              text="当前选中案例的关键场景会先在首页做预览，帮助你进入调查状态。"
            />
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <FlowItem
              icon={Radar}
              title="建立态势"
              text="先从简报页快速建立背景、气象与维修窗口认知。"
            />
            <FlowItem
              icon={ScanSearch}
              title="追踪证据"
              text="在证据中心按分类检索材料，把怀疑点收入线索池。"
            />
            <FlowItem
              icon={ShieldCheck}
              title="提交判断"
              text="自行判断直接/间接原因，再查看评分与真实反馈。"
            />
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <button
              type="button"
              onClick={() => navigate("/briefing")}
              className="flex items-center justify-between rounded-[22px] border border-[color:var(--line)] bg-[var(--accent-soft)] px-4 py-4 text-[var(--text)] transition hover:translate-x-1"
            >
              <div className="text-left">
                <p className="text-sm font-medium">进入事故简报</p>
                <p className="mt-1 text-xs text-[var(--muted)]">先看背景、初始事实和调查目标</p>
              </div>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => navigate("/evidence")}
              className="flex items-center justify-between rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)] px-4 py-4 text-[var(--text)] transition hover:translate-x-1"
            >
              <div className="text-left">
                <p className="text-sm font-medium">直接查看证据</p>
                <p className="mt-1 text-xs text-[var(--muted)]">跳到证据中心查看当前案件卷宗</p>
              </div>
              <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
            </button>
          </div>
        </section>
      </div>
    </RadarShell>
  );
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel-strong)] px-4 py-3">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-sm font-medium text-[var(--text)]">{value}</p>
    </div>
  );
}

function FlowItem({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof Radar;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[20px] border border-[color:var(--line)] bg-[var(--panel-strong)] px-4 py-4">
      <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-[color:var(--line)] bg-[var(--accent-soft)] text-[var(--text)]">
        <Icon className="h-4 w-4" />
      </div>
      <p className="mt-3 text-sm font-medium text-[var(--text)]">{title}</p>
      <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{text}</p>
    </div>
  );
}

function ImageCard({
  imageUrl,
  title,
  text,
}: {
  imageUrl: string;
  title: string;
  text: string;
}) {
  return (
    <div className="overflow-hidden rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)]">
      <img src={imageUrl} alt={title} className="h-40 w-full object-cover" />
      <div className="p-4">
        <p className="text-sm font-medium text-[var(--text)]">{title}</p>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text}</p>
      </div>
    </div>
  );
}
