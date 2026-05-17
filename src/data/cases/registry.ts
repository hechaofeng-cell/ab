import { buildGeneratedImageUrl } from "@/lib/generated-image";
import type { CaseData } from "@/types/case";
import { yunyi732Case } from "@/data/cases/yunyi-732";
import { yunyi732HistoricalCases } from "@/data/cases/yunyi-732-history";
import { yunyi732Hotspots, yunyi732SentenceHints } from "@/data/cases/yunyi-732-gameplay";
import { yunyi732Visuals } from "@/data/cases/yunyi-732-visuals";

export interface HistoricalCaseCard {
  id: string;
  triggerClueId: string;
  title: string;
  factor: string;
  summary: string;
  lesson: string;
}

export interface EvidenceHotspot {
  id: string;
  label: string;
  top: string;
  left: string;
  clueId: string;
}

export interface EvidenceSentenceHint {
  lineIndex: number;
  clueId: string;
}

export interface CaseVisualSet {
  home: {
    hero: string;
    archive: string;
    approach: string;
  };
  briefing: {
    scene: string;
    route: string;
  };
  evidence: Record<string, string>;
  result: {
    timeline: string;
    investigationBoard: string;
  };
}

export interface CaseBundle {
  caseData: CaseData;
  visuals: CaseVisualSet;
  historicalCases: HistoricalCaseCard[];
  hotspots: Record<string, EvidenceHotspot[]>;
  sentenceHints: Record<string, EvidenceSentenceHint[]>;
  answerKey: {
    directClueId: string;
    indirectClueIds: string[];
    summaryKeywords: string[];
  };
  archiveLabel: string;
  archiveSummary: string;
  difficulty: string;
}

