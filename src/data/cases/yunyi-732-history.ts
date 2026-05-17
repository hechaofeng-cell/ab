export interface HistoricalCaseCard {
  id: string;
  triggerClueId: string;
  title: string;
  factor: string;
  summary: string;
  lesson: string;
}

export const yunyi732HistoricalCases: HistoricalCaseCard[] = [
  {
    id: "alaska-261",
    triggerClueId: "clue-part-mismatch",
    title: "阿拉斯加航空 261 号班机",
    factor: "维护缺陷 / 关键部件维护失当",
    summary:
      "这起事故暴露了关键飞控部件维护管理、检查和记录失效的巨大风险。虽然机理不同，但都体现出维护环节的问题可能在飞行后期演变成灾难。",
    lesson:
      "调查维护问题时，不能只看“有没有维修”，还要看零件是否匹配、程序是否合规、复核是否真正执行。",
  },
  {
    id: "usair-427",
    triggerClueId: "clue-rudder-jam",
    title: "全美航空 427 号班机",
    factor: "方向舵系统异常 / 控制失效",
    summary:
      "该事故让行业更加重视方向舵控制系统异常对飞机姿态的快速破坏能力，尤其是在低高度阶段，机组处置窗口极短。",
    lesson:
      "当调查指向方向控制异常时，应优先检查控制链路、响应滞后、受限运动和极端偏转风险。",
  },
  {
    id: "american-1420",
    triggerClueId: "clue-crosswind",
    title: "美国航空 1420 号班机",
    factor: "不利天气 / 进近阶段工作负荷过高",
    summary:
      "这起事故说明，不利天气未必是根本原因，但它会显著压缩机组判断和修正的时间窗口，放大其他故障后果。",
    lesson:
      "在事故归因中，天气往往更适合作为促成因素，而不是替代真正的系统性根因。",
  },
];
