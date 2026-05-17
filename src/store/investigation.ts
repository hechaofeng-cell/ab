import { create } from "zustand";
import { persist } from "zustand/middleware";

import { defaultCaseSlug, getCaseBundle } from "@/data/cases/registry";
import { defaultScoringConfig } from "@/data/scoring/default-scoring";
import type { CaseData } from "@/types/case";

type Answers = Record<string, string>;

interface InvestigationState {
  currentCaseSlug: string;
  readEvidenceIds: string[];
  discoveredClueIds: string[];
  selectedDirectClueId: string | null;
  selectedIndirectClueId: string | null;
  answers: Answers;
  conclusionSummary: string;
  submitted: boolean;
  setCurrentCase: (caseSlug: string) => void;
  markEvidenceRead: (evidenceId: string) => void;
  markClue: (clueId: string) => void;
  setDirectCause: (clueId: string) => void;
  setIndirectCause: (clueId: string) => void;
  answerQuestion: (questionId: string, optionId: string) => void;
  setConclusionSummary: (summary: string) => void;
  submitReport: () => void;
  resetInvestigation: () => void;
}

const buildEmptyState = () => ({
  readEvidenceIds: [],
  discoveredClueIds: [],
  selectedDirectClueId: null,
  selectedIndirectClueId: null,
  answers: {},
  conclusionSummary: "",
  submitted: false,
});

export const useInvestigationStore = create<InvestigationState>()(
  persist(
    (set) => ({
      currentCaseSlug: defaultCaseSlug,
      ...buildEmptyState(),
      setCurrentCase: (caseSlug) =>
        set({
          currentCaseSlug: caseSlug,
          ...buildEmptyState(),
        }),
      markEvidenceRead: (evidenceId) =>
        set((state) => ({
          readEvidenceIds: state.readEvidenceIds.includes(evidenceId)
            ? state.readEvidenceIds
            : [...state.readEvidenceIds, evidenceId],
        })),
      markClue: (clueId) =>
        set((state) => {
          const alreadyDiscovered = state.discoveredClueIds.includes(clueId);

          if (alreadyDiscovered) {
            return {
              discoveredClueIds: state.discoveredClueIds.filter((id) => id !== clueId),
              selectedDirectClueId:
                state.selectedDirectClueId === clueId ? null : state.selectedDirectClueId,
              selectedIndirectClueId:
                state.selectedIndirectClueId === clueId ? null : state.selectedIndirectClueId,
            };
          }

          return {
            discoveredClueIds: [...state.discoveredClueIds, clueId],
          };
        }),
      setDirectCause: (clueId) =>
        set((state) => ({
          selectedDirectClueId: state.selectedDirectClueId === clueId ? null : clueId,
        })),
      setIndirectCause: (clueId) =>
        set((state) => ({
          selectedIndirectClueId: state.selectedIndirectClueId === clueId ? null : clueId,
        })),
      answerQuestion: (questionId, optionId) =>
        set((state) => ({
          answers: {
            ...state.answers,
            [questionId]: optionId,
          },
        })),
      setConclusionSummary: (summary) => set({ conclusionSummary: summary }),
      submitReport: () => set({ submitted: true }),
      resetInvestigation: () => set(buildEmptyState()),
    }),
    {
      name: "black-box-theater-investigation",
      partialize: (state) => ({
        currentCaseSlug: state.currentCaseSlug,
        readEvidenceIds: state.readEvidenceIds,
        discoveredClueIds: state.discoveredClueIds,
        selectedDirectClueId: state.selectedDirectClueId,
        selectedIndirectClueId: state.selectedIndirectClueId,
        answers: state.answers,
        conclusionSummary: state.conclusionSummary,
        submitted: state.submitted,
      }),
    },
  ),
);

export function getInvestigationScore(
  caseData: CaseData,
  caseSlug: string,
  discoveredClueIds: string[],
  selectedDirectClueId: string | null,
  selectedIndirectClueId: string | null,
  answers: Answers,
  conclusionSummary: string,
) {
  const bundle = getCaseBundle(caseSlug);
  const keyClues = caseData.clues.filter((clue) => clue.isKey);
  const discoveredKeyCount = keyClues.filter((clue) => discoveredClueIds.includes(clue.id)).length;
  const clueDiscoveryScore = Math.round(
    (discoveredKeyCount / keyClues.length) * defaultScoringConfig.weights.clueDiscovery,
  );

  const directCauseScore = selectedDirectClueId === bundle.answerKey.directClueId ? 10 : 0;
  const indirectCauseScore =
    selectedIndirectClueId && bundle.answerKey.indirectClueIds.includes(selectedIndirectClueId) ? 10 : 0;
  const roleJudgementScore = directCauseScore + indirectCauseScore;

  const correctAnswers = caseData.reportQuestions.filter(
    (question) => answers[question.id] === question.correctOptionId,
  ).length;
  const reportChoiceScore = Math.round(
    (correctAnswers / caseData.reportQuestions.length) * 30,
  );
  const normalizedSummary = conclusionSummary.trim();
  const summaryScore =
    normalizedSummary.length >= 18 &&
    bundle.answerKey.summaryKeywords.some((keyword) => normalizedSummary.includes(keyword))
      ? 10
      : normalizedSummary.length >= 8
        ? 5
        : 0;
  const reportScore = reportChoiceScore + summaryScore;

  const total = clueDiscoveryScore + roleJudgementScore + reportScore;
  const rank =
    defaultScoringConfig.ranks.find((item) => total >= item.minScore) ??
    defaultScoringConfig.ranks[defaultScoringConfig.ranks.length - 1];
  const feedback =
    total >= 90
      ? defaultScoringConfig.feedbackRules.find((item) => item.when === "high")
      : total >= 60
        ? defaultScoringConfig.feedbackRules.find((item) => item.when === "mid")
        : defaultScoringConfig.feedbackRules.find((item) => item.when === "low");

  return {
    total,
    rank,
    feedback,
    breakdown: {
      clueDiscoveryScore,
      roleJudgementScore,
      reportScore,
      discoveredKeyCount,
      totalKeyCount: keyClues.length,
      directCauseCorrect: directCauseScore > 0,
      indirectCauseCorrect: indirectCauseScore > 0,
      correctAnswers,
      totalQuestions: caseData.reportQuestions.length,
      summaryScore,
    },
  };
}