const hailan218Case: CaseData = {
  meta: {
    id: "case-hailan-218",
    slug: "hailan-218",
    title: "黑匣子剧场",
    subtitle: "海岚 218 航班低能见度复飞迟疑事故",
    aircraft: "双发窄体客机",
    route: "江州 -> 岚港",
    location: "岚港机场 28 号跑道入口外",
    themeId: "black-box-lab",
  },
  briefing: [
    "海岚 218 在低能见度和湿跑道条件下执行夜间进近时，于跑道入口前低高度触地后偏出跑道。",
    "初始资料显示天气持续恶化，但尚无证据表明存在单独足以致灾的极端气象。",
    "你的任务是从资料中判断：事故最直接的触发点是什么，背后的间接原因又是什么。",
  ],
  initialFacts: [
    "进近前 10 分钟，能见度和云底高度继续下降，最新通报较进近简报更差。",
    "机组直到决断高附近才讨论复飞，说明进近继续/复飞决策存在迟疑。",
    "跑道表面湿滑，但机场设施和导航信号均工作正常。",
  ],
  evidenceCategories: [
    { id: "cvr", label: "CVR 记录", description: "机组在低能见度进近中的通话与决策表述。" },
    { id: "weather", label: "天气资料", description: "机场最新天气、趋势变化与进近最低标准。" },
    { id: "ops", label: "运行文件", description: "机组进近简报、公司稳定进近与复飞标准。" },
    { id: "runway", label: "现场与轨迹", description: "跑道状态、接地点与最后阶段轨迹资料。" },
  ],
  clues: [
    {
      id: "clue-late-go-around",
      label: "低于决断高后仍继续不稳定进近，复飞启动过晚",
      description: "直接触发点更像是机组在已经不满足稳定标准时仍继续进近，并在极晚阶段才尝试复飞。",
      role: "direct",
      isKey: true,
    },
    {
      id: "clue-briefing-outdated",
      label: "机组未根据最新天气恶化信息重建进近最低标准",
      description: "天气持续变差，但进近决策仍主要依据较早的简报和惯性判断。",
      role: "root",
      isKey: true,
    },
    {
      id: "clue-unstable-policy",
      label: "稳定进近/复飞标准执行被心理预期削弱",
      description: "资料显示机组对“这次也许还能落地”的期待压过了标准化复飞门槛。",
      role: "root",
      isKey: true,
    },
    {
      id: "clue-visibility-drop",
      label: "能见度与云底持续下降",
      description: "天气并非唯一根因，但明显压缩了机组识别与决策窗口。",
      role: "contributing",
      isKey: true,
    },
    {
      id: "clue-wet-runway",
      label: "湿跑道增大了接地后偏出风险",
      description: "湿跑道放大了落地不稳和晚复飞带来的后果。",
      role: "contributing",
      isKey: false,
    },
    {
      id: "clue-late-callout",
      label: "复飞相关口令在极晚阶段才出现",
      description: "CVR 中的口令节奏显示复飞决定出现得太晚。",
      role: "surface",
      isKey: false,
    },
  ],
  evidence: [
    {
      id: "hailan-cvr-01",
      categoryId: "cvr",
      title: "决断高附近驾驶舱对话",
      mediaType: "text",
      summary: "CVR 显示机组直到接近最低标准时仍在犹豫是否继续进近。",
      content: [
        "副驾驶：灯光断断续续能看到，但还不稳定。",
        "机长：再看一下，继续一会儿，不行就复飞。",
        "副驾驶：高度快到最低了，现在还没完全建立。",
      ],
      clueIds: ["clue-late-go-around", "clue-late-callout"],
    },
    {
      id: "hailan-weather-01",
      categoryId: "weather",
      title: "终端区趋势天气更新",
      mediaType: "text",
      summary: "最新趋势天气比进近前简报更差，云底和能见度持续下降。",
      content: [
        "最新能见度已降至 1800 米，低于机组先前口头引用值。",
        "云底由 500 英尺下降至 300 英尺附近。",
        "无风切变警报，但湿跑道报告已更新。",
      ],
      clueIds: ["clue-visibility-drop", "clue-briefing-outdated"],
    },
    {
      id: "hailan-ops-01",
      categoryId: "ops",
      title: "进近简报与运行标准摘录",
      mediaType: "text",
      summary: "文件显示机组没有在最新天气恶化后重做稳定进近门槛判断。",
      content: [
        "机组起始简报引用的是 12 分钟前的天气数据。",
        "公司 SOP 要求在最低标准前未建立稳定进近应立即复飞。",
        "简报页未见针对后续恶化天气的重新确认记录。",
      ],
      clueIds: ["clue-briefing-outdated", "clue-unstable-policy"],
    },
    {
      id: "hailan-runway-01",
      categoryId: "runway",
      title: "最后阶段轨迹与接地点记录",
      mediaType: "text",
      summary: "最后阶段高度和轨迹表明飞机在未稳定状态下继续贴近跑道入口。",
      content: [
        "最后 20 秒下降率与跑道对准状态均不稳定。",
        "首次明显复飞意图出现在距离入口极近的位置。",
        "主轮接地点偏离正常接地带，后续制动空间不足。",
      ],
      clueIds: ["clue-late-go-around", "clue-wet-runway"],
    },
  ],
  reportQuestions: [
    {
      id: "question-direct-cause",
      prompt: "你认为本次事故最可能的直接原因是什么？",
      options: [
        { id: "a", label: "低于决断高后继续不稳定进近，复飞启动过晚" },
        { id: "b", label: "单一强风切变导致飞机不可恢复下沉" },
        { id: "c", label: "跑道灯光系统失效导致机组完全失去参照" },
      ],
      correctOptionId: "a",
      explanation: "资料更支持“继续不稳定进近并晚复飞”这一直接触发点，而不是单一外部环境瞬时致灾。",
    },
    {
      id: "question-indirect-cause",
      prompt: "你认为最关键的间接原因是什么？",
      options: [
        { id: "a", label: "机组没有根据最新天气恶化和稳定进近标准及时重做决策" },
        { id: "b", label: "机场没有提供跑道视程数据设备" },
        { id: "c", label: "飞机襟翼系统结构性卡滞" },
      ],
      correctOptionId: "a",
      explanation: "天气恶化本身不是全部答案，关键是机组没有把最新信息和稳定标准转化为及时复飞决策。",
    },
  ],
};

