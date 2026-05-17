import { useEffect, useMemo } from "react";
import { ArrowLeft, CheckCircle2, CircleAlert, RotateCcw, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { RadarShell } from "@/components/layout/RadarShell";
import { getCaseBundle } from "@/data/cases/registry";
import { getInvestigationScore, useInvestigationStore } from "@/store/investigation";

export default function Result() {
  const currentCaseSlug = useInvestigationStore((state) => state.currentCaseSlug);
  const discoveredClueIds = useInvestigationStore((state) => state.discoveredClueIds);
  const selectedDirectClueId = useInvestigationStore((state) => state.selectedDirectClueId);
  const selectedIndirectClueId = useInvestigationStore((state) => state.selectedIndirectClueId);
  const answers = useInvestigationStore((state) => state.answers);
  const conclusionSummary = useInvestigationStore((state) => state.conclusionSummary);
  const submitted = useInvestigationStore((state) => state.submitted);
  const resetInvestigation = useInvestigationStore((state) => state.resetInvestigation);
  const currentBundle = getCaseBundle(currentCaseSlug);
  const currentCase = currentBundle.caseData;

  useEffect(() => {
    document.title = `黑匣子剧场 | ${currentCase.meta.subtitle} | 结果反馈`;
  }, [currentCase.meta.subtitle]);

  const score = useMemo(
    () =>
      getInvestigationScore(
        currentCase,
        currentCaseSlug,
        discoveredClueIds,
        selectedDirectClueId,
        selectedIndirectClueId,
        answers,
        conclusionSummary,
      ),
    [answers, conclusionSummary, currentCase, currentCaseSlug, discoveredClueIds, selectedDirectClueId, selectedIndirectClueId],
  );

  const missedKeyClues = currentCase.clues.filter((clue) => clue.isKey && !discoveredClueIds.includes(clue.id));
  const selectedDirectClue = currentCase.clues.find((clue) => clue.id === selectedDirectClueId) ?? null;
  const selectedIndirectClue = currentCase.clues.find((clue) => clue.id === selectedIndirectClueId) ?? null;

  if (!submitted) {
    return (
      <RadarShell
        eyebrow="结果反馈 / Result"
        title="结果页尚未解锁"
        subtitle="先回到证据中心完成线索池判断和调查结论提交，再来查看真实评分与复盘。"
        metrics={[
          { label: "案件编号", value: currentBundle.archiveLabel },
          { label: "已发现线索", value: `${discoveredClueIds.length} 条` },
          { label: "直接原因", value: selectedDirectClueId ? "已选择" : "未选择" },
          { label: "间接原因", value: selectedIndirectClueId ? "已选择" : "未选择" },
          { label: "已答题数", value: `${Object.keys(answers).length} / ${currentCase.reportQuestions.length}` },
        ]}
      >
        <div className="rounded-[26px] border border-[color:var(--line)] bg-[var(--panel)] p-6">
          <p className="text-sm leading-7 text-[var(--muted)]">
            当前结果页已经切换成真实数据驱动。请先在证据中心从线索池里判断直接原因和间接原因，再提交调查结论。
          </p>
          <Link
            to="/evidence"
            className="mt-5 inline-flex items-center gap-2 rounded-[18px] border border-[color:var(--line)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--text)]"
          >
            <ArrowLeft className="h-4 w-4" />
            返回证据中心
          </Link>
        </div>
      </RadarShell>
    );
  }

  return (
    <RadarShell
      eyebrow="结果反馈 / Result"
      title="调查结果与评级反馈"
      subtitle="结果页现在根据你真实发现的线索、你自己判断的直接/间接原因，以及最终提交的调查结论生成评分。"
      metrics={[
        { label: "案件编号", value: currentBundle.archiveLabel },
        { label: "总分", value: `${score.total} / 100` },
        { label: "等级", value: score.rank?.label ?? "-" },
        { label: "答对题数", value: `${score.breakdown.correctAnswers} / ${currentCase.reportQuestions.length}` },
      ]}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="space-y-4 rounded-[26px] border border-[color:var(--line)] bg-[var(--panel)] p-5">
          <div className="overflow-hidden rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)]">
            <img
              src={currentBundle.visuals.result.timeline}
              alt="事故进程示意图"
              className="h-[240px] w-full object-cover"
            />
            <div className="border-t border-[color:var(--line)] p-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">Accident Progression</p>
              <p className="mt-2 text-sm leading-6 text-[var(--text)]">
                这张图用于帮助你把当前案件的关键过程重新串起来，从而对照自己的调查结论是否站得住。
              </p>
            </div>
          </div>

          <div className="rounded-[22px] border border-[color:var(--line)] bg-[var(--accent-soft)] p-5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">Investigator Rank</p>
            <div className="mt-3 flex items-center gap-3">
              <Trophy className="h-8 w-8 text-[var(--accent)]" />
              <div>
                <p className="text-xl font-semibold text-[var(--text)]">{score.rank?.label}</p>
                <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{score.rank?.summary}</p>
              </div>
            </div>
          </div>

          <ScoreBlock label="线索发现" value={score.breakdown.clueDiscoveryScore} max={40} />
          <ScoreBlock label="原因判断" value={score.breakdown.roleJudgementScore} max={20} />
          <ScoreBlock label="报告作答" value={score.breakdown.reportScore} max={40} />

          <div className="rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">本次调查数据</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <MiniStat label="已发现关键线索" value={`${score.breakdown.discoveredKeyCount} / ${score.breakdown.totalKeyCount}`} />
              <MiniStat label="结论摘要分" value={`${score.breakdown.summaryScore} / 10`} />
            </div>
          </div>
        </section>

        <section className="space-y-4 rounded-[26px] border border-[color:var(--line)] bg-[var(--panel)] p-5">
          <div className="overflow-hidden rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)]">
            <img
              src={currentBundle.visuals.result.investigationBoard}
              alt="调查板总结图"
              className="h-[220px] w-full object-cover"
            />
          </div>

          <div className="rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">你的原因判断</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <JudgementCard
                title="直接原因"
                clue={selectedDirectClue?.label ?? "未选择"}
                description={selectedDirectClue?.description ?? "你还没有从线索池中选出直接原因。"}
                correct={score.breakdown.directCauseCorrect}
              />
              <JudgementCard
                title="间接原因"
                clue={selectedIndirectClue?.label ?? "未选择"}
                description={selectedIndirectClue?.description ?? "你还没有从线索池中选出间接原因。"}
                correct={score.breakdown.indirectCauseCorrect}
              />
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">调查结论复盘</p>
            <div className="mt-4 space-y-3">
              {currentCase.reportQuestions.map((question) => {
                const selectedOption = question.options.find((option) => option.id === answers[question.id]);
                const isCorrect = answers[question.id] === question.correctOptionId;

                return (
                  <div key={question.id} className="rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
                    <div className="flex items-start gap-3">
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-[var(--accent)]" />
                      ) : (
                        <CircleAlert className="mt-0.5 h-5 w-5 text-[var(--accent)]" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-[var(--text)]">{question.prompt}</p>
                        <p className="mt-2 text-sm text-[var(--text)]">你的答案：{selectedOption?.label ?? "未作答"}</p>
                        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{question.explanation}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">你的简短调查结论</p>
            <div className="mt-3 rounded-2xl border border-[color:var(--line)] bg-[var(--panel)] px-4 py-3">
              <p className="text-sm leading-7 text-[var(--text)]">
                {conclusionSummary.trim() || "你本次没有填写简短调查结论。"}
              </p>
            </div>
          </div>

          <div className="rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">遗漏关键线索</p>
            <div className="mt-3 space-y-2">
              {missedKeyClues.length > 0 ? (
                missedKeyClues.map((clue) => (
                  <div key={clue.id} className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel)] px-4 py-3">
                    <p className="text-sm font-medium text-[var(--text)]">{clue.label}</p>
                    <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{clue.description}</p>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-[color:var(--line)] bg-[var(--panel)] px-4 py-3 text-sm text-[var(--text)]">
                  关键线索已全部发现，说明你的调查链完整度很高。
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to="/evidence">
              <Button variant="outline" className="rounded-2xl border-white/10 bg-white/5 text-white hover:bg-white/10">
                <ArrowLeft className="h-4 w-4" />
                返回证据页
              </Button>
            </Link>
            <Button
              className="rounded-2xl bg-cyan-300 text-slate-950 hover:bg-cyan-200"
              onClick={() => resetInvestigation()}
            >
              <RotateCcw className="h-4 w-4" />
              重置本次调查
            </Button>
          </div>
          <div className="rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">Feedback</p>
            <div className="mt-3 rounded-2xl border border-[color:var(--line)] bg-[var(--panel)] px-4 py-3">
              <p className="text-sm font-medium text-[var(--text)]">{score.feedback?.title}</p>
              <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{score.feedback?.message}</p>
            </div>
          </div>
        </section>
      </div>
    </RadarShell>
  );
}

function JudgementCard({
  title,
  clue,
  description,
  correct,
}: {
  title: string;
  clue: string;
  description: string;
  correct: boolean;
}) {
  return (
    <div className="rounded-[18px] border border-[color:var(--line)] bg-[var(--panel)] p-4">
      <div className="flex items-center gap-2">
        {correct ? (
          <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
        ) : (
          <CircleAlert className="h-4 w-4 text-[var(--accent)]" />
        )}
        <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">{title}</p>
      </div>
      <p className="mt-2 text-sm font-medium text-[var(--text)]">{clue}</p>
      <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{description}</p>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[18px] border border-[color:var(--line)] bg-[var(--panel)] px-4 py-3">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-sm font-medium text-[var(--text)]">{value}</p>
    </div>
  );
}

function ScoreBlock({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div className="rounded-[22px] border border-[color:var(--line)] bg-[var(--panel-strong)] p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[var(--text)]">{label}</p>
        <p className="text-sm text-[var(--muted)]">
          {value} / {max}
        </p>
      </div>
      <div className="mt-3 h-2 rounded-full bg-[var(--panel)]">
        <div
          className="h-2 rounded-full bg-[var(--accent)]"
          style={{ width: `${Math.min((value / max) * 100, 100)}%` }}
        />
      </div>
    </div>
  );
}
