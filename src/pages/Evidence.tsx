import { useEffect, useMemo, useState } from "react";
import { BookOpenText, CheckCheck, ClipboardCheck, Lightbulb, SearchCheck, Sparkles, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { RadarShell } from "@/components/layout/RadarShell";
import { EvidenceInfoGraphic } from "@/components/evidence/EvidenceInfoGraphic";
import { getCaseBundle } from "@/data/cases/registry";
import { Button } from "@/components/ui/button";
import { useInvestigationStore } from "@/store/investigation";

export default function Evidence() {
  const navigate = useNavigate();
  const currentCaseSlug = useInvestigationStore((state) => state.currentCaseSlug);
  const currentBundle = getCaseBundle(currentCaseSlug);
  const currentCase = currentBundle.caseData;
  const [categoryId, setCategoryId] = useState(currentCase.evidenceCategories[0]?.id ?? "");
  const category =
    currentCase.evidenceCategories.find((item) => item.id === categoryId) ?? currentCase.evidenceCategories[0];
  const evidenceItems = useMemo(
    () => currentCase.evidence.filter((item) => item.categoryId === category.id),
    [category.id, currentCase],
  );
  const [selectedEvidenceId, setSelectedEvidenceId] = useState(evidenceItems[0]?.id ?? "");
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [activeCaseCardId, setActiveCaseCardId] = useState<string | null>(null);
  const [selectedSentenceKey, setSelectedSentenceKey] = useState<string | null>(null);
  const readEvidenceIds = useInvestigationStore((state) => state.readEvidenceIds);
  const discoveredClueIds = useInvestigationStore((state) => state.discoveredClueIds);
  const selectedDirectClueId = useInvestigationStore((state) => state.selectedDirectClueId);
  const selectedIndirectClueId = useInvestigationStore((state) => state.selectedIndirectClueId);
  const answers = useInvestigationStore((state) => state.answers);
  const conclusionSummary = useInvestigationStore((state) => state.conclusionSummary);
  const markEvidenceRead = useInvestigationStore((state) => state.markEvidenceRead);
  const markClue = useInvestigationStore((state) => state.markClue);
  const setDirectCause = useInvestigationStore((state) => state.setDirectCause);
  const setIndirectCause = useInvestigationStore((state) => state.setIndirectCause);
  const answerQuestion = useInvestigationStore((state) => state.answerQuestion);
  const setConclusionSummary = useInvestigationStore((state) => state.setConclusionSummary);
  const submitReport = useInvestigationStore((state) => state.submitReport);

  useEffect(() => {
    document.title = `黑匣子剧场 | ${currentCase.meta.subtitle} | 证据中心`;
  }, [currentCase.meta.subtitle]);

  useEffect(() => {
    setCategoryId(currentCase.evidenceCategories[0]?.id ?? "");
  }, [currentCaseSlug, currentCase.evidenceCategories]);

  useEffect(() => {
    setSelectedEvidenceId(evidenceItems[0]?.id ?? "");
  }, [category.id, evidenceItems]);

  const evidence = evidenceItems.find((item) => item.id === selectedEvidenceId) ?? evidenceItems[0];
  const linkedClues = currentCase.clues.filter((clue) => evidence?.clueIds.includes(clue.id));
  const evidenceImage = evidence ? currentBundle.visuals.evidence[evidence.id] : undefined;
  const hotspots = evidence ? currentBundle.hotspots[evidence.id] ?? [] : [];
  const sentenceHints = evidence ? currentBundle.sentenceHints[evidence.id] ?? [] : [];
  const discoveredClues = currentCase.clues.filter((clue) => discoveredClueIds.includes(clue.id));
  const readEvidenceCount = currentCase.evidence.filter((item) => readEvidenceIds.includes(item.id)).length;
  const totalKeyClues = currentCase.clues.filter((item) => item.isKey).length;
  const discoveredKeyCount = currentCase.clues.filter(
    (item) => item.isKey && discoveredClueIds.includes(item.id),
  ).length;
  const activeCaseCard = currentBundle.historicalCases.find((item) => item.id === activeCaseCardId);
  const selectedDirectClue = currentCase.clues.find((clue) => clue.id === selectedDirectClueId) ?? null;
  const selectedIndirectClue = currentCase.clues.find((clue) => clue.id === selectedIndirectClueId) ?? null;
  const allQuestionsAnswered = currentCase.reportQuestions.every((question) => answers[question.id]);
  const completionRatio =
    ((readEvidenceCount / currentCase.evidence.length) +
      (discoveredKeyCount / totalKeyClues) +
      Number(Boolean(selectedDirectClueId)) +
      Number(Boolean(selectedIndirectClueId)) +
      Number(conclusionSummary.trim().length >= 8)) /
    5;
  const canSubmitReport =
    Boolean(selectedDirectClueId) &&
    Boolean(selectedIndirectClueId) &&
    allQuestionsAnswered &&
    conclusionSummary.trim().length >= 8;

  useEffect(() => {
    if (evidence?.id) {
      markEvidenceRead(evidence.id);
    }
  }, [evidence?.id, markEvidenceRead]);

  const triggerClueDiscovery = (clueId: string) => {
    const wasCollected = discoveredClueIds.includes(clueId);
    markClue(clueId);
    const matchedCase = currentBundle.historicalCases.find((item) => item.triggerClueId === clueId);
    if (!wasCollected && matchedCase) {
      setActiveCaseCardId(matchedCase.id);
    } else if (wasCollected && activeCaseCardId) {
      setActiveCaseCardId(null);
    }
  };

  return (
    <RadarShell
      eyebrow="证据中心 / Evidence"
      title="案件室：自由检索资料并形成判断"
      subtitle="先阅读事故资料，把有价值的信息收进线索池，再由你自己决定哪一项更接近直接原因，哪一项更接近间接原因。"
      metrics={[
        { label: "案件编号", value: currentBundle.archiveLabel },
        { label: "证据总数", value: `${currentCase.evidence.length} 条` },
        { label: "关键线索", value: `${totalKeyClues} 条` },
        { label: "已入线索池", value: `${discoveredClues.length} 条` },
      ]}
    >
      <section className="mb-5 rounded-[24px] border border-[color:var(--line)] bg-[var(--panel)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">Investigation Flow</p>
            <h3 className="mt-2 text-xl font-semibold text-[var(--text)]">先读资料，再做判断</h3>
          </div>
          <div className="rounded-full border border-[color:var(--line)] bg-[var(--panel-strong)] px-3 py-1 text-sm text-[var(--text)]">
            你已判断：直接原因 {selectedDirectClue ? "1 项" : "0 项"} / 间接原因 {selectedIndirectClue ? "1 项" : "0 项"}
          </div>
        </div>

        <div className="mt-5 grid gap-3 lg:grid-cols-3">
          <FlowCard title="1. 自由查看资料" text="从 CVR、天气、维修记录、残骸检查中寻找异常点，不强制按章节顺序推进。" />
          <FlowCard title="2. 线索进入线索池" text="热点、关键句和关联线索只负责收集资料，不在这里直接标记答案。" />
          <FlowCard title="3. 你自己形成结论" text="从线索池中判断直接原因和间接原因，判断关键因素时会弹出历史上的类似教训。" />
        </div>

        <div className="mt-5 rounded-[20px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">Investigation Progress</p>
              <h3 className="mt-2 text-base font-medium text-[var(--text)]">调查进度条 / 任务清单</h3>
            </div>
            <span className="rounded-full border border-[color:var(--line)] bg-[var(--panel)] px-3 py-1 text-xs text-[var(--text)]">
              {Math.round(completionRatio * 100)}%
            </span>
          </div>

          <div className="mt-4 h-2 rounded-full bg-black/20">
            <div
              className="h-2 rounded-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${Math.max(10, Math.round(completionRatio * 100))}%` }}
            />
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-5">
            <ProgressCard
              label="已读证据"
              value={`${readEvidenceCount}/${currentCase.evidence.length}`}
              done={readEvidenceCount === currentCase.evidence.length}
            />
            <ProgressCard
              label="已发现线索"
              value={`${discoveredKeyCount}/${totalKeyClues}`}
              done={discoveredKeyCount === totalKeyClues}
            />
            <ProgressCard label="直接原因" value={selectedDirectClue ? "已选择" : "未选择"} done={Boolean(selectedDirectClue)} />
            <ProgressCard label="间接原因" value={selectedIndirectClue ? "已选择" : "未选择"} done={Boolean(selectedIndirectClue)} />
            <ProgressCard
              label="调查结论"
              value={conclusionSummary.trim().length >= 8 ? "已填写" : "待填写"}
              done={conclusionSummary.trim().length >= 8}
            />
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)_320px]">
        <aside className="rounded-[24px] border border-[color:var(--line)] bg-[var(--panel)] p-4">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">Evidence Groups</p>
          <div className="mt-4 space-y-2">
            {currentCase.evidenceCategories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategoryId(item.id)}
                className={`w-full rounded-[18px] border px-4 py-3 text-left transition ${
                  item.id === category.id
                    ? "border-[color:var(--line)] bg-[var(--accent-soft)] text-[var(--text)]"
                    : "border-[color:var(--line)] bg-[var(--panel-strong)] text-[var(--muted)]"
                }`}
              >
                <p className="text-sm font-medium">{item.label}</p>
                <p className="mt-1 text-xs leading-5">{item.description}</p>
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-[18px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
            <div className="flex items-center gap-2 text-sm text-[var(--text)]">
              <BookOpenText className="h-4 w-4 text-[var(--accent)]" />
              查看建议
            </div>
            <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
              建议先看 CVR 与残骸，再对照维修与天气，但你可以自由决定顺序。
            </p>
          </div>
        </aside>

        <section className="rounded-[24px] border border-[color:var(--line)] bg-[var(--panel)] p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">{category.label}</p>
              <h2 className="mt-2 text-xl font-semibold text-[var(--text)]">{evidence?.title}</h2>
            </div>
            <div className="rounded-full border border-[color:var(--line)] bg-[var(--panel-strong)] px-3 py-1 text-xs text-[var(--muted)]">
              {evidence?.mediaType}
            </div>
          </div>

          <p className="mt-4 rounded-[18px] border border-[color:var(--line)] bg-[var(--panel-strong)] px-4 py-3 text-sm leading-6 text-[var(--muted)]">
            {evidence?.summary}
          </p>

          {evidence ? (
            <div className="relative mt-4 overflow-hidden rounded-[20px] border border-[color:var(--line)] bg-[var(--panel-strong)]">
              <EvidenceInfoGraphic caseData={currentCase} evidence={evidence} />
              {!["weather", "maintenance", "ops", "training", "runway", "automation"].includes(evidence.categoryId) ? (
                <img src={evidenceImage} alt={evidence?.title ?? "证据图像"} className="h-[280px] w-full object-cover" />
              ) : null}
              {hotspots.map((hotspot) => (
                <button
                  key={hotspot.id}
                  type="button"
                  onClick={() => triggerClueDiscovery(hotspot.clueId)}
                  className="absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-cyan-300/80 text-xs font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.45)] transition hover:scale-105"
                  style={{ top: hotspot.top, left: hotspot.left }}
                  title={hotspot.label}
                >
                  !
                </button>
              ))}
            </div>
          ) : null}

          {hotspots.length > 0 ? (
            <p className="mt-3 text-xs leading-6 text-[var(--muted)]">
              图中的 `!` 代表可检索热点。点击后会把你识别到的因素收入线索池；再次点击同类因素可撤销。
            </p>
          ) : null}

          <div className="mt-4 space-y-3">
            {evidence?.content.map((item, index) => {
              const hint = sentenceHints.find((entry) => entry.lineIndex === index);
              const sentenceKey = `${evidence.id}-${index}`;
              const active = selectedSentenceKey === sentenceKey;
              const hintCollected = hint ? discoveredClueIds.includes(hint.clueId) : false;

              return (
                <button
                  key={sentenceKey}
                  type="button"
                  onClick={() => {
                    setSelectedSentenceKey(sentenceKey);
                    if (hint) {
                      triggerClueDiscovery(hint.clueId);
                    }
                  }}
                  className={`w-full rounded-[18px] border px-4 py-3 text-left text-sm leading-7 transition ${
                    hint
                      ? hintCollected
                        ? "border-cyan-300/25 bg-cyan-300/10 text-[var(--text)]"
                        : active
                        ? "border-cyan-300/25 bg-cyan-300/10 text-[var(--text)]"
                        : "border-[color:var(--line)] bg-[var(--panel-strong)] text-[var(--text)] hover:bg-[var(--panel)]"
                      : "border-[color:var(--line)] bg-[var(--panel-strong)] text-[var(--text)]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {hint ? <Lightbulb className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" /> : null}
                    <span>{item}</span>
                  </div>
                  {hint ? (
                    <p className="mt-2 pl-7 text-xs text-[var(--accent)]">
                      {hintCollected ? "再次点击可将该线索移出线索池" : "点击这句可把一个潜在线索收入线索池"}
                    </p>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {evidenceItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedEvidenceId(item.id)}
                className={`rounded-[18px] border px-4 py-3 text-left transition ${
                  item.id === evidence?.id
                    ? "border-[color:var(--line)] bg-[var(--accent-soft)] text-[var(--text)]"
                    : "border-[color:var(--line)] bg-[var(--panel-strong)] text-[var(--muted)]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">{item.title}</p>
                  {readEvidenceIds.includes(item.id) ? (
                    <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-emerald-200">
                      已读
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs leading-5">{item.summary}</p>
              </button>
            ))}
          </div>
        </section>

        <aside className="space-y-4 rounded-[24px] border border-[color:var(--line)] bg-[var(--panel)] p-4">
          <div className="rounded-[18px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
            <div className="flex items-center gap-2 text-sm text-[var(--text)]">
              <CheckCheck className="h-4 w-4 text-[var(--accent)]" />
              当前待完成任务
            </div>
            <div className="mt-3 space-y-2">
              <ChecklistRow label="读完所有资料卡" done={readEvidenceCount === currentCase.evidence.length} detail={`${readEvidenceCount}/${currentCase.evidence.length}`} />
              <ChecklistRow label="至少锁定全部关键线索" done={discoveredKeyCount === totalKeyClues} detail={`${discoveredKeyCount}/${totalKeyClues}`} />
              <ChecklistRow label="判断直接原因" done={Boolean(selectedDirectClue)} detail={selectedDirectClue ? "完成" : "待判断"} />
              <ChecklistRow label="判断间接原因" done={Boolean(selectedIndirectClue)} detail={selectedIndirectClue ? "完成" : "待判断"} />
              <ChecklistRow label="填写调查结论" done={conclusionSummary.trim().length >= 8} detail={conclusionSummary.trim().length >= 8 ? "完成" : "待填写"} />
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-[var(--text)]">
            <SearchCheck className="h-4 w-4 text-[var(--accent)]" />
            当前资料可提取因素
          </div>
          <div className="space-y-2">
            {linkedClues.map((clue) => {
              const isCollected = discoveredClueIds.includes(clue.id);

              return (
                <button
                  key={clue.id}
                  type="button"
                  onClick={() => triggerClueDiscovery(clue.id)}
                  className={`w-full rounded-[18px] border px-4 py-3 text-left transition ${
                    isCollected
                      ? "border-[color:var(--line)] bg-[var(--accent-soft)]"
                      : "border-[color:var(--line)] bg-[var(--panel-strong)] hover:bg-[var(--panel)]"
                  }`}
                >
                  <p className="text-sm font-medium text-[var(--text)]">{clue.label}</p>
                  <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{clue.description}</p>
                  <p className="mt-3 text-xs text-[var(--accent)]">
                    {isCollected ? "已收进线索池，再点一次可撤销" : "点我把这个因素收入线索池"}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="rounded-[18px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm text-[var(--text)]">
                <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                线索池
              </div>
              <span className="text-xs text-[var(--muted)]">{discoveredClues.length} 条</span>
            </div>
            <div className="mt-3 space-y-2">
              {discoveredClues.length > 0 ? (
                discoveredClues.map((clue) => {
                  const isDirect = selectedDirectClueId === clue.id;
                  const isIndirect = selectedIndirectClueId === clue.id;

                  return (
                    <div key={clue.id} className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel)] px-3 py-3">
                      <p className="text-sm font-medium text-[var(--text)]">{clue.label}</p>
                      <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{clue.description}</p>
                      <div className="mt-3 flex gap-2">
                        <button
                          type="button"
                          onClick={() => setDirectCause(clue.id)}
                          className={`rounded-full border px-3 py-1 text-xs transition ${
                            isDirect
                              ? "border-[color:var(--line)] bg-[var(--accent-soft)] text-[var(--text)]"
                              : "border-[color:var(--line)] bg-[var(--panel-strong)] text-[var(--muted)]"
                          }`}
                        >
                          {isDirect ? "取消直接原因" : "设为直接原因"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setIndirectCause(clue.id)}
                          className={`rounded-full border px-3 py-1 text-xs transition ${
                            isIndirect
                              ? "border-[color:var(--line)] bg-[var(--accent-soft)] text-[var(--text)]"
                              : "border-[color:var(--line)] bg-[var(--panel-strong)] text-[var(--muted)]"
                          }`}
                        >
                          {isIndirect ? "取消间接原因" : "设为间接原因"}
                        </button>
                        <button
                          type="button"
                          onClick={() => markClue(clue.id)}
                          className="rounded-full border border-[color:var(--line)] bg-[var(--panel-strong)] px-3 py-1 text-xs text-[var(--muted)] transition hover:bg-[var(--panel)]"
                        >
                          移出线索池
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="rounded-2xl border border-dashed border-[color:var(--line)] px-3 py-4 text-sm text-[var(--muted)]">
                  先从资料里点出你认为重要的因素，它们会进入这里。
                </div>
              )}
            </div>
          </div>

          <div className="rounded-[18px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">你的当前判断</p>
            <div className="mt-3 space-y-3">
              <SelectedCauseCard
                title="直接原因"
                clue={selectedDirectClue}
                placeholder="从线索池里选出最接近事故直接触发点的因素。"
              />
              <SelectedCauseCard
                title="间接原因"
                clue={selectedIndirectClue}
                placeholder="从线索池里选出更像背景性、制度性或维护流程问题的因素。"
              />
            </div>
          </div>

          <Button
            className="h-11 w-full rounded-[18px] bg-[var(--accent)] text-slate-950 hover:opacity-90"
            onClick={() => setIsQuizOpen(true)}
            disabled={!selectedDirectClueId || !selectedIndirectClueId}
          >
            <ClipboardCheck className="h-4 w-4" />
            {!selectedDirectClueId || !selectedIndirectClueId ? "先完成直接/间接原因判断" : "提交调查结论"}
          </Button>
        </aside>
      </div>

      {isQuizOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 backdrop-blur-sm">
          <div className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-[color:var(--line)] bg-[#08101f] p-6 shadow-[0_24px_100px_rgba(2,6,23,0.52)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">Report Modal</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">调查结论提交</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsQuizOpen(false)}
                className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <section className="mt-6 rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
              <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">你的原因判断</p>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <ModalCauseCard
                  title="直接原因"
                  value={selectedDirectClue?.label ?? "尚未选择"}
                  description={selectedDirectClue?.description ?? "请先回到线索池中做出判断。"}
                />
                <ModalCauseCard
                  title="间接原因"
                  value={selectedIndirectClue?.label ?? "尚未选择"}
                  description={selectedIndirectClue?.description ?? "请先回到线索池中做出判断。"}
                />
              </div>
            </section>

            <div className="mt-6 space-y-5">
              {currentCase.reportQuestions.map((question, index) => (
                <section key={question.id} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">问题 {index + 1}</p>
                  <h3 className="mt-2 text-lg font-medium text-white">{question.prompt}</h3>
                  <div className="mt-4 space-y-3">
                    {question.options.map((option) => {
                      const active = answers[question.id] === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => answerQuestion(question.id, option.id)}
                          className={`w-full rounded-[18px] border px-4 py-3 text-left transition ${
                            active
                              ? "border-cyan-300/25 bg-cyan-300/10"
                              : "border-white/10 bg-black/10 hover:border-white/20 hover:bg-white/[0.04]"
                          }`}
                        >
                          <p className="text-sm leading-6 text-slate-200">{option.label}</p>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>

            <section className="mt-5 rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
              <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">简短调查结论</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                用 1 至 2 句话说明你的结论，例如“维修阶段错误型号零件未被识别，导致方向舵控制链路受限，最终在进近阶段失控。”
              </p>
              <textarea
                value={conclusionSummary}
                onChange={(event) => setConclusionSummary(event.target.value)}
                rows={4}
                className="mt-4 w-full rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/30"
                placeholder="请输入你的简短调查结论..."
              />
            </section>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-400">
                已发现 {discoveredClues.length} 条线索，已作答 {Object.keys(answers).length} / {currentCase.reportQuestions.length} 题，
                简短结论建议至少填写 8 个字
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="rounded-2xl border-white/10 bg-white/5 text-white hover:bg-white/10"
                  onClick={() => setIsQuizOpen(false)}
                >
                  继续查看证据
                </Button>
                <Button
                  className="rounded-2xl bg-cyan-300 text-slate-950 hover:bg-cyan-200"
                  disabled={!canSubmitReport}
                  onClick={() => {
                    submitReport();
                    setIsQuizOpen(false);
                    navigate("/result");
                  }}
                >
                  提交并查看结果
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {activeCaseCard ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[28px] border border-[color:var(--line)] bg-[#08101f] p-6 shadow-[0_24px_100px_rgba(2,6,23,0.52)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">Similar Historical Lesson</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">{activeCaseCard.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveCaseCardId(null)}
                className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 rounded-[22px] border border-cyan-300/20 bg-cyan-300/10 p-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-cyan-100/80">你刚刚识别出的因素</p>
              <p className="mt-2 text-sm font-medium text-white">{activeCaseCard.factor}</p>
            </div>

            <div className="mt-4 space-y-4">
              <div className="rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">类似事故教训</p>
                <p className="mt-2 text-sm leading-7 text-[var(--text)]">{activeCaseCard.summary}</p>
              </div>
              <div className="rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">调查启示</p>
                <p className="mt-2 text-sm leading-7 text-[var(--text)]">{activeCaseCard.lesson}</p>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <Button className="rounded-2xl bg-cyan-300 text-slate-950 hover:bg-cyan-200" onClick={() => setActiveCaseCardId(null)}>
                继续调查
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </RadarShell>
  );
}

function FlowCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[20px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
      <p className="text-sm font-medium text-[var(--text)]">{title}</p>
      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text}</p>
    </div>
  );
}

function SelectedCauseCard({
  title,
  clue,
  placeholder,
}: {
  title: string;
  clue: { label: string; description: string } | null;
  placeholder: string;
}) {
  return (
    <div className="rounded-[18px] border border-[color:var(--line)] bg-[var(--panel)] p-4">
      <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">{title}</p>
      {clue ? (
        <>
          <p className="mt-2 text-sm font-medium text-[var(--text)]">{clue.label}</p>
          <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{clue.description}</p>
        </>
      ) : (
        <p className="mt-2 text-xs leading-6 text-[var(--muted)]">{placeholder}</p>
      )}
    </div>
  );
}

function ModalCauseCard({
  title,
  value,
  description,
}: {
  title: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-[18px] border border-white/10 bg-black/10 p-4">
      <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">{title}</p>
      <p className="mt-2 text-sm font-medium text-white">{value}</p>
      <p className="mt-2 text-xs leading-5 text-slate-400">{description}</p>
    </div>
  );
}

function ProgressCard({
  label,
  value,
  done,
}: {
  label: string;
  value: string;
  done: boolean;
}) {
  return (
    <div
      className={`rounded-[18px] border px-4 py-3 ${
        done
          ? "border-emerald-300/20 bg-emerald-300/10"
          : "border-[color:var(--line)] bg-[var(--panel)]"
      }`}
    >
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-sm font-medium text-[var(--text)]">{value}</p>
    </div>
  );
}

function ChecklistRow({
  label,
  done,
  detail,
}: {
  label: string;
  done: boolean;
  detail: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-[16px] border border-[color:var(--line)] bg-[var(--panel)] px-3 py-3">
      <div>
        <p className="text-sm text-[var(--text)]">{label}</p>
        <p className="mt-1 text-xs text-[var(--muted)]">{detail}</p>
      </div>
      <span
        className={`rounded-full px-2 py-1 text-[10px] uppercase tracking-[0.18em] ${
          done ? "bg-emerald-300/10 text-emerald-200" : "bg-white/5 text-[var(--muted)]"
        }`}
      >
        {done ? "Done" : "Todo"}
      </span>
    </div>
  );
}