const hailan218Visuals: CaseVisualSet = {
  home: {
    hero: buildGeneratedImageUrl(
      "realistic aviation accident archive room, rainy night runway incident case board, low visibility approach photos, weather printouts, professional investigation control center, documentary realism, no text",
      "landscape_16_9",
    ),
    archive: buildGeneratedImageUrl(
      "realistic airline operations archive desk with weather trend reports, wet runway photos, cockpit transcript pages, investigation lamp, professional case file style, no text",
      "portrait_4_3",
    ),
    approach: buildGeneratedImageUrl(
      "commercial jet on night approach through mist and low cloud toward wet runway, runway lights blurred, realistic aviation safety training image, no text",
      "portrait_4_3",
    ),
  },
  briefing: {
    scene: buildGeneratedImageUrl(
      "night airport final approach under low visibility and rain mist, wet runway reflections, realistic accident reconstruction scene, no text",
      "landscape_16_9",
    ),
    route: buildGeneratedImageUrl(
      "approach path visualization showing unstable final approach and late go around attempt near runway threshold, realistic aviation briefing style, no text",
      "landscape_4_3",
    ),
  },
  evidence: {
    "hailan-cvr-01": buildGeneratedImageUrl(
      "realistic cockpit crew on stressful low visibility night approach, runway lights faint ahead, documentary style, no text",
      "landscape_16_9",
    ),
    "hailan-weather-01": buildGeneratedImageUrl(
      "aviation weather briefing display with deteriorating visibility, low cloud and rain, professional meteorology board, no text labels",
      "landscape_16_9",
    ),
    "hailan-ops-01": buildGeneratedImageUrl(
      "airline standard operating procedure folder and approach briefing sheets on desk, realistic operations documentation evidence, no text",
      "landscape_16_9",
    ),
    "hailan-runway-01": buildGeneratedImageUrl(
      "wet runway threshold with tire marks and late touchdown investigation markers, realistic airport incident forensic photo, no text",
      "landscape_16_9",
    ),
  },
  result: {
    timeline: buildGeneratedImageUrl(
      "aviation investigation board showing deteriorating weather, unstable approach, late go around and runway excursion sequence, realistic safety training board, no text",
      "landscape_16_9",
    ),
    investigationBoard: buildGeneratedImageUrl(
      "professional incident investigation board with weather charts, runway photos, cockpit notes and decision timeline, realistic archive style, no text",
      "landscape_4_3",
    ),
  },
};

const hailan218HistoricalCases: HistoricalCaseCard[] = [
  {
    id: "american-1420",
    triggerClueId: "clue-visibility-drop",
    title: "美国航空 1420 号班机",
    factor: "不利天气放大了最终进近风险",
    summary: "类似事故提醒我们，恶劣天气常常不是唯一根因，但会显著压缩修正窗口，放大错误决策的后果。",
    lesson: "调查天气相关事故时，要区分“天气本身”与“机组如何根据天气变化调整决策”这两个层面。",
  },
  {
    id: "air-france-358",
    triggerClueId: "clue-late-go-around",
    title: "法航 358 号班机",
    factor: "继续不稳定进近 / 晚复飞",
    summary: "类似案例说明，继续不稳定进近会把本可控事件推到极低容错区间，晚复飞往往来不及扭转局面。",
    lesson: "当资料显示机组在最低标准附近仍犹豫时，应优先审视稳定进近门槛是否被心理预期侵蚀。",
  },
  {
    id: "go-around-bias",
    triggerClueId: "clue-unstable-policy",
    title: "继续进近偏差的行业教训",
    factor: "标准执行弱化 / 继续进近倾向",
    summary: "在多起不稳定进近事故中，机组明知条件边缘却仍继续尝试落地，是非常常见的风险放大器。",
    lesson: "间接原因不一定是一个零件或天气数值，它也可能是对标准的迟疑执行和决策偏差。",
  },
];

const hailan218Hotspots: Record<string, EvidenceHotspot[]> = {
  "hailan-weather-01": [
    {
      id: "hailan-visibility-area",
      label: "能见度趋势",
      top: "36%",
      left: "58%",
      clueId: "clue-visibility-drop",
    },
  ],
  "hailan-ops-01": [
    {
      id: "hailan-sop-line",
      label: "稳定进近标准",
      top: "44%",
      left: "62%",
      clueId: "clue-unstable-policy",
    },
  ],
};

const hailan218SentenceHints: Record<string, EvidenceSentenceHint[]> = {
  "hailan-cvr-01": [
    { lineIndex: 1, clueId: "clue-late-go-around" },
    { lineIndex: 2, clueId: "clue-late-callout" },
  ],
  "hailan-weather-01": [
    { lineIndex: 0, clueId: "clue-briefing-outdated" },
    { lineIndex: 1, clueId: "clue-visibility-drop" },
  ],
  "hailan-runway-01": [{ lineIndex: 1, clueId: "clue-late-go-around" }],
};

