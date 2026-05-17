import type { ScoringConfig } from "../../types/scoring";

export const defaultScoringConfig: ScoringConfig = {
  totalScore: 100,
  weights: {
    clueDiscovery: 40,
    roleJudgement: 20,
    reportAnswers: 40,
  },
  ranks: [
    {
      id: "senior-investigator",
      label: "Senior Investigator",
      minScore: 90,
      summary: "You identified the core failure chain and distinguished root causes from contributing factors.",
    },
    {
      id: "qualified-investigator",
      label: "Qualified Investigator",
      minScore: 75,
      summary: "Your conclusion is mostly accurate, with only minor gaps in the evidence chain.",
    },
    {
      id: "trainee-investigator",
      label: "Trainee Investigator",
      minScore: 60,
      summary: "You captured part of the event, but missed important links in the maintenance-to-failure path.",
    },
    {
      id: "needs-review",
      label: "Needs Review",
      minScore: 0,
      summary: "Your conclusion relies too much on surface signals and misses the deeper cause chain.",
    },
  ],
  feedbackRules: [
    {
      id: "low-score-feedback",
      when: "low",
      title: "Look beyond the surface event",
      message: "Do not stop at weather or pilot stress. Trace the evidence back to the system failure and maintenance pathway.",
    },
    {
      id: "mid-score-feedback",
      when: "mid",
      title: "Separate failure from context",
      message: "You are close. Make sure you distinguish direct mechanical failure from the conditions that made recovery harder.",
    },
    {
      id: "high-score-feedback",
      when: "high",
      title: "Solid investigation chain",
      message: "You correctly linked the physical failure, the maintenance breakdown, and the approach conditions into one coherent chain.",
    },
  ],
};
