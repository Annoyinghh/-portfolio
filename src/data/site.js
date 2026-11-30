export const profile = {
  name: '薛梓炫',
  englishName: 'Zixuan Xue',
  handle: 'Annoyinghh',
  school: '广东外语外贸大学南国商学院',
  major: '计算机科学与技术',
  emails: ['xzx21875512848@gmail.com', '1875512848@qq.com'],
  github: 'https://github.com/Annoyinghh',
  resumeUrl: '/resume.pdf',
};

export const cover = {
  lines: [
    { head: '把', hand: '日常遇到的', tail: '问题', stop: '，' },
    { head: '做成', hand: '能用的', tail: '工具', stop: '。', circled: true },
  ],
  lede: '2026 届计算机本科应届生，随时到岗。做过跨境供应链 ERP 实习、园区能耗平台与工业售后项目，兼顾业务分析与全栈交付。',
  about: '2026 届应届生，随时到岗。业务分析、数字化项目交付与全栈 / AI 应用都有实战经历，方向可以按团队需要来定。',
};

export const seeking = {
  role: '应届全职 / 实习',
  field: '业务分析 · 数字化项目 · 软件开发',
  cities: '广州 · 深圳',
  citiesNote: '随时到岗，其他城市可谈',
};

export const experience = {
  brief: '实习 + 2 项实践',
  summary: '包含企业实习与两段校企合作 / 兼职交付经历。印刷数字是接手时的状态，红笔是落地后的结果。',
  roles: [
    {
      name: '深圳市新创能贸易有限公司',
      tag: '企业实习',
      role: '业务数据与系统研发实习生 · 跨境供应链 ERP',
      period: '2025.10 – 2026.03',
      items: [
        {
          title: '拆微服务，接消息队列',
          how: '把单体查询逻辑拆成 3 个独立微服务，非实时任务交给消息队列异步处理。',
          fixes: [
            { label: '核心接口 QPS', before: '120', hand: '800+' },
            { label: '平均响应延迟', before: '500 ms', hand: '50 ms' },
          ],
        },
        {
          title: '调优百万级数据查询',
          how: '从慢查询日志定位 N+1 查询和笛卡尔积，用 select_related / prefetch_related 重写关联查询。',
          fixes: [{ label: '报表查询耗时', before: '12 s', hand: '1.1 s' }],
        },
        {
          title: '搭建每日数据稽核',
          how: '对接订单、库存与支付团队梳理对账口径，用 Airflow 搭了十余条 DAG，日均稽核 28 万条业务流水并自动推送企业微信。',
          fixes: [{ label: '告警响应', before: '2 小时', hand: '5 分钟内' }],
        },
        {
          title: '解决并发写入死锁',
          how: '把出入库的热点行更新改成乐观锁，并加了缓存预热，减少数据库直读。',
          fixes: [
            { label: '库存写入死锁', hand: '降为 0' },
            { label: '数据库读写负载', hand: '−65%' },
          ],
        },
      ],
    },
    {
      name: '广州市十牛信息科技有限公司',
      tag: '校企合作 / 兼职项目',
      role: '园区能耗监测与设备故障预警平台 · 业务分析与交付协作',
      period: '2026.03 – 2026.07',
      items: [
        {
          title: '场景需求拆解与跨角色统筹',
          how: '面向园区配电与动力设备运维，协助梳理智能电表采集、负荷曲线看板、分级预警工单及运维问答需求，协同产品、Vue 3 前端与现场实施推进联调验收。',
          fixes: [],
        },
        {
          title: '负荷预测验证与系统集成',
          how: '配合完成多源时序数据清洗与预测方案对比，推动 FastAPI 推理服务与 Spring Cloud 业务主平台、MySQL 及国产达梦数据库（DM）集成落地。',
          fixes: [{ label: '短期预测误差', hand: 'MAPE ≤ 6.2%' }],
        },
      ],
    },
    {
      name: '工业终端与智能售后数字化项目（伟图 / 智扫通）',
      tag: '兼职协作 / 实践',
      role: '需求梳理与交付支持',
      period: '2025.03 – 2025.09',
      items: [
        {
          title: '现场弱网容灾与补传闭环',
          how: '针对工业现场弱网导致的终端数据丢失，推动落地本地 SQLite 缓存与断网重连幂等补传机制，保障现场业务台账连续完整。',
          fixes: [{ label: '离线记录恢复', hand: '5,000+ 条 100%' }],
        },
        {
          title: '知识库整理与智能客服闭环',
          how: '按章节与高频 QA 梳理硬件产品手册构建 RAG 知识库，串联物流查询、网点定位与售后工单等 5 类业务接口，落地流式问答助手。',
          fixes: [{ label: '流式首响应', hand: '< 600 ms' }],
        },
      ],
    },
  ],
};