const yuanfeng407Case: CaseData = {
  meta: {
    id: "case-yuanfeng-407",
    slug: "yuanfeng-407",
    title: "黑匣子剧场",
    subtitle: "远峰 407 航班进近模式误设低能量事故",
    aircraft: "双发宽体客机",
    route: "星港 -> 泽川",
    location: "泽川机场 02 号跑道短五边外",
    themeId: "black-box-lab",
  },
  briefing: [
    "远峰 407 在白天目视条件尚可的最终进近中出现明显低能量状态，最后阶段险些失速并重着陆。",
    "目前没有机械故障证据，调查重点转向自动化模式认知、监控职责和机组配合。",
    "你的任务是先看资料，再判断：最直接的触发点是什么，最关键的间接原因又是什么。",
  ],
  initialFacts: [
    "进近中自动化模式多次切换，速度保持并未按机组预期工作。",
    "机组两人对当前模式的理解似乎并不一致，监控口令也明显不足。",
    "天气良好，机场设施和飞机结构均无异常损伤记录。",
  ],
  evidenceCategories: [
    { id: "cvr", label: "CVR 记录", description: "驾驶舱沟通与关键口令节奏。" },
    { id: "automation", label: "自动化数据", description: "自动驾驶 / 自动油门 / 模式变化记录。" },
    { id: "training", label: "训练与程序", description: "机组近期训练记录与标准口令要求。" },
    { id: "approach", label: "进近资料", description: "最后阶段速度、高度和姿态变化。" },
  ],
  clues: [
    {
      id: "clue-low-energy-state",
      label: "最后进近进入低能量状态，速度保护未按预期建立",
      description: "最直接的危险点是飞机在短五边进入明显低能量状态，接近失速边缘。",
      role: "direct",
      isKey: true,
    },
    {
      id: "clue-mode-misread",
      label: "机组对自动化模式状态理解不一致",
      description: "关键背景原因更像是模式误判和错误预期，而不是单纯操纵粗糙。",
      role: "root",
      isKey: true,
    },
    {
      id: "clue-monitoring-breakdown",
      label: "监控职责弱化，关键速度/模式口令没有及时发出",
      description: "副驾驶对速度和模式的交叉监控不足，使问题持续放大。",
      role: "root",
      isKey: true,
    },
    {
      id: "clue-visual-good",
      label: "外界天气与目视条件基本正常",
      description: "这说明事故更应从自动化和人为因素找答案，而不是把责任推给天气。",
      role: "surface",
      isKey: false,
    },
    {
      id: "clue-mode-switches",
      label: "最后阶段模式切换频繁",
      description: "模式切换本身不是答案，但提示机组的模式感知和工作流已紊乱。",
      role: "surface",
      isKey: false,
    },
  ],
  evidence: [
    {
      id: "yuanfeng-cvr-01",
      categoryId: "cvr",
      title: "短五边驾驶舱通话",
      mediaType: "text",
      summary: "CVR 显示机组直到很晚才明确提到速度偏低和模式状态不确定。",
      content: [
        "副驾驶：速度有点掉，你那边自动油门还连着吗？",
        "机长：应该在，先把道保持住。",
        "副驾驶：模式看起来不太一样，速度还在往下。",
      ],
      clueIds: ["clue-low-energy-state", "clue-mode-misread"],
    },
    {
      id: "yuanfeng-automation-01",
      categoryId: "automation",
      title: "自动化模式变化摘录",
      mediaType: "text",
      summary: "自动驾驶和自动油门在最后阶段存在多次模式切换与脱开迹象。",
      content: [
        "最后 90 秒内，飞行指引模式发生 3 次切换。",
        "自动油门未持续维持目标进近速度。",
        "机组没有及时口头确认最新模式状态。",
      ],
      clueIds: ["clue-mode-switches", "clue-mode-misread"],
    },
    {
      id: "yuanfeng-training-01",
      categoryId: "training",
      title: "训练与标准口令记录",
      mediaType: "text",
      summary: "训练记录显示该机组近期自动化模式复训覆盖不足，标准监控口令执行也不稳定。",
      content: [
        "近期复训重点放在风切变程序，未单独覆盖该机型常见模式误读场景。",
        "SOP 要求在最终进近明确口头确认速度趋势与模式状态。",
        "本次 CVR 中相关确认和纠正口令明显缺失。",
      ],
      clueIds: ["clue-monitoring-breakdown", "clue-mode-misread"],
    },
    {
      id: "yuanfeng-approach-01",
      categoryId: "approach",
      title: "最后阶段速度与姿态记录",
      mediaType: "text",
      summary: "最后 30 秒速度持续低于目标值，飞机进入明显低能量状态。",
      content: [
        "目标速度以下偏差持续扩大，直至接近警戒区间。",
        "推力恢复动作明显滞后于速度衰减。",
        "天气与外部环境没有出现足以解释这一状态的异常变化。",
      ],
      clueIds: ["clue-low-energy-state", "clue-visual-good"],
    },
  ],
  reportQuestions: [
    {
      id: "question-direct-cause",
      prompt: "你认为本次事故最可能的直接原因是什么？",
      options: [
        { id: "a", label: "最后进近进入低能量状态，速度保护未按预期建立" },
        { id: "b", label: "突发强侧风导致航迹大幅偏离" },
        { id: "c", label: "前缘缝翼结构损坏导致升力骤降" },
      ],
      correctOptionId: "a",
      explanation: "所有资料都指向低能量状态和速度衰减，而不是机械结构破坏或天气突变。",
    },
    {
      id: "question-indirect-cause",
      prompt: "你认为最关键的间接原因是什么？",
      options: [
        { id: "a", label: "机组对自动化模式状态认知不一致，且交叉监控不足" },
        { id: "b", label: "机场跑道摩擦系数测量不准确" },
        { id: "c", label: "飞机燃油分配不平衡" },
      ],
      correctOptionId: "a",
      explanation: "天气正常且无机械故障证据，关键在于自动化模式误读与监控链条失效。",
    },
  ],
};

