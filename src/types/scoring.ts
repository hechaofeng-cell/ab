export interface ScoreWeights {
  clueDiscovery: number;
  roleJudgement: number;
  reportAnswers: number;
}

export interface RankRule {
  id: string;
  label: string;
  minScore: number;
  summary: string;
}

export interface ScoreFeedbackRule {
  id: string;
  when: "low" | "mid" | "high";
  title: string;
  message: string;
}

export interface ScoringConfig {
  totalScore: number;
  weights: ScoreWeights;
  ranks: RankRule[];
  feedbackRules: ScoreFeedbackRule[];
}