export const education = [
  {
    name: '广东外语外贸大学南国商学院',
    degree: '本科 · 计算机科学与技术',
    period: '2024.09 – 2026.06',
    note: 'GPA 4.04 / 5，专业前 10%，连续获校级奖学金',
  },
  {
    name: '广东交通职业技术学院',
    degree: '大专 · 人工智能技术应用',
    period: '2021.09 – 2024.06',
    note: 'GPA 4.13 / 5，专业前 10%，连续获校级奖学金',
  },
];

export const awards = [
  { year: '2025', contest: '「正大杯」全国大学生市场调查与分析大赛', level: '省三等奖' },
  { year: '2023', contest: '广东省大学生计算机设计大赛 · 商用机器人赛道', level: '省一等奖' },
  { year: '2023', contest: '第十七届「挑战杯」学术科技作品竞赛', level: '省二等奖' },
  { year: '2023', contest: '广东省计算机设计大赛 · 智能视觉专项赛道', level: '省三等奖' },
  { year: '2022', contest: '第十一届「中国软件杯」软件设计大赛', level: '赛区三等奖' },
];

export const certificates = ['大学英语四级（CET-4）', '人工智能深度学习应用职业技能等级证书（中级）'];

export const notes = {
  next: { hand: '经历和作品见后页' },
  decision: { hand: '取舍' },
  signoff: { hand: '核对无误，欢迎来信。' },
};

export const featuredProjects = [
  {
    id: 'content-factory',
    name: '内容工厂',
    category: '内容生产自动化',
    headline: '从选题到投稿，串起视频制作',
    problem: '多平台做视频时，采集、改稿、试剪和投稿分散在不同工具里，成片版本和投稿结果容易对不上。',
    decision: '编辑先核对报道和分镜。审片通过后，工作台把视频、标题和配文填到创作者后台，由编辑核对账号和发布设置。',
    result: 'Windows 工作台覆盖采集、分镜、导出、审片和投稿准备。抖音和 B 站支持浏览器填稿，小红书保留人工上传入口。',
    flow: ['采集与选题', '分镜与试剪', '成片审查', '平台投稿'],
    stack: ['Python', 'FFmpeg', 'Ollama', '浏览器扩展'],
  },
  {
    id: 'agent-memory',
    name: 'Agent Memory',
    category: 'AI 基础设施',
    headline: '让 AI 查到代码，也找到源码证据',
    problem: 'Agent 接手代码库时，需要知道符号在哪、谁调用它，以及能用哪段源码验证判断。',
    decision: '让工作台与 MCP 查询共用一份索引。先用符号和调用关系缩小范围，再返回带行号的源码。',
    result: '支持项目空间隔离、增量索引、调用链查询和混合检索。代码图谱和源码可在工作台交叉查看。',
    flow: ['源码索引', '图谱与混合检索', 'MCP / REST', '源码证据'],
    stack: ['Python', 'FastAPI', 'MCP', 'SQLite FTS5', 'ChromaDB'],
    repo: 'https://github.com/Annoyinghh/Agent-Memory',
  },
  {
    id: 'exam-journey',
    name: '考公之旅',
    category: '学习产品',
    headline: '理解、回忆、练习，再间隔复习',
    problem: '刷题时容易把「看过解析」当成「掌握方法」，通勤断网时也很难继续学习。',
    decision: '把识别、回忆、应用分别记录。离线先写 IndexedDB，联网后按学习事件 ID 去重同步。',
    result: '学习路径覆盖六科，练习后可回看解析和对应讲义。未核准的题目保留来源与校对状态。',
    flow: ['理解', '回忆', '做题', '间隔复习'],
    stack: ['React', 'Service Worker', 'IndexedDB', 'Cloudflare D1'],
  },
  {
    id: 'chilema',
    name: 'Chilema',
    category: '午餐决策 · 微服务',
    headline: '把附近一长串餐厅，变成一张可换的餐签',
    problem: '午餐时间的决策成本在于筛选。用户只想找到一家走得过去、合预算、符合忌口的餐厅。',
    decision: '主服务负责推荐、换店和会话，把附近检索、POI 详情及地图缓存交给独立餐厅服务。',
    result: '网页和微信小程序共用推荐 API。游客可以抽签和换店，登录后可保存预算、口味和排除规则。',
    flow: ['网页与小程序', '推荐与会话', '餐厅数据服务', '百度地图 POI'],
    stack: ['Java 17', 'Spring Boot', 'MySQL', 'Redis', 'Next.js', '微信小程序'],
  },
  {
    id: 'ai-tavern',
    name: '流浪者之憩',
    category: 'AI 交互游戏',
    headline: '从酒馆接下委托，独自走进冒险',
    problem: '想一个人跑团，也要能自由选择行动，并让故事记住之前做过的决定。',
    decision: '模型根据剧本和战役记录生成叙述与可用事件，程序负责校验事件、结算数值和保存状态。',
    result: '从接委托到剧本结局，内置六个可独自游玩的故事。可以用固定剧本本地演练，也可以让 AI 根据选择和战役记录即兴主持。',
    flow: ['玩家行动', '剧本与战役记忆', '叙述与规则校验', '战役存档'],
    stack: ['Next.js', 'React', 'TypeScript', 'OpenAI / DeepSeek'],
  },
];

