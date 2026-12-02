// 视频核心方法论（基于 B 站视频《四六级长篇阅读10分钟实况通关，看不懂也能做对！》提炼）
window.VIDEO_METHODOLOGY = [
  {
    step: 1,
    title: "保C抢B：10~15分钟速战速决",
    desc: "传统仔细阅读（Section C）单题分值最高且最费时；长篇阅读（Section B）讲究“看不懂也能做对”，控制在10分钟左右快速拿下，把宝贵时间留给Section C。"
  },
  {
    step: 2,
    title: "先看题干圈关键词，不读全文",
    desc: "做题第一步直接看各题题干并圈出显眼定位词：优先圈专有名词、数字/年份、具体事物名词（如 chocolate、soybean、technology）以及重复率低的核心实词。"
  },
  {
    step: 3,
    title: "带中文注释处优先盯紧",
    desc: "视频实况特别提示：试卷原文中带有中文释义/括号注释的生词所在句往往是高频出题点；同时注意题干结构，先易后难，哪个先定位到就先把答案写上。"
  },
  {
    step: 4,
    title: "一词多段现身时，核对细节防坑",
    desc: "当某组关键词在多个段落同时出现，或遇到词义替换、生词较多时，先跳过做完强定位题缩小范围，再回看剩余段落核对“辅助 vs 唯一”“是否存在因果/辩证关系”等细节陷阱。"
  }
];

