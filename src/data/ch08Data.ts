import { EmblemKind } from '../components/MarkEmblem';

export interface FlashcardItem {
  id: string;
  category: '認證與分類' | '國際性標章' | '全國性與3章1Q' | '地方與其他驗證';
  pageRef: string;
  emblem: EmblemKind;
  frontTitle: string;
  frontSubtitle: string;
  backSummary: string;
  keyPoints: string[];
  examTip: string;
}

export interface McqQuestion {
  id: number;
  category: string;
  pageRef: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface EssayQuestion {
  id: number;
  pageRef: string;
  title: string;
  prompt: string;
  keywords: string[];
  rubricPoints: string[];
  referenceAnswer: string;
}

export interface ScenarioStep {
  id: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export interface ScenarioCase {
  id: string;
  title: string;
  role: string;
  emblem: EmblemKind;
  pageRefs: string;
  background: string;
  steps: ScenarioStep[];
  takeaway: string;
}

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-1',
    category: '認證與分類',
    pageRef: 'P.2',
    emblem: 'categories',
    frontTitle: '我國食品驗證標章三大分類',
    frontSubtitle: '依適用層級區分為哪三類？各有哪些代表標章？',
    backSummary: '我國目前食品驗證標章計有三大類：國際性、全國性、地方性。',
    keyPoints: [
      '一、國際性：ISO 22000、FSSC 22000、SQF、BRC',
      '二、全國性：HACCP、TQF、CAS',
      '三、地方性：GHP 優良餐廳（餐飲衛生管理分級評核）',
    ],
    examTip: '注意 HACCP 同時出現在全國性驗證（衛福部主政）與國際性驗證（申請 ISO 22000 常加附授予）中。',
  },
  {
    id: 'fc-2',
    category: '認證與分類',
    pageRef: 'P.3-4',
    emblem: 'accreditation',
    frontTitle: '「認證」與「驗證」之區別',
    frontSubtitle: '誰是認證單位？誰是驗證單位？兩者程序有何不同？',
    backSummary: '「認證」是上級認定驗證機構的能力；「驗證」是驗證機構查核食品業者是否合規。',
    keyPoints: [
      '認證（Accreditation）：中央主管機關或國際組織指定之機構，對有能力辦理食品安全衛生管理系統驗證者予以「認定」之程序。',
      '認證單位：政府機關、財團法人全國認證基金會（TAF, Taiwan Accreditation Foundation）。',
      '驗證（Certification）：驗證機構對食品業者「查核證明」其符合食品安全衛生管理所進行之程序。',
      '驗證單位：TQF 協會、CAS 協會、食品工業發展研究所、中華穀類食品工業技術研究所。',
    ],
    examTip: '口訣：「認」機構（TAF → 驗證單位）、「驗」業者（驗證單位 → 食品/餐飲業者）。',
  },
  {
    id: 'fc-3',
    category: '國際性標章',
    pageRef: 'P.5',
    emblem: 'fssc22000',
    frontTitle: 'FSSC 22000',
    frontSubtitle: '以哪項標準為基礎？獲得哪個國際組織認可？',
    backSummary: '以 ISO 22000 為基礎發展出的食品安全計畫，受歐盟食品飲料業聯盟支持並獲 GFSI 認可。',
    keyPoints: [
      '依據多項既有國際標準而設置，是目前各國食品業者積極爭取的國際食品安全系統驗證。',
      '獲得 GFSI（Global Food Safety Initiative，全球食品安全倡議）認可。',
      '受到歐盟食品飲料業聯盟（FoodDrinkEurope）支持。',
    ],
    examTip: '看到「ISO 22000 為基礎 + 歐盟食品飲料業聯盟支持 + GFSI 認可」，答案就是 FSSC 22000。',
  },
  {
    id: 'fc-4',
    category: '國際性標章',
    pageRef: 'P.5-6',
    emblem: 'iso22000',
    frontTitle: 'ISO 22000 與 HACCP 之關聯',
    frontSubtitle: '申請 ISO 22000 通過後通常會同時取得什麼？',
    backSummary: '現在廠商只要申請 ISO 22000，如獲驗證通過後，一般都會加附授予 HACCP。',
    keyPoints: [
      'ISO 22000 屬於國際性食品安全管理系統標準，也是 FSSC 22000 的核心基礎。',
      '廠商取得 ISO 22000 驗證通過時，實務上通常會一併加附授予 HACCP 證明。',
    ],
    examTip: '區分：ISO 22000 加附 HACCP 屬於國際驗證實務；衛福部食藥署主政的 HACCP 則是全國性強迫/驗證制度。',
  },
  {
    id: 'fc-5',
    category: '國際性標章',
    pageRef: 'P.6',
    emblem: 'sqf',
    frontTitle: 'SQF（安全品質食品）',
    frontSubtitle: 'Safe Quality Food 證書代表業者已完成哪三個部分？',
    backSummary: '取得 SQF 證書表示業者同時完成了基本原則、HACCP 管制系統與組織品質管理體系三大構面。',
    keyPoints: [
      '1. Food Safety Fundamentals（食品安全基本原則）',
      '2. HACCP Food Safety Plans（食品安全管制系統）',
      '3. Quality Management Systems（組織品質管理體系）',
    ],
    examTip: '台灣用的是 TQF，不是 SQF！SQF 強調安全（Safety）與品質（Quality）並重。',
  },
  {
    id: 'fc-6',
    category: '國際性標章',
    pageRef: 'P.7',
    emblem: 'brc',
    frontTitle: 'BRC 食品安全標準',
    frontSubtitle: '由哪個機構制定？主要適用於哪個區域的市場？',
    backSummary: '由英國零售商協會（British Retail Consortium）制定，是大英國協國家特有的驗證。',
    keyPoints: [
      '與 SQF 同等級，是大英國協國家特有的驗證，食品銷往大英國協國家若有 BRC 會方便許多。',
      '全名：英國零售商協會―食品安全標準（BRC Global Standard for Food Safety）。',
      '原用以評估英國零售商自有品牌食品的安全性，現已成為國際公認規範，用於評估零售商供應商及建立品牌生產標準。',
    ],
    examTip: '關鍵字：「大英國協國家」、「英國零售商自有品牌食品」。',
  },
  {
    id: 'fc-7',
    category: '全國性與3章1Q',
    pageRef: 'P.8-11',
    emblem: 'tqf',
    frontTitle: 'TQF 台灣優良食品標章',
    frontSubtitle: '前身為何？誰主政與執行驗證？標章設計有何意象？',
    backSummary: '經濟部工業局於 2015 年 9 月 23 日廢止「食品 GMP」後，改由民間 TQF 協會接手推廣。',
    keyPoints: [
      '主政單位：台灣優良食品發展協會（TQF 協會，Taiwan Quality Food Association）。',
      '執行驗證：財團法人食品工業發展研究所、財團法人中華穀類食品工業技術研究所（與穀類相關食品）。',
      '特色：自願性參加。以「安心滿意的微笑」為初始概念，微笑舔舌頭 YUMMY 形象；笑臉內兩個形象化人形呈現互相扶持意象，展現台灣食品產業共同努力自主管理的決心。',
    ],
    examTip: '必考日期：2015 年 9 月 23 日廢止食品 GMP；且「台灣不是 SQF，是 TQF」。',
  },
  {
    id: 'fc-8',
    category: '全國性與3章1Q',
    pageRef: 'P.9-10',
    emblem: 'cas',
    frontTitle: 'CAS 台灣優良農產品標章',
    frontSubtitle: '主政機關、推廣單位、驗證條件與核心特色為何？',
    backSummary: '行政院農委會主政，CAS 協會負責推廣，強調以「國產農產品」為原料且自願性參加。',
    keyPoints: [
      '主政單位：行政院農業委員會；執行推廣：財團法人台灣優良農產品發展協會（CAS 協會）。',
      '驗證機構：經由認證機構辦理驗證（例如：財團法人食品工業發展研究所）。',
      '四大要件與特色：1. 自願性參加；2. 以國產農產品為原料；3. 品質成分規格合乎國家標準；4. 衛生安全合乎食品衛生相關法規標準；5. 包裝完整、標示清楚。',
    ],
    examTip: 'CAS 與 TQF 最大差異之一：CAS 必須「以國產農產品為原料」。',
  },
  {
    id: 'fc-9',
    category: '全國性與3章1Q',
    pageRef: 'P.9-10',
    emblem: 'haccp',
    frontTitle: '全國性 HACCP（食品安全管制系統）',
    frontSubtitle: '是否有標章？由誰主政？哪七大食品業別屬強迫性辦理？',
    backSummary: '衛生福利部食品藥物管理署主政，「目前沒有標章，只有驗證」，特定七類業別強制實施。',
    keyPoints: [
      '主政單位：衛生福利部食品藥物管理署；驗證機構例如財團法人食品工業發展研究所。',
      '經公告指定屬強迫性辦理之七大食品業別：1. 餐盒食品工廠、2. 水產食品業、3. 乳品加工食品業、4. 肉品加工業、5. 國際觀光旅館之餐廳、6. 五星級旅館業、7. 供應鐵路運輸旅客餐食之餐盒食品業。',
      '實務上，現在具一定規模的食品業均已實施 HACCP。',
    ],
    examTip: '常考陷阱題：TQF 與 CAS 屬「自願性」且有標章；國內 HACCP 屬公告業別「強迫性」，且「目前沒有標章，只有驗證」。',
  },
  {
    id: 'fc-10',
    category: '全國性與3章1Q',
    pageRef: 'P.11',
    emblem: 'threeoneq',
    frontTitle: '學校午餐「3章1Q」食材制度',
    frontSubtitle: '國內國中小學學校午餐必須購買的 3章1Q 分別指什麼？',
    backSummary: '3章指「產銷履歷、有機農產品、CAS台灣優良農產品」；1Q 指「生產責任追溯制度（QR Code）」。',
    keyPoints: [
      '章一：產銷履歷農產品（TAP）',
      '章二：有機農產品（TAIWAN ORGANIC）',
      '章三：台灣優良農產品（CAS）',
      '1Q：生產責任追溯制度（臺灣農產生產追溯條碼 QR Code）',
    ],
    examTip: '注意「TQF」與「GHP」不在 3章1Q 之內，3章皆屬農委會農漁畜產品體系。',
  },
  {
    id: 'fc-11',
    category: '地方與其他驗證',
    pageRef: 'P.12',
    emblem: 'ghp',
    frontTitle: 'GHP 餐飲衛生管理分級評核標章',
    frontSubtitle: 'GHP 英文全名是什麼？由哪個層級機關辦理？分級為何？',
    backSummary: 'GHP 為「食品良好衛生規範準則」（Food Good Hygienic Practices），屬地方性認證標章。',
    keyPoints: [
      '英文全稱：Food Good Hygienic Practices（食品良好衛生規範準則）。',
      '辦理單位：餐飲業目前 GHP 認證標章，大多由「地方衛生局」自行辦理。',
      '標章等級：分為「優（EXCELLENT）」與「良（GOOD）」兩級，標示年份與局徽。',
    ],
    examTip: '只要題目出現「餐飲衛生管理分級評核」或「地方衛生局辦理」，即指 GHP 地方性認證標章。',
  },
  {
    id: 'fc-12',
    category: '地方與其他驗證',
    pageRef: 'P.13',
    emblem: 'organic',
    frontTitle: '有機食品驗證',
    frontSubtitle: '主政機關為何？目前核可的驗證機構有幾個？',
    backSummary: '主政機關為行政院農業委員會，經其認證機構辦理驗證，目前核可驗證機構共有 11 個。',
    keyPoints: [
      '主政機關：行政院農業委員會。',
      '驗證制度：經由行政院農業委員會認證機構辦理驗證。',
      '核可家數：目前核可驗證機構有 11 個。',
    ],
    examTip: '記住數字「11 個」核可驗證機構，且主政機關為農委會。',
  },
  {
    id: 'fc-13',
    category: '地方與其他驗證',
    pageRef: 'P.13',
    emblem: 'green',
    frontTitle: '綠色餐廳驗證',
    frontSubtitle: '綠色餐廳由哪兩個層級的環保單位主政？',
    backSummary: '主政機關為「行政院環境保護署」及「各縣市政府環境保護局」。',
    keyPoints: [
      '主政機關：行政院環境保護署、各縣市政府環境保護局。',
      '與衛生局辦理的 GHP 餐飲衛生分級不同，綠色餐廳屬於環保署／環保局體系的綠色消費推動。',
    ],
    examTip: '對比記憶：GHP 餐廳 → 地方衛生局；綠色餐廳 → 環保署與各縣市政府環保局。',
  },
  {
    id: 'fc-14',
    category: '地方與其他驗證',
    pageRef: 'P.14',
    emblem: 'health',
    frontTitle: '健康食品標章（雙軌審查）',
    frontSubtitle: '主政機關為何？「個案審查」與「規格標準審查」字號有何不同？',
    backSummary: '由衛生福利部食品藥物管理署主政，分為「個案審查（A字號）」與「規格標準審查（規字號）」。',
    keyPoints: [
      '主政機關：衛生福利部食品藥物管理署。',
      '個案審查：字號為「衛署健食字第 A00000 號」（左圖，需逐案審查科學證據）。',
      '規格標準審查：字號為「衛署健食規字第 000000 號」（右圖，如魚油、紅麴等已訂規格標準者）。',
    ],
    examTip: '必考細節：「規字」代表規格標準審查，課本舉例為「魚油、紅麴」；「A 字」代表個案審查。',
  },
];