export const archiveProjects = [
  { name: '智扫通客服 Agent', category: 'LangChain · RAG' },
  { name: 'YOLOv11 车牌识别', category: 'Python · OpenCV · YOLO' },
  { name: 'AI Video Generator', category: 'AI 工具' },
  { name: 'Discord Agent', category: 'AI Agent', repo: 'https://github.com/Annoyinghh/DiscordAgent' },
  { name: 'Personal Blog', category: '全栈 Web', repo: 'https://github.com/Annoyinghh/Personal_bolg' },
  { name: 'Wjx Survey Engine', category: '自动化工具', repo: 'https://github.com/Annoyinghh/wjx_survey' },
  { name: 'Question Helper Proxy', category: '浏览器扩展' },
  { name: 'Smart Schedule', category: '全栈 Web' },
  { name: 'Electronic File Cabinet', category: '桌面工具' },
  { name: 'USB Folder Sync', category: '系统工具' },
];

export const skillGroups = [
  {
    title: '后端与数据',
    tools: 'Java / Spring Boot / Python / Django / FastAPI / MySQL / Redis / Airflow',
    description: '实习时拆过微服务，调过百万级慢查询，也搭过每日数据稽核管线。',
    project: { id: 'experience', name: '实习经历' },
  },
  {
    title: 'AI 应用',
    tools: 'LangChain / RAG / MCP / ChromaDB / SQLite FTS5',
    description: '用增量索引、符号关系和混合检索，把 Agent 的回答定位到源码证据。',
    project: { id: 'agent-memory', name: 'Agent Memory' },
  },
  {
    title: '全栈 Web',
    tools: 'React / Next.js / TypeScript / Service Worker / D1 / 微信小程序',
    description: '做过离线学习同步，也做过网页和小程序共用的午餐推荐 API。',
    project: { id: 'exam-journey', name: '考公之旅' },
  },
  {
    title: '视觉与自动化',
    tools: 'PyTorch / YOLO11 / OpenCV / FFmpeg / Ollama',
    description: '训练过车牌检测和识别模型，也把视频制作拆成可以逐步确认的流程。',
    project: { id: 'content-factory', name: '内容工厂' },
  },
];

export const pages = [
  { id: 'top', name: '封面' },
  { id: 'experience', name: '经历' },
  { id: 'works', name: '目录' },
  ...featuredProjects.map(({ id, name }) => ({ id, name })),
  { id: 'stack', name: '技术栈' },
  { id: 'archive', name: '项目索引' },
  { id: 'about', name: '关于' },
];

export const pageNumber = id => String(pages.findIndex(page => page.id === id) + 1).padStart(2, '0');