// 内置 3 套四六级长篇阅读训练题库
window.PASSAGES = [
  {
    id: "cet-ai-classroom",
    category: "教育与AI · 四级难度",
    title: "How Generative AI Is Reshaping Classroom Learning",
    paragraphs: [
      {
        letter: "A",
        text: "When ChatGPT became widely available in late 2022, many university administrators feared that take-home essays would instantly become obsolete. Several school districts even blocked access to generative AI platforms on campus Wi-Fi networks, hoping a temporary ban would preserve traditional writing assessments."
      },
      {
        letter: "B",
        text: "Two years later, however, educators are discovering that blanket bans rarely work. A 2024 survey conducted by the Digital Education Council across 16 countries found that 86 percent of college students already use AI tools in their coursework, whether institutions approve of them or not."
      },
      {
        letter: "C",
        text: "Instead of fighting the technology, forward-thinking teachers are redesigning assignments so AI serves as a structured tutor rather than a ghostwriter. At Stanford University, for example, instructors in introductory biology ask students to critique flawed AI-generated explanations of cellular respiration (细胞呼吸) and correct the factual errors with peer-reviewed sources."
      },
      {
        letter: "D",
        text: "Research suggests that this active evaluation approach deepens comprehension. When learners must verify claims made by a chatbot, they practice critical thinking and source verification—skills that passive memorization seldom develops."
      },
      {
        letter: "E",
        text: "Yet equal access remains a stubborn challenge. Paid AI subscriptions that offer faster reasoning and fewer usage limits can cost $20 per month, creating a subtle divide between students who can afford premium models and those relying on free, capped versions."
      },
      {
        letter: "F",
        text: "To narrow this gap, several public universities in Texas and California have negotiated campus-wide licenses, providing every enrolled student and faculty member with free access to enterprise-grade AI assistants secured under strict privacy agreements."
      },
      {
        letter: "G",
        text: "Privacy concerns are indeed central to institutional adoption. Unlike consumer apps that may store user prompts to train future models, university-licensed systems promise that student essays and research data remain isolated within encrypted campus servers."
      },
      {
        letter: "H",
        text: "Meanwhile, professors in language departments warn against over-reliance on automated translation and grammar polishing. If students let software rewrite every sentence before submitting drafts, instructors lose visibility into where learners genuinely struggle with vocabulary or syntax."
      },
      {
        letter: "I",
        text: "To address this, some writing centers now require students to submit a brief 'process log' alongside final papers, documenting which prompts they used, what suggestions they rejected, and how their own argument evolved across drafts."
      },
      {
        letter: "J",
        text: "Looking ahead, educational psychologists emphasize that AI cannot replace human mentorship. Algorithms can generate practice quizzes at midnight, yet they cannot sense when a discouraged freshman is close to dropping out or offer the empathy that keeps a struggling student motivated."
      }
    ],
    questions: [
      {
        id: 1,
        statement: "Some public universities are paying for institution-wide AI accounts so all students can use advanced tools without extra cost.",
        answer: "F",
        keywords: ["public universities", "Texas", "California", "free access"],
        evidenceSentence: "To narrow this gap, several public universities in Texas and California have negotiated campus-wide licenses, providing every enrolled student and faculty member with free access to enterprise-grade AI assistants secured under strict privacy agreements.",
        paraphrases: [
          { question: "institution-wide AI accounts", passage: "campus-wide licenses", note: "全校范围授权同义替换" },
          { question: "without extra cost", passage: "free access", note: "免费使用对应" }
        ],
        quickTip: "圈出强定位词 public universities，扫读到 F 段即可见 Texas and California 与 free access，直接秒选 F。"
      },
      {
        id: 2,
        statement: "An international poll revealed that the vast majority of university students already rely on AI in their studies.",
        answer: "B",
        keywords: ["poll / survey", "86 percent", "16 countries"],
        evidenceSentence: "A 2024 survey conducted by the Digital Education Council across 16 countries found that 86 percent of college students already use AI tools in their coursework, whether institutions approve of them or not.",
        paraphrases: [
          { question: "international poll", passage: "survey ... across 16 countries", note: "国际调查替换" },
          { question: "the vast majority", passage: "86 percent", note: "百分比数据对应" }
        ],
        quickTip: "看到 vast majority 和 poll，优先扫读带百分比数字的段落，B 段出现 16 countries 和 86 percent，稳稳锁定。"
      },
      {
        id: 3,
        statement: "Algorithms are unable to detect emotional discouragement or provide the personal encouragement that keeps struggling learners going.",
        answer: "J",
        keywords: ["Algorithms", "emotional", "mentorship"],
        evidenceSentence: "Algorithms can generate practice quizzes at midnight, yet they cannot sense when a discouraged freshman is close to dropping out or offer the empathy that keeps a struggling student motivated.",
        paraphrases: [
          { question: "detect emotional discouragement", passage: "sense when a discouraged freshman is close to dropping out", note: "情绪低落对应" },
          { question: "personal encouragement", passage: "empathy that keeps a struggling student motivated", note: "共情与鼓励替换" }
        ],
        quickTip: "圈出名词 Algorithms，全篇仅 J 段出现该词且语义完全吻合，不需要逐词读懂即可选 J。"
      },
      {
        id: 4,
        statement: "At first, some schools tried to stop cheating by cutting off campus internet access to AI websites.",
        answer: "A",
        keywords: ["At first", "Wi-Fi", "blocked"],
        evidenceSentence: "Several school districts even blocked access to generative AI platforms on campus Wi-Fi networks, hoping a temporary ban would preserve traditional writing assessments.",
        paraphrases: [
          { question: "cutting off campus internet access", passage: "blocked access ... on campus Wi-Fi networks", note: "校园网屏蔽对应" }
        ],
        quickTip: "题干有明显的早期时间信号 At first 和动作 cutting off campus internet access，A 段 late 2022 与 campus Wi-Fi 精准匹配。"
      },
      {
        id: 5,
        statement: "Monthly fees for higher-tier AI services may put lower-income learners at a disadvantage.",
        answer: "E",
        keywords: ["Monthly fees", "$20 per month", "divide"],
        evidenceSentence: "Paid AI subscriptions that offer faster reasoning and fewer usage limits can cost $20 per month, creating a subtle divide between students who can afford premium models and those relying on free, capped versions.",
        paraphrases: [
          { question: "Monthly fees", passage: "cost $20 per month", note: "月费数字直接对应" },
          { question: "put ... at a disadvantage", passage: "creating a subtle divide between ... afford ... and free", note: "贫富差距替换" }
        ],
        quickTip: "看到 Monthly fees 立刻扫读文中的金钱数字，$20 per month 只在 E 段出现。"
      },
      {
        id: 6,
        statement: "In one university course, learners are asked to spot and fix mistakes in explanations produced by AI.",
        answer: "C",
        keywords: ["Stanford", "critique flawed", "factual errors"],
        evidenceSentence: "At Stanford University, for example, instructors in introductory biology ask students to critique flawed AI-generated explanations of cellular respiration (细胞呼吸) and correct the factual errors with peer-reviewed sources.",
        paraphrases: [
          { question: "spot and fix mistakes", passage: "critique flawed ... and correct the factual errors", note: "发现并纠正错误替换" }
        ],
        quickTip: "注意视频技巧：C 段带有中文注释 (细胞呼吸)，且有 Stanford University 专有名词，出现 flawed/errors 直接对应。"
      },
      {
        id: 7,
        statement: "Heavy dependence on AI text polishing can hide students' real weaknesses in grammar and word choice from teachers.",
        answer: "H",
        keywords: ["polishing", "grammar", "vocabulary"],
        evidenceSentence: "If students let software rewrite every sentence before submitting drafts, instructors lose visibility into where learners genuinely struggle with vocabulary or syntax.",
        paraphrases: [
          { question: "hide ... real weaknesses", passage: "lose visibility into where learners genuinely struggle", note: "掩盖真实薄弱点" },
          { question: "grammar and word choice", passage: "vocabulary or syntax", note: "词汇与句法替换" }
        ],
        quickTip: "圈出 polishing 和 grammar，H 段首句出现 grammar polishing，尾句出现 vocabulary or syntax，双词命中选 H。"
      },
      {
        id: 8,
        statement: "Checking the accuracy of chatbot responses helps students build analytical skills that rote learning cannot offer.",
        answer: "D",
        keywords: ["chatbot", "critical thinking", "memorization"],
        evidenceSentence: "When learners must verify claims made by a chatbot, they practice critical thinking and source verification—skills that passive memorization seldom develops.",
        paraphrases: [
          { question: "Checking the accuracy", passage: "verify claims", note: "核实观点替换" },
          { question: "rote learning", passage: "passive memorization", note: "死记硬背替换" }
        ],
        quickTip: "圈出罕见具体名词 chatbot，扫读找到 D 段 verify claims made by a chatbot，立刻匹配。"
      },
      {
        id: 9,
        statement: "Some writing programs ask learners to hand in a record showing how they interacted with AI while drafting.",
        answer: "I",
        keywords: ["writing", "process log", "drafts"],
        evidenceSentence: "To address this, some writing centers now require students to submit a brief 'process log' alongside final papers, documenting which prompts they used, what suggestions they rejected, and how their own argument evolved across drafts.",
        paraphrases: [
          { question: "hand in a record", passage: "submit a brief 'process log'", note: "提交过程记录替换" }
        ],
        quickTip: "圈出 writing 和 drafting，I 段出现 writing centers 和 process log、across drafts，精准对应。"
      },
      {
        id: 10,
        statement: "Campus-approved AI tools keep student work inside protected local servers rather than using it for model training.",
        answer: "G",
        keywords: ["servers", "privacy", "train future models"],
        evidenceSentence: "Unlike consumer apps that may store user prompts to train future models, university-licensed systems promise that student essays and research data remain isolated within encrypted campus servers.",
        paraphrases: [
          { question: "protected local servers", passage: "encrypted campus servers", note: "加密校园服务器对应" }
        ],
        quickTip: "圈出技术词 servers，全文仅 G 段出现 encrypted campus servers，直接秒杀。"
      }
    ]
  },
  {
    id: "cet-climate-crops",
    category: "气候与农业 · 六级难度",
    title: "Climate Change and the Future of Global Staple Crops",
    paragraphs: [
      {
        letter: "A",
        text: "For decades, agricultural scientists focused primarily on boosting crop yields through chemical fertilizers and irrigation. Today, however, rising global temperatures and erratic rainfall patterns have forced researchers to shift their priority toward heat tolerance and drought resistance."
      },
      {
        letter: "B",
        text: "According to a recent study published in Nature Food, each 1-degree Celsius rise in average growing-season temperature can reduce global wheat yields by roughly 6 percent, while corn production suffers even steeper losses in tropical regions."
      },
      {
        letter: "C",
        text: "Not all crops respond identically to warming. Researchers at the University of Illinois found that soybeans exposed to severe heat waves experienced sharp declines in pod formation, whereas elevated carbon dioxide levels offered only limited compensation under dry soil conditions."
      },
      {
        letter: "D",
        text: "Beyond staple grains, specialty crops are equally vulnerable. High-quality cocoa beans (可可豆) used for premium chocolate require narrow humidity and temperature bands; prolonged dry seasons in West Africa have already driven global cocoa prices to record highs."
      },
      {
        letter: "E",
        text: "To safeguard food supplies, plant geneticists are turning to gene-editing tools such as CRISPR. By modifying specific genes that regulate leaf pore opening, scientists can help rice plants conserve water during unexpected dry spells without sacrificing grain weight."
      },
      {
        letter: "F",
        text: "Still, technology alone is no silver bullet. Agricultural economists warn that gene engineering serves best as a complementary tool rather than an exclusive solution for low-income farmers, who often lack affordable access to patented seeds and cold-chain storage."
      },
      {
        letter: "G",
        text: "In sub-Saharan Africa, traditional farming knowledge is being combined with modern weather apps. Smallholder farmers receive SMS alerts three days before heavy storms, allowing them to adjust planting schedules and protect newly sown seeds."
      },
      {
        letter: "H",
        text: "Consumer diets also play an underappreciated role. Producing one kilogram of beef requires far more water and arable land than producing an equivalent amount of plant protein, leading policy advisers to encourage more diversified, plant-rich meals."
      },
      {
        letter: "I",
        text: "Meanwhile, seed banks such as the Svalbard Global Seed Vault in Norway act as an insurance policy for biodiversity. Storing over 1.2 million seed samples deep inside Arctic permafrost ensures that rare, heat-adapted wild varieties are never permanently lost."
      },
      {
        letter: "J",
        text: "Ultimately, securing future harvests demands coordinated action across laboratories, farms, and dinner tables. Without both technological innovation and fairer distribution networks, climate shocks will continue to hit vulnerable communities hardest."
      }
    ],
    questions: [
      {
        id: 1,
        statement: "Advanced genetic technology should be viewed as a supportive measure rather than the sole answer for poorer farmers.",
        answer: "F",
        keywords: ["genetic / gene engineering", "complementary", "low-income farmers"],
        evidenceSentence: "Agricultural economists warn that gene engineering serves best as a complementary tool rather than an exclusive solution for low-income farmers, who often lack affordable access to patented seeds and cold-chain storage.",
        paraphrases: [
          { question: "supportive measure", passage: "complementary tool", note: "辅助工具替换" },
          { question: "rather than the sole answer", passage: "rather than an exclusive solution", note: "否定绝对化结构对应" }
        ],
        quickTip: "视频实况核心技巧：注意“辅助作用 vs 唯一作用”与“low-income/poorer farmers”对应，F 段 exclusive solution 和 low-income farmers 完美命中。"
      },
      {
        id: 2,
        statement: "A tiny increase in average temperature during the growing period can noticeably cut worldwide wheat harvests.",
        answer: "B",
        keywords: ["1-degree", "wheat", "6 percent"],
        evidenceSentence: "According to a recent study published in Nature Food, each 1-degree Celsius rise in average growing-season temperature can reduce global wheat yields by roughly 6 percent, while corn production suffers even steeper losses in tropical regions.",
        paraphrases: [
          { question: "cut worldwide wheat harvests", passage: "reduce global wheat yields", note: "全球小麦减产替换" }
        ],
        quickTip: "圈出名词 wheat，扫读到 B 段出现 wheat 和 1-degree / 6 percent，立刻锁定。"
      },
      {
        id: 3,
        statement: "Unfavorable weather in West Africa has pushed the cost of luxury chocolate ingredients to historic levels.",
        answer: "D",
        keywords: ["West Africa", "chocolate", "cocoa"],
        evidenceSentence: "High-quality cocoa beans (可可豆) used for premium chocolate require narrow humidity and temperature bands; prolonged dry seasons in West Africa have already driven global cocoa prices to record highs.",
        paraphrases: [
          { question: "luxury chocolate ingredients", passage: "High-quality cocoa beans (可可豆) used for premium chocolate", note: "高质量巧克力原料替换" },
          { question: "historic levels", passage: "record highs", note: "历史新高替换" }
        ],
        quickTip: "圈出具体词 chocolate 和专名 West Africa，D 段不仅有 chocolate，还带有中文注释 (可可豆)，直接秒选 D！"
      },
      {
        id: 4,
        statement: "An underground facility in Norway preserves more than a million seed varieties against permanent extinction.",
        answer: "I",
        keywords: ["Norway", "1.2 million", "Svalbard"],
        evidenceSentence: "Storing over 1.2 million seed samples deep inside Arctic permafrost ensures that rare, heat-adapted wild varieties are never permanently lost.",
        paraphrases: [
          { question: "more than a million", passage: "over 1.2 million", note: "数量对应" },
          { question: "against permanent extinction", passage: "never permanently lost", note: "避免永久灭绝" }
        ],
        quickTip: "圈出地名 Norway 和数量 million，I 段一眼看到 Norway 和 1.2 million。"
      },
      {
        id: 5,
        statement: "Higher carbon dioxide cannot fully offset the damage caused to soybeans when heat and drought strike together.",
        answer: "C",
        keywords: ["soybeans", "carbon dioxide", "Illinois"],
        evidenceSentence: "Researchers at the University of Illinois found that soybeans exposed to severe heat waves experienced sharp declines in pod formation, whereas elevated carbon dioxide levels offered only limited compensation under dry soil conditions.",
        paraphrases: [
          { question: "cannot fully offset", passage: "offered only limited compensation", note: "有限补偿替换" }
        ],
        quickTip: "圈出具体作物名 soybeans 和化学名词 carbon dioxide，C 段直接出现，注意核对“有限补偿”并非无关联。"
      },
      {
        id: 6,
        statement: "Gene-editing techniques allow rice to save moisture during droughts while maintaining grain size.",
        answer: "E",
        keywords: ["CRISPR", "rice", "conserve water"],
        evidenceSentence: "By modifying specific genes that regulate leaf pore opening, scientists can help rice plants conserve water during unexpected dry spells without sacrificing grain weight.",
        paraphrases: [
          { question: "save moisture", passage: "conserve water", note: "节水保墒替换" },
          { question: "maintaining grain size", passage: "without sacrificing grain weight", note: "不牺牲谷粒重量" }
        ],
        quickTip: "圈出作物 rice 和 Gene-editing，E 段出现 gene-editing tools 和 rice plants。"
      },
      {
        id: 7,
        statement: "Text-message storm warnings help African small farmers time their planting better.",
        answer: "G",
        keywords: ["SMS alerts", "African", "planting schedules"],
        evidenceSentence: "Smallholder farmers receive SMS alerts three days before heavy storms, allowing them to adjust planting schedules and protect newly sown seeds.",
        paraphrases: [
          { question: "Text-message storm warnings", passage: "SMS alerts three days before heavy storms", note: "短信预警对应" }
        ],
        quickTip: "圈出 African 和 planting，G 段出现 sub-Saharan Africa、SMS alerts 和 planting schedules。"
      },
      {
        id: 8,
        statement: "Shifting toward plant-based protein could reduce pressure on freshwater and farmland.",
        answer: "H",
        keywords: ["beef", "plant protein", "water"],
        evidenceSentence: "Producing one kilogram of beef requires far more water and arable land than producing an equivalent amount of plant protein, leading policy advisers to encourage more diversified, plant-rich meals.",
        paraphrases: [
          { question: "farmland", passage: "arable land", note: "耕地替换" }
        ],
        quickTip: "圈出 plant-based protein，H 段出现 plant protein 和 water and arable land。"
      },
      {
        id: 9,
        statement: "Modern crop research has moved its main focus from maximizing output to surviving extreme heat and dryness.",
        answer: "A",
        keywords: ["priority", "heat tolerance", "drought resistance"],
        evidenceSentence: "Today, however, rising global temperatures and erratic rainfall patterns have forced researchers to shift their priority toward heat tolerance and drought resistance.",
        paraphrases: [
          { question: "moved its main focus", passage: "shift their priority", note: "转移研究重点" }
        ],
        quickTip: "圈出 focus/priority 和 extreme heat，A 段结尾明确写出 shift their priority toward heat tolerance。"
      },
      {
        id: 10,
        statement: "Solving future food shortages requires fair supply chains in addition to scientific breakthroughs.",
        answer: "J",
        keywords: ["distribution networks", "innovation", "vulnerable"],
        evidenceSentence: "Without both technological innovation and fairer distribution networks, climate shocks will continue to hit vulnerable communities hardest.",
        paraphrases: [
          { question: "fair supply chains", passage: "fairer distribution networks", note: "公平分配网络替换" }
        ],
        quickTip: "J 段作为总结段，出现 fairer distribution networks 与 technological innovation，与题干完美呼应。"
      }
    ]
  },
  {
    id: "cet-remote-work",
    category: "职场与社会 · 四六级通用",
    title: "The Hidden Cost of Always-On Remote Work",
    paragraphs: [
      {
        letter: "A",
        text: "When millions of office workers shifted to living-room desks in 2020, early surveys celebrated the disappearance of exhausting daily commutes. Employees reported saving nearly an hour a day, which many initially spent sleeping longer or exercising."
      },
      {
        letter: "B",
        text: "Over time, however, labor economists noticed a puzzling trend: total working hours did not shrink. Instead, digital calendar logs from North American and European firms showed that remote staff sent emails earlier in the morning and later into the evening."
      },
      {
        letter: "C",
        text: "Sociologists call this phenomenon 'presence theater' (表演性在线)—the urge to appear constantly responsive on Slack or Teams so managers do not suspect an employee of slacking off at home."
      },
      {
        letter: "D",
        text: "Junior staff members feel this pressure most acutely. Without casual hallway conversations to observe how senior colleagues handle problems, new hires often hesitate to log off on time and struggle to build informal mentor relationships."
      },
      {
        letter: "E",
        text: "To restore boundaries, countries such as France, Portugal, and Australia have enacted 'right to disconnect' laws, legally protecting workers who ignore non-urgent work messages outside contracted hours."
      },
      {
        letter: "F",
        text: "Yet legislation alone cannot fix a company culture that rewards instant replies. When executives themselves fire off midnight requests, subordinates still feel compelled to answer, regardless of formal HR policies."
      },
      {
        letter: "G",
        text: "Some progressive firms are tackling the problem through structural scheduling rather than speeches. At a software company in Berlin, teams agreed to reserve Tuesday and Thursday mornings as 'deep-work blocks' with zero internal meetings or chat notifications."
      },
      {
        letter: "H",
        text: "Hybrid arrangements—typically two or three days in the office per week—have emerged as the most durable compromise. Data from Stanford economist Nicholas Bloom indicate that hybrid schedules cut employee quit rates by roughly a third without hurting productivity."
      },
      {
        letter: "I",
        text: "Physical offices are also evolving to match this rhythm. Instead of rows of identical cubicles, renovated workplaces feature acoustic phone booths for video calls and large collaborative tables for in-person brainstorming."
      },
      {
        letter: "J",
        text: "Ultimately, healthy remote work depends less on where employees sit and more on whether organizations measure results by meaningful output rather than green status dots."
      }
    ],
    questions: [
      {
        id: 1,
        statement: "Several nations have passed regulations allowing employees to turn off work notifications after hours.",
        answer: "E",
        keywords: ["France", "Portugal", "Australia", "right to disconnect"],
        evidenceSentence: "To restore boundaries, countries such as France, Portugal, and Australia have enacted 'right to disconnect' laws, legally protecting workers who ignore non-urgent work messages outside contracted hours.",
        paraphrases: [
          { question: "passed regulations", passage: "enacted 'right to disconnect' laws", note: "立法对应" }
        ],
        quickTip: "看到 Several nations 立刻找国家列举，E 段 France, Portugal, and Australia 一眼锁定。"
      },
      {
        id: 2,
        statement: "Working part of the week in the office and part at home has been shown to lower staff turnover significantly.",
        answer: "H",
        keywords: ["Hybrid", "Nicholas Bloom", "quit rates"],
        evidenceSentence: "Data from Stanford economist Nicholas Bloom indicate that hybrid schedules cut employee quit rates by roughly a third without hurting productivity.",
        paraphrases: [
          { question: "lower staff turnover", passage: "cut employee quit rates", note: "离职率下降替换" }
        ],
        quickTip: "圈出 Hybrid 和 turnover，H 段出现 hybrid schedules 与 quit rates，直接选 H。"
      },
      {
        id: 3,
        statement: "Recent graduates and entry-level workers find it especially hard to get informal guidance when working remotely.",
        answer: "D",
        keywords: ["Junior staff", "new hires", "mentor"],
        evidenceSentence: "Without casual hallway conversations to observe how senior colleagues handle problems, new hires often hesitate to log off on time and struggle to build informal mentor relationships.",
        paraphrases: [
          { question: "entry-level workers", passage: "Junior staff / new hires", note: "新人替换" },
          { question: "informal guidance", passage: "informal mentor relationships", note: "非正式导师指导" }
        ],
        quickTip: "圈出 entry-level workers，D 段首句 Junior staff members 与 new hires 完美对应。"
      },
      {
        id: 4,
        statement: "One German tech firm protects uninterrupted focus time by banning internal meetings on specific mornings.",
        answer: "G",
        keywords: ["Berlin", "Tuesday", "deep-work"],
        evidenceSentence: "At a software company in Berlin, teams agreed to reserve Tuesday and Thursday mornings as 'deep-work blocks' with zero internal meetings or chat notifications.",
        paraphrases: [
          { question: "German tech firm", passage: "software company in Berlin", note: "德国柏林软件公司" }
        ],
        quickTip: "圈出 German 和 specific mornings，G 段出现 Berlin 和 Tuesday and Thursday mornings。"
      },
      {
        id: 5,
        statement: "Some employees stay visibly active on messaging apps mainly to prove to bosses that they are working.",
        answer: "C",
        keywords: ["presence theater", "Slack", "Teams"],
        evidenceSentence: "Sociologists call this phenomenon 'presence theater' (表演性在线)—the urge to appear constantly responsive on Slack or Teams so managers do not suspect an employee of slacking off at home.",
        paraphrases: [
          { question: "stay visibly active", passage: "appear constantly responsive", note: "保持在线响应" }
        ],
        quickTip: "C 段带有中文注释 (表演性在线) 以及软件专名 Slack / Teams，直接秒杀。"
      },
      {
        id: 6,
        statement: "At the start of remote work, commuters cheered the extra time gained from skipping daily travel.",
        answer: "A",
        keywords: ["2020", "commutes", "hour a day"],
        evidenceSentence: "When millions of office workers shifted to living-room desks in 2020, early surveys celebrated the disappearance of exhausting daily commutes.",
        paraphrases: [
          { question: "skipping daily travel", passage: "disappearance of exhausting daily commutes", note: "免去日常通勤" }
        ],
        quickTip: "圈出 At the start 和 daily travel，A 段 2020、early surveys、commutes 精准命中。"
      },
      {
        id: 7,
        statement: "Bosses who send messages late at night undermine official policies meant to protect rest time.",
        answer: "F",
        keywords: ["executives", "midnight", "HR policies"],
        evidenceSentence: "When executives themselves fire off midnight requests, subordinates still feel compelled to answer, regardless of formal HR policies.",
        paraphrases: [
          { question: "late at night", passage: "midnight requests", note: "深夜消息" }
        ],
        quickTip: "圈出 midnight/night 和 official policies，F 段出现 midnight requests 和 formal HR policies。"
      },
      {
        id: 8,
        statement: "Modernized offices are replacing rows of desks with soundproof booths and group discussion spaces.",
        answer: "I",
        keywords: ["cubicles", "acoustic phone booths", "brainstorming"],
        evidenceSentence: "Instead of rows of identical cubicles, renovated workplaces feature acoustic phone booths for video calls and large collaborative tables for in-person brainstorming.",
        paraphrases: [
          { question: "soundproof booths", passage: "acoustic phone booths", note: "隔音电话亭" }
        ],
        quickTip: "圈出具体物体 booths，全文只有 I 段出现 acoustic phone booths。"
      },
      {
        id: 9,
        statement: "Digital work logs show that home-based employees actually stretched their workday at both ends.",
        answer: "B",
        keywords: ["calendar logs", "earlier", "later"],
        evidenceSentence: "Instead, digital calendar logs from North American and European firms showed that remote staff sent emails earlier in the morning and later into the evening.",
        paraphrases: [
          { question: "stretched their workday at both ends", passage: "earlier in the morning and later into the evening", note: "早晚延长工作时间" }
        ],
        quickTip: "圈出 Digital work logs，B 段出现 digital calendar logs。"
      },
      {
        id: 10,
        statement: "Companies should judge remote staff by actual achievements instead of online status indicators.",
        answer: "J",
        keywords: ["meaningful output", "green status dots"],
        evidenceSentence: "Ultimately, healthy remote work depends less on where employees sit and more on whether organizations measure results by meaningful output rather than green status dots.",
        paraphrases: [
          { question: "online status indicators", passage: "green status dots", note: "在线绿点指示器" }
        ],
        quickTip: "J 段结尾出现 green status dots 与 meaningful output，对应题干完美收官。"
      }
    ]
  }
];