export const MCQ_QUESTIONS: McqQuestion[] = [
  {
    id: 1,
    category: '標章分類',
    pageRef: 'P.2',
    question: '依據我國現行制度，食品驗證標章共可區分為哪三大類？',
    options: [
      '國際性、全國性、地方性',
      '強制性、半強制性、鼓勵性',
      '中央級、企業級、零售級',
      '農產類、畜產類、加工類',
    ],
    correctIndex: 0,
    explanation: '我國目前食品驗證標章計有三類：一、國際性（如 ISO 22000、FSSC 22000、SQF、BRC）；二、全國性（如 HACCP、TQF、CAS）；三、地方性（如 GHP 優良餐廳）。',
  },
  {
    id: 2,
    category: '標章分類',
    pageRef: 'P.2',
    question: '下列哪一組驗證標章「全部」屬於我國分類中的「國際性」食品驗證標章？',
    options: [
      'CAS、TQF、GHP',
      'ISO 22000、FSSC 22000、SQF、BRC',
      'HACCP、TQF、BRC',
      'FSSC 22000、CAS、TAP',
    ],
    correctIndex: 1,
    explanation: 'ISO 22000、FSSC 22000、SQF、BRC 皆列於國際性驗證標章；CAS 與 TQF 屬全國性；GHP 優良餐廳屬地方性。',
  },
  {
    id: 3,
    category: '認證與驗證',
    pageRef: 'P.3',
    question: '關於「認證」與「驗證」之定義區別，下列敘述何者正確？',
    options: [
      '認證是指驗證機構對食品業者查核證明的程序',
      '驗證是指中央主管機關對驗證機構予以認定的程序',
      '認證是指中央主管機關或國際組織指定之機構，對有能力辦理驗證者予以認定之程序',
      '認證與驗證皆由食品業者自行向消費者宣告即可',
    ],
    correctIndex: 2,
    explanation: '「認證」是對有能力辦理食品安全衛生管理系統驗證者予以「認定」之程序；「驗證」才是驗證機構對食品業者「查核證明」其符合管理規定之程序。',
  },
  {
    id: 4,
    category: '認證與驗證',
    pageRef: 'P.4',
    question: '在認證與驗證體系架構中，下列哪一個單位屬於「認證單位（Accreditation Body）」而非驗證單位？',
    options: [
      '財團法人食品工業發展研究所',
      '財團法人中華穀類食品工業技術研究所',
      '台灣優良食品發展協會（TQF）',
      '財團法人全國認證基金會（TAF）',
    ],
    correctIndex: 3,
    explanation: '政府機關與財團法人全國認證基金會（TAF）屬於「認證單位」；TQF、CAS、食品工業發展研究所、穀類食品工業技術研究所屬於「驗證單位」。',
  },
  {
    id: 5,
    category: '國際性標章',
    pageRef: 'P.5',
    question: '下列關於 FSSC 22000 的敘述，何者正確？',
    options: [
      '是以 GHP 準則為基礎發展的地方性餐飲計畫',
      '以 ISO 22000 為基礎發展，受歐盟食品飲料業聯盟支持，並獲得 GFSI 認可',
      '是大英國協國家特有的零售商自有品牌評估標準',
      '僅適用於台灣國中小學學校午餐採購',
    ],
    correctIndex: 1,
    explanation: 'FSSC 22000 是以 ISO 22000 為基礎發展出的食品安全計畫，受歐盟食品飲料業聯盟支持並獲得全球食品安全倡議（GFSI）認可。',
  },
  {
    id: 6,
    category: '國際性標章',
    pageRef: 'P.5',
    question: 'FSSC 22000 獲得國際組織「GFSI」認可，請問 GFSI 的中文全稱為何？',
    options: [
      '全球食品法規標準局',
      '全球食品安全倡議',
      '國際農業食品發展聯盟',
      '全球食品零售檢驗協會',
    ],
    correctIndex: 1,
    explanation: 'GFSI 全名為 Global Food Safety Initiative，即「全球食品安全倡議」。',
  },
  {
    id: 7,
    category: '國際性標章',
    pageRef: 'P.6',
    question: '現在食品廠商只要申請「ISO 22000」並獲驗證通過後，實務上一般都會加附授予哪一項證書？',
    options: ['CAS', 'GHP', 'HACCP', 'BRC'],
    correctIndex: 2,
    explanation: '依據教材第 6 頁，廠商只要申請 ISO 22000，如獲驗證通過後，一般都會加附授予 HACCP。',
  },
  {
    id: 8,
    category: '國際性標章',
    pageRef: 'P.6',
    question: '業者若取得 SQF（Safe Quality Food）證書，表示已完成三個部分，下列何者「不包含」在內？',
    options: [
      'Food Safety Fundamentals（食品安全基本原則）',
      'HACCP Food Safety Plans（食品安全管制系統）',
      'Quality Management Systems（組織品質管理體系）',
      'Domestic Agricultural Origin（國產農產品原料比例檢核）',
    ],
    correctIndex: 3,
    explanation: 'SQF 證書包含三個部分：1. 食品安全基本原則、2. 食品安全管制系統、3. 組織品質管理體系；以國產農產品為原料則是台灣 CAS 的要求。',
  },
  {
    id: 9,
    category: '國際性標章',
    pageRef: 'P.7',
    question: '若台灣食品廠商計畫將產品銷往「大英國協國家」或供應英國零售商自有品牌食品，取得哪一項驗證會方便許多？',
    options: ['BRC', 'TQF', 'CAS', 'GHP'],
    correctIndex: 0,
    explanation: 'BRC（英國零售商協會）與 SQF 同等級，是大英國協國家特有的驗證，由英國零售商協會制定，最初用以評估英國零售商自有品牌食品的安全性。',
  },
  {
    id: 10,
    category: '全國性標章',
    pageRef: 'P.8 / P.11',
    question: '經濟部工業局於 2015 年 9 月 23 日宣布廢止「食品 GMP」後，改由哪一個民間協會接手繼續推廣？',
    options: [
      'SQF 協會',
      'TQF 協會（台灣優良食品發展協會）',
      'CAS 協會（台灣優良農產品發展協會）',
      'BRC 協會（英國零售商協會）',
    ],
    correctIndex: 1,
    explanation: '經濟部工業局於 2015 年 9 月 23 日廢止「食品 GMP」，改由民間 TQF 協會接手繼續推廣 TQF 標章（台灣不是 SQF，是 TQF）。',
  },
  {
    id: 11,
    category: '全國性標章',
    pageRef: 'P.8 / P.10',
    question: '關於 TQF 標章圖案設計的意象描述，下列何者正確？',
    options: [
      '以綠色麥穗象徵台灣本土農業永續發展',
      '以藍色地球經緯線代表跨國物流與海關通關便利',
      '以安心滿意的微笑舔舌頭 YUMMY 形象，與兩個互相扶持人形展現自主管理決心',
      '以白色廚師帽內含「優」與「良」字樣區分餐飲等級',
    ],
    correctIndex: 2,
    explanation: 'TQF 標章以安心滿意的微笑為初始概念，微笑舔舌頭 YUMMY 的形象與笑臉內兩個互相扶持的人形，展現台灣食品產業共同努力自主管理的決心。',
  },
  {
    id: 12,
    category: '全國性標章',
    pageRef: 'P.9',
    question: 'TQF 標章中，針對「與穀類相關之食品」，主要由哪兩家機構負責執行驗證工作？',
    options: [
      'TAF 與地方衛生局',
      '食品工業發展研究所與中華穀類食品工業技術研究所',
      'CAS 協會與環保署',
      '食品藥物管理署與英國零售商協會',
    ],
    correctIndex: 1,
    explanation: 'TQF 由台灣優良食品發展協會主政，並由財團法人食品工業發展研究所及財團法人中華穀類食品工業技術研究所（與穀類相關之食品）負責執行驗證工作。',
  },
  {
    id: 13,
    category: '全國性標章',
    pageRef: 'P.9-10',
    question: '下列關於 CAS 台灣優良農產品標章的敘述，何者「錯誤」？',
    options: [
      '由行政院農業委員會主政，CAS 協會負責執行推廣',
      '屬於自願性參加的驗證制度',
      '必須以國產農產品為原料，且品質成分合乎國家標準',
      '屬於政府公告之強迫性辦理標章，未取得者不得販售農產品',
    ],
    correctIndex: 3,
    explanation: 'CAS 與 TQF 皆屬於「自願性參加」，並非強迫性辦理；CAS 主政機關為行政院農業委員會，需以國產農產品為原料。',
  },
  {
    id: 14,
    category: '全國性驗證',
    pageRef: 'P.9',
    question: '我國由衛生福利部食品藥物管理署主政的全國性 HACCP 制度，目前標章發放現況為何？',
    options: [
      '統一核發黃底紅字微笑標章',
      '統一核發藍綠雙色小綠人標章',
      '目前沒有標章，只有驗證',
      '由地方環保局統一核發優良分級貼紙',
    ],
    correctIndex: 2,
    explanation: '依據教材第 9 頁表格，衛生福利部食品藥物管理署主政的 HACCP「目前沒有標章，只有驗證」。',
  },
  {
    id: 15,
    category: '全國性驗證',
    pageRef: 'P.10',
    question: '下列哪一項業別「不屬於」衛福部公告指定強迫性辦理 HACCP 的七大食品業別？',
    options: [
      '餐盒食品工廠與供應鐵路運輸旅客餐食之餐盒食品業',
      '水產食品業、乳品加工食品業與肉品加工業',
      '國際觀光旅館之餐廳與五星級旅館業',
      '一般社區巷弄傳統早餐店與手搖飲料攤位',
    ],
    correctIndex: 3,
    explanation: '強迫性辦理 HACCP 的七類為：1.餐盒食品工廠、2.水產食品業、3.乳品加工食品業、4.肉品加工業、5.國際觀光旅館之餐廳、6.五星級旅館業、7.供應鐵路運輸旅客餐食之餐盒食品業。',
  },
  {
    id: 16,
    category: '學校午餐制度',
    pageRef: 'P.11',
    question: '目前國內國中小學的學校午餐規定必須購買「3章1Q」食材，請問其中的「3章」是指哪三個標章？',
    options: [
      'TQF、HACCP、GHP',
      '產銷履歷（TAP）、有機農產品、台灣優良農產品（CAS）',
      'ISO 22000、FSSC 22000、SQF',
      '健康食品標章、綠色餐廳標章、食品 GMP',
    ],
    correctIndex: 1,
    explanation: '3章1Q 的「3章」為：產銷履歷農產品（TAP）、有機農產品、台灣優良農產品（CAS）；「1Q」則是生產責任追溯制度（QR Code）。',
  },
  {
    id: 17,
    category: '地方性標章',
    pageRef: 'P.12',
    question: '餐飲業的「餐飲衛生管理分級評核標章（GHP）」通常分為「優」與「良」兩級，大多由哪一個機關自行辦理？',
    options: [
      '地方衛生局',
      '行政院農業委員會',
      '經濟部工業局',
      '財團法人全國認證基金會（TAF）',
    ],
    correctIndex: 0,
    explanation: 'GHP 是食品良好衛生規範準則（Food Good Hygienic Practices）的簡稱，餐飲業目前 GHP 認證標章大多由「地方衛生局」自行辦理。',
  },
  {
    id: 18,
    category: '其他驗證',
    pageRef: 'P.13',
    question: '我國「有機食品」的主政機關為何？目前經認證核可的驗證機構共有幾個？',
    options: [
      '衛生福利部食品藥物管理署；共有 5 個',
      '行政院環境保護署；共有 8 個',
      '行政院農業委員會；目前核可驗證機構有 11 個',
      '經濟部標準檢驗局；目前核可驗證機構有 15 個',
    ],
    correctIndex: 2,
    explanation: '有機食品主政機關為行政院農業委員會，經由農委會認證機構辦理驗證，目前核可驗證機構有 11 個。',
  },
  {
    id: 19,
    category: '其他驗證',
    pageRef: 'P.13',
    question: '下列關於「綠色餐廳」驗證之主政機關，何者正確？',
    options: [
      '衛生福利部食品藥物管理署、地方衛生局',
      '行政院環境保護署、各縣市政府環境保護局',
      '行政院農業委員會、CAS 協會',
      '台灣優良食品發展協會（TQF）',
    ],
    correctIndex: 1,
    explanation: '綠色餐廳主政機關為「行政院環境保護署、各縣市政府環境保護局」。',
  },
  {
    id: 20,
    category: '其他驗證',
    pageRef: 'P.14',
    question: '健康食品標章分為「個案審查」與「規格標準審查」兩類，下列配對何者正確？',
    options: [
      '個案審查為「衛署健食字第A00000號」；規格標準審查為「衛署健食規字第000000號」（如魚油、紅麴）',
      '個案審查為「衛署健食規字第000000號」；規格標準審查為「衛署健食字第A00000號」',
      '健康食品標章由行政院農業委員會核發，魚油屬個案審查',
      '個案審查與規格標準審查皆使用完全相同的許可證字號格式',
    ],
    correctIndex: 0,
    explanation: '健康食品標章由衛福部食藥署主政：個案審查字號為「衛署健食字第A00000號」；規格標準審查字號為「衛署健食規字第000000號」，目前包含魚油、紅麴等。',
  },
];