const yuanfeng407Visuals: CaseVisualSet = {
  home: {
    hero: buildGeneratedImageUrl(
      "realistic airline cockpit mode confusion investigation board, automation data screens, speed trend graphs, training documents, professional accident analysis room, no text",
      "landscape_16_9",
    ),
    archive: buildGeneratedImageUrl(
      "realistic aviation training desk with autopilot mode notes, crew training records, approach speed documents, forensic archive mood, no text",
      "portrait_4_3",
    ),
    approach: buildGeneratedImageUrl(
      "commercial jet on short final in daylight, slightly nose high low energy approach, runway ahead, realistic aviation safety training visual, no text",
      "portrait_4_3",
    ),
  },
  briefing: {
    scene: buildGeneratedImageUrl(
      "daytime airport final approach scene, commercial jet slightly unstable on short final, professional accident reconstruction visual, no text",
      "landscape_16_9",
    ),
    route: buildGeneratedImageUrl(
      "aviation briefing style low energy final approach schematic, speed trend and glide path deviation visual, no text",
      "landscape_4_3",
    ),
  },
  evidence: {
    "yuanfeng-cvr-01": buildGeneratedImageUrl(
      "realistic cockpit crew during final approach discussing automation and speed, bright instrument panel, documentary realism, no text",
      "landscape_16_9",
    ),
    "yuanfeng-automation-01": buildGeneratedImageUrl(
      "flight mode annunciator and autopilot display style training visual, changing mode states, realistic avionics panel, no text labels",
      "landscape_16_9",
    ),
    "yuanfeng-training-01": buildGeneratedImageUrl(
      "pilot training folders, SOP checklist and automation briefing notes on table, realistic airline training evidence photo, no text",
      "landscape_16_9",
    ),
    "yuanfeng-approach-01": buildGeneratedImageUrl(
      "final approach speed trend investigation visualization, cockpit and runway reference blended training graphic, realistic professional style, no text",
      "landscape_16_9",
    ),
  },
  result: {
    timeline: buildGeneratedImageUrl(
      "aviation human factors investigation board showing mode confusion to low energy final approach chain, realistic safety training wall, no text",
      "landscape_16_9",
    ),
    investigationBoard: buildGeneratedImageUrl(
      "professional investigation board with cockpit notes, automation displays, training records and speed trend evidence, realistic archive style, no text",
      "landscape_4_3",
    ),
  },
};

const yuanfeng407HistoricalCases: HistoricalCaseCard[] = [
  {
    id: "asiana-214",
    triggerClueId: "clue-mode-misread",
    title: "韩亚航空 214 号班机",
    factor: "自动化模式误解",
    summary: "类似事故提醒我们，机组对自动化当前状态的错误预期，可能在表面上看似平稳的进近中悄悄积累风险。",
    lesson: "调查自动化相关事故时，不仅要看系统有没有工作，还要看机组是否真正理解系统此刻在做什么。",
  },
  {
    id: "turkish-1951",
    triggerClueId: "clue-low-energy-state",
    title: "土耳其航空 1951 号班机",
    factor: "低能量状态 / 速度监控失效",
    summary: "多起事故都说明，当速度衰减和推力响应不匹配时，低高度阶段几乎没有太多修正时间。",
    lesson: "一旦资料显示速度偏差和推力恢复滞后，应把“低能量状态”视为极重要的直接危险信号。",
  },
  {
    id: "crew-monitoring",
    triggerClueId: "clue-monitoring-breakdown",
    title: "机组交叉监控失效的行业教训",
    factor: "监控职责弱化",
    summary: "在许多人为因素事故中，问题不是某个人单独操作错误，而是另一个人没有及时指出、确认和制止偏差。",
    lesson: "间接原因往往藏在角色分工、口令纪律和监控文化里，而不一定出现在硬件清单上。",
  },
];