export const ESSAY_QUESTIONS: EssayQuestion[] = [
  {
    id: 1,
    pageRef: 'P.3-4',
    title: '問答題一：認證與驗證之核心區別及單位架構',
    prompt:
      '請說明食品安全管理體系中「認證（Accreditation）」與「驗證（Certification）」的定義差異，並分別列舉我國的「認證單位」與「驗證單位」代表機構。',
    keywords: ['中央主管機關', '國際組織', '認定', '查核證明', 'TAF', '食品工業發展研究所', 'TQF', 'CAS'],
    rubricPoints: [
      '正確寫出「認證」是對有能力辦理驗證之機構予以認定（2分）',
      '正確寫出「驗證」是驗證機構對食品業者進行查核證明（2分）',
      '列出認證單位：政府機關、財團法人全國認證基金會（TAF）（3分）',
      '列出驗證單位：TQF 協會、CAS 協會、食品工業發展研究所、穀類食品工業技術研究所（3分）',
    ],
    referenceAnswer:
      '1. 認證之定義：指中央主管機關或國際組織指定之機構，對有能力辦理食品安全衛生管理系統驗證者予以「認定」之程序。\n2. 驗證之定義：指驗證機構對食品業者「查核證明」其符合食品安全衛生管理所進行之程序。\n3. 認證單位代表：政府機關、財團法人全國認證基金會（TAF）。\n4. 驗證單位代表：TQF（台灣優良食品發展協會）、CAS（台灣優良農產品發展協會）、財團法人食品工業發展研究所、財團法人中華穀類食品工業技術研究所（負責提供食品與餐飲業者驗證並取得優良標章）。',
  },
  {
    id: 2,
    pageRef: 'P.8-11',
    title: '問答題二：TQF、CAS 與全國性 HACCP 之制度比較',
    prompt:
      '請從「主政單位」、「參加性質（自願性或強迫性）」及「適用對象／特色」三個面向，比較我國全國性驗證 TQF、CAS 與 HACCP 的差異，並簡述 TQF 與已廢止食品 GMP 的關係。',
    keywords: ['TQF', 'CAS', 'HACCP', '自願性', '強迫性', '國產農產品', '食藥署', '農委會', '2015', 'GMP'],
    rubricPoints: [
      '說明 TQF 由 TQF 協會主政、自願參加，並接手 2015/9/23 廢止的食品 GMP（3分）',
      '說明 CAS 由農委會主政、CAS 協會推廣、自願參加且須以國產農產品為原料（3分）',
      '說明 HACCP 由衛福部食藥署主政、無標章只有驗證，且特定七大業別屬強迫性辦理（4分）',
    ],
    referenceAnswer:
      '1. TQF：由台灣優良食品發展協會（TQF 協會）主政，屬「自願性參加」，由食品工業發展研究所及中華穀類所執行驗證；經濟部工業局於 2015 年 9 月 23 日廢止「食品 GMP」後，改由民間 TQF 協會接手推廣，標章以微笑舔舌頭 YUMMY 與兩人互相扶持意象代表產業自主管理。\n2. CAS：由行政院農業委員會主政、CAS 協會推廣，屬「自願性參加」，特色為必須以「國產農產品」為原料，並符合國家標準、衛生法規及包裝標示清楚。\n3. HACCP（全國性）：由衛生福利部食品藥物管理署主政，「目前沒有標章，只有驗證」；針對公告指定之七大業別（餐盒食品工廠、水產食品業、乳品加工食品業、肉品加工業、國際觀光旅館之餐廳、五星級旅館業、供應鐵路運輸旅客餐食之餐盒食品業）屬「強迫性辦理」。',
  },
  {
    id: 3,
    pageRef: 'P.11-14',
    title: '問答題三：學校午餐 3章1Q 與健康食品／地方性驗證應用',
    prompt:
      '請完整寫出國內國中小學學校午餐必須採購的「3章1Q」食材內容；另請說明「健康食品標章」的兩種審查制度字號差異，以及地方衛生局負責辦理的餐飲標章名稱。',
    keywords: ['產銷履歷', '有機農產品', 'CAS', '生產責任追溯', 'QR', '個案審查', '規格標準審查', '魚油', '紅麴', 'GHP'],
    rubricPoints: [
      '正確列出 3章（產銷履歷 TAP、有機農產品、CAS 台灣優良農產品）與 1Q（生產責任追溯制度 QR Code）（4分）',
      '正確區分健康食品「個案審查（衛署健食字第A00000號）」與「規格標準審查（衛署健食規字第000000號，如魚油、紅麴）」（4分）',
      '正確寫出地方衛生局辦理之 GHP 餐飲衛生管理分級評核標章（優／良）（2分）',
    ],
    referenceAnswer:
      '1. 學校午餐「3章1Q」：\n   - 3章：產銷履歷農產品（TAP）、有機農產品、台灣優良農產品（CAS）。\n   - 1Q：生產責任追溯制度（臺灣農產生產追溯 QR Code）。\n2. 健康食品標章雙軌審查（衛福部食藥署主政）：\n   - 個案審查：核發「衛署健食字第A00000號」。\n   - 規格標準審查：核發「衛署健食規字第000000號」，適用於已有規格標準之品項（例如：魚油、紅麴）。\n3. 地方性餐飲標章：由地方衛生局自行辦理「GHP 餐飲衛生管理分級評核標章（優／良）」，GHP 為食品良好衛生規範準則（Food Good Hygienic Practices）簡稱。',
  },
];

export const SCENARIO_CASES: ScenarioCase[] = [
  {
    id: 'sc-1',
    title: '情境一：外銷英國通路與國際供應鏈稽核',
    role: '食品廠品保經理',
    emblem: 'brc',
    pageRefs: 'P.3-7',
    background:
      '你任職的台灣烘焙食品製造廠準備將餅乾與即食點心打入英國連鎖超市的自有品牌供應鏈，同時歐盟進口商要求工廠具備獲 GFSI 認可的食品安全管理系統證書。老闆詢問你該申請哪些國際驗證，以及如何確認幫工廠稽核的單位具有公信力。',
    steps: [
      {
        id: 'sc-1-s1',
        question: '要讓產品順利銷往大英國協國家並符合英國零售商自有品牌評估標準，最優先應取得哪一項驗證？',
        options: [
          {
            label: 'BRC（英國零售商協會―食品安全標準）',
            isCorrect: true,
            feedback: '完全正確！BRC 與 SQF 同等級，是大英國協國家特有的驗證，最初即為評估英國零售商自有品牌食品安全性而制定。',
          },
          {
            label: 'CAS（台灣優良農產品標章）',
            isCorrect: false,
            feedback: 'CAS 屬於我國全國性農產品標章，主要強調國產農產品原料與國家標準，並非大英國協通路主要要求的國際驗證。',
          },
          {
            label: 'GHP 優良餐廳分級評核',
            isCorrect: false,
            feedback: 'GHP 分級評核是由地方衛生局對餐飲業辦理的地方性認證，不適用於出口製造廠的國際通路要求。',
          },
        ],
      },
      {
        id: 'sc-1-s2',
        question: '針對歐盟進口商希望取得的 GFSI 認可驗證（以 ISO 22000 為基礎且獲歐盟食品飲料業聯盟支持），應選擇哪一項？',
        options: [
          {
            label: 'TQF 標章',
            isCorrect: false,
            feedback: 'TQF 為台灣全國性優良食品驗證（接替原食品 GMP），非受歐盟食品飲料業聯盟支持的 GFSI 認可計畫。',
          },
          {
            label: 'FSSC 22000',
            isCorrect: true,
            feedback: '答對了！FSSC 22000 以 ISO 22000 為基礎發展，受到歐盟食品飲料業聯盟支持，並獲得 GFSI（全球食品安全倡議）認可。',
          },
          {
            label: '健康食品規格標準審查',
            isCorrect: false,
            feedback: '健康食品標章是衛福部對國內保健功效食品的審查，與國際食品安全管理系統 GFSI 無關。',
          },
        ],
      },
      {
        id: 'sc-1-s3',
        question: '在挑選前來查核工廠的機構時，你應確認該「驗證機構」已通過哪一個層級單位的「認證（認定）」？',
        options: [
          {
            label: '政府機關或財團法人全國認證基金會（TAF）等認證單位',
            isCorrect: true,
            feedback: '正確！認證單位（如政府機關、TAF）負責認定驗證機構的能力；驗證單位（如食工所）再對食品業者進行查核驗證。',
          },
          {
            label: '由同業餐飲協會自行互相認證即可',
            isCorrect: false,
            feedback: '認證必須由中央主管機關或國際組織指定之認證機構（如 TAF）進行認定，並非同業互認。',
          },
        ],
      },
    ],
    takeaway: '外銷大英國協優先考量 BRC；追求 GFSI 認可與歐盟支持選擇 FSSC 22000；驗證機構本身則須經 TAF 或政府認證單位認定。',
  },
  {
    id: 'sc-2',
    title: '情境二：老字號國產肉品與穀類食品廠的轉型升級',
    role: '食安法規顧問',
    emblem: 'tqf',
    pageRefs: 'P.8-11',
    background:
      '某家在地的豬肉貢丸與全穀麥片製造廠，早年曾取得「食品 GMP」標章，但後來得知政府已廢止該標章。現在廠長想了解目前可以改申請什麼標章來取代原 GMP，且如果貢丸想貼上強調國產農產品原料的紅底圓圈標章，同時又面臨法規強制查核，該怎麼區分？',
    steps: [
      {
        id: 'sc-2-s1',
        question: '經濟部工業局於 2015 年 9 月 23 日宣布廢止「食品 GMP」後，廠長應向哪個單位接軌申請替代的新標章？',
        options: [
          {
            label: '向美國申請 SQF，因為台灣已全面改用 SQF',
            isCorrect: false,
            feedback: '切記課本重點：「記住！台灣不是 SQF，是 TQF」！',
          },
          {
            label: '改由民間 TQF 協會推廣的「TQF 標章」，穀類品項可由中華穀類食品工業技術研究所執行驗證',
            isCorrect: true,
            feedback: '精準！2015/9/23 食品 GMP 廢止後由 TQF 協會接手，且穀類相關食品由中華穀類食品工業技術研究所及食工所負責執行驗證。',
          },
        ],
      },
      {
        id: 'sc-2-s2',
        question: '若貢丸產品希望申請「CAS 台灣優良農產品標章」，下列哪一項是 CAS 的必要核心特色？',
        options: [
          {
            label: '必須屬強迫性參加，未申請不得在超商販售',
            isCorrect: false,
            feedback: 'CAS 與 TQF 一樣都是「自願性參加」，並非強迫性。',
          },
          {
            label: '自願性參加，且須「以國產農產品為原料」、合乎國家標準與食品衛生法規、包裝標示清楚',
            isCorrect: true,
            feedback: '正確！CAS 由農委會主政、CAS 協會推廣，最關鍵原料條件即是「以國產農產品為原料」。',
          },
        ],
      },
      {
        id: 'sc-2-s3',
        question: '該工廠的「肉品加工」產線，依據衛福部食藥署公告，針對 HACCP 制度的適用性質為何？',
        options: [
          {
            label: '肉品加工業屬於公告指定強迫性辦理 HACCP 之業別（且 HACCP 目前只有驗證，沒有標章）',
            isCorrect: true,
            feedback: '完全正確！肉品加工業名列衛福部公告 7 大強迫性辦理 HACCP 業別之一，且國內 HACCP 僅發給驗證、沒有標章貼紙。',
          },
          {
            label: '可自由選擇是否實施，且通過後會核發黃色微笑標章',
            isCorrect: false,
            feedback: '黃色微笑標章是 TQF；肉品加工業實施 HACCP 屬強迫性規定，且目前沒有標章只有驗證。',
          },
        ],
      },
    ],
    takeaway: 'GMP 廢止後由 TQF 接手（台灣不是 SQF）；CAS 強調國產農產品原料且自願參加；肉品加工業屬強制 HACCP 且無標章只有驗證。',
  },
  {
    id: 'sc-3',
    title: '情境三：校園團膳餐盒工廠採購與稽核整備',
    role: '國中小學營養師暨團膳稽核員',
    emblem: 'threeoneq',
    pageRefs: 'P.10-11 / P.13',
    background:
      '新學期開學前，你負責審查承攬國中小學營養午餐的「餐盒食品工廠」資格，同時檢視該廠商進貨蔬菜、豬肉與米飯的食材證明文件，確保完全符合政府針對校園午餐的強制規範。',
    steps: [
      {
        id: 'sc-3-s1',
        question: '作為承攬校方午餐的「餐盒食品工廠」，在衛福部食藥署的規範下必須符合哪一項強制驗證？',
        options: [
          {
            label: '強迫性辦理 HACCP 食品安全管制系統',
            isCorrect: true,
            feedback: '答對了！「餐盒食品工廠」正是衛福部公告指定強迫性辦理 HACCP 的第一項業別（供應鐵路運輸餐食的餐盒業亦同）。',
          },
          {
            label: '強迫性取得 BRC 與 FSSC 22000 雙證書',
            isCorrect: false,
            feedback: 'BRC 與 FSSC 22000 屬於國際貿易與供應鏈自願性標準，並非國內餐盒工廠的法定強迫驗證。',
          },
        ],
      },
      {
        id: 'sc-3-s2',
        question: '檢視廠商提交的每日午餐食材清單，必須符合國內國中小學強制購買的「3章1Q」規範。下列哪一組才完全屬於 3章1Q？',
        options: [
          {
            label: '產銷履歷（TAP）、有機農產品、CAS 優良農產品 ＋ 生產責任追溯 QR Code',
            isCorrect: true,
            feedback: '完全正確！3章＝產銷履歷 + 有機農產品 + CAS；1Q＝臺灣農產生產追溯制度 QR Code。',
          },
          {
            label: 'TQF 標章、GHP 優級、健康食品標章 ＋ 生產追溯條碼',
            isCorrect: false,
            feedback: 'TQF、GHP 與健康食品皆不屬於 3章1Q 定義的三個農政標章。',
          },
        ],
      },
      {
        id: 'sc-3-s3',
        question: '供應商提供了一批「有機蔬菜」證書，請問我國有機食品的主政機關與目前核可驗證機構數量分別為何？',
        options: [
          {
            label: '衛生福利部；核可機構 3 個',
            isCorrect: false,
            feedback: '有機食品不屬衛福部主政，數量也不對。',
          },
          {
            label: '行政院農業委員會；目前核可驗證機構有 11 個',
            isCorrect: true,
            feedback: '正確！依據教材第 13 頁，有機食品由行政院農業委員會主政，目前核可驗證機構共有 11 個。',
          },
        ],
      },
    ],
    takeaway: '餐盒食品工廠屬強制性 HACCP 業別；國中小午餐必須採用 3章1Q（TAP、有機、CAS、QR追溯）；有機食品由農委會主政且有 11 個核可驗證機構。',
  },
  {
    id: 'sc-4',
    title: '情境四：觀光飯店餐廳與機能性保健飲品上市評估',
    role: '集團食安與法務專員',
    emblem: 'health',
    pageRefs: 'P.10 / P.12-14',
    background:
      '某連鎖餐飲集團旗下包含一家「五星級旅館內設餐廳」及一家「都會區環保主題簡餐店」，同時集團生技部門新研發了「深海魚油膠囊」與「全新草本複方萃取物」兩款保健產品，準備申請健康食品小綠人標章上市。',
    steps: [
      {
        id: 'sc-4-s1',
        question: '集團內「五星級旅館」餐廳與一般餐飲店想申請地方政府「餐飲衛生管理分級評核（GHP）」標章，以及了解兩者的法令差別，下列何者正確？',
        options: [
          {
            label: 'GHP（食品良好衛生規範準則）標章大多由地方衛生局辦理（分優、良）；五星級旅館另屬強制辦理 HACCP 之業別',
            isCorrect: true,
            feedback: '答對了！地方衛生局辦理 GHP 分級評核標章（優/良）；而五星級旅館業與國際觀光旅館之餐廳在全國性規範上屬強迫性辦理 HACCP。',
          },
          {
            label: 'GHP 分級評核由環保署辦理，五星級旅館可免除 HACCP 管制',
            isCorrect: false,
            feedback: '環保署／環保局主政的是「綠色餐廳」；GHP 由地方衛生局辦理，且五星級旅館業必須強迫辦理 HACCP。',
          },
        ],
      },
      {
        id: 'sc-4-s2',
        question: '集團都會區簡餐店希望同時取得「綠色餐廳」認證以響應環保消費，應向哪個主管機關體系申請？',
        options: [
          {
            label: '行政院環境保護署或各縣市政府環境保護局',
            isCorrect: true,
            feedback: '完全正確！綠色餐廳的主政機關為行政院環境保護署及各縣市政府環境保護局。',
          },
          {
            label: '財團法人台灣優良農產品發展協會（CAS）',
            isCorrect: false,
            feedback: 'CAS 負責推廣台灣優良農產品，綠色餐廳屬於環保署／環保局業務。',
          },
        ],
      },
      {
        id: 'sc-4-s3',
        question: '生技部門的「魚油膠囊」與「全新草本複方」向衛福部食藥署申請健康食品標章時，審核字號該如何區分？',
        options: [
          {
            label: '魚油（與紅麴同屬已有規格標準）走「規格標準審查：衛署健食規字第000000號」；全新配方走「個案審查：衛署健食字第A00000號」',
            isCorrect: true,
            feedback: '非常精準！健康食品標章由衛福部食藥署主政，魚油、紅麴適用「衛署健食規字」，個案審查則核發「衛署健食字第A00000號」。',
          },
          {
            label: '兩者皆統一核發「衛署健食字第A00000號」，沒有規格標準審查類別',
            isCorrect: false,
            feedback: '教材第 14 頁明確區分「個案審查（A00000號）」與「規格標準審查（規字第000000號，例如魚油、紅麴）」。',
          },
        ],
      },
    ],
    takeaway: '地方衛生局辦 GHP（優/良）、環保局辦綠色餐廳；五星級旅館屬強制 HACCP；健康食品分個案審查（A字號）與規格標準審查（規字號：魚油、紅麴）。',
  },
];