const yuanfeng407Hotspots: Record<string, EvidenceHotspot[]> = {
  "yuanfeng-automation-01": [
    {
      id: "yuanfeng-mode-area",
      label: "模式变化区",
      top: "38%",
      left: "64%",
      clueId: "clue-mode-misread",
    },
  ],
  "yuanfeng-training-01": [
    {
      id: "yuanfeng-sop-area",
      label: "监控口令标准",
      top: "48%",
      left: "52%",
      clueId: "clue-monitoring-breakdown",
    },
  ],
};

const yuanfeng407SentenceHints: Record<string, EvidenceSentenceHint[]> = {
  "yuanfeng-cvr-01": [
    { lineIndex: 0, clueId: "clue-low-energy-state" },
    { lineIndex: 2, clueId: "clue-mode-misread" },
  ],
  "yuanfeng-automation-01": [
    { lineIndex: 0, clueId: "clue-mode-switches" },
    { lineIndex: 2, clueId: "clue-mode-misread" },
  ],
  "yuanfeng-training-01": [{ lineIndex: 2, clueId: "clue-monitoring-breakdown" }],
  "yuanfeng-approach-01": [
    { lineIndex: 0, clueId: "clue-low-energy-state" },
    { lineIndex: 2, clueId: "clue-visual-good" },
  ],
};

export const defaultCaseSlug = yunyi732Case.meta.slug;

export const caseBundles: Record<string, CaseBundle> = {
  [yunyi732Case.meta.slug]: {
    caseData: yunyi732Case,
    visuals: yunyi732Visuals,
    historicalCases: yunyi732HistoricalCases,
    hotspots: yunyi732Hotspots,
    sentenceHints: yunyi732SentenceHints,
    answerKey: {
      directClueId: "clue-rudder-jam",
      indirectClueIds: ["clue-part-mismatch", "clue-missing-check"],
      summaryKeywords: ["维修", "方向", "零件", "卡滞", "进近"],
    },
    archiveLabel: "MEC-732",
    archiveSummary: "机械类案例：从维护异常、错误零件到方向控制失效的调查路径。",
    difficulty: "中等",
  },
  [hailan218Case.meta.slug]: {
    caseData: hailan218Case,
    visuals: hailan218Visuals,
    historicalCases: hailan218HistoricalCases,
    hotspots: hailan218Hotspots,
    sentenceHints: hailan218SentenceHints,
    answerKey: {
      directClueId: "clue-late-go-around",
      indirectClueIds: ["clue-briefing-outdated", "clue-unstable-policy"],
      summaryKeywords: ["复飞", "进近", "天气", "标准", "能见度"],
    },
    archiveLabel: "WXR-218",
    archiveSummary: "天气决策类案例：天气不是唯一答案，关键看机组如何在边缘条件下决定继续还是复飞。",
    difficulty: "中等偏上",
  },
  [yuanfeng407Case.meta.slug]: {
    caseData: yuanfeng407Case,
    visuals: yuanfeng407Visuals,
    historicalCases: yuanfeng407HistoricalCases,
    hotspots: yuanfeng407Hotspots,
    sentenceHints: yuanfeng407SentenceHints,
    answerKey: {
      directClueId: "clue-low-energy-state",
      indirectClueIds: ["clue-mode-misread", "clue-monitoring-breakdown"],
      summaryKeywords: ["自动", "模式", "速度", "监控", "进近"],
    },
    archiveLabel: "HUM-407",
    archiveSummary: "人为因素类案例：聚焦自动化模式误解、交叉监控和低能量进近。",
    difficulty: "中等偏上",
  },
};

export const caseList = Object.values(caseBundles);

export function getCaseBundle(slug: string) {
  return caseBundles[slug] ?? caseBundles[defaultCaseSlug];
}
