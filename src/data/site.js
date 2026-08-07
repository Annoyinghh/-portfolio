// ============================================================
// 个人作品集 — 站点数据（所有可编辑内容集中在这里）
// 搜索 "TODO" 找到需要你自己补充/修改的占位内容
// ============================================================

export const profile = {
  name: 'Zixuan Xue',
  handle: 'Annoyinghh',
  role: 'Computer Science Student',
  tagline: 'I like taking systems apart to see the logic under the hood.',
  // TODO: 替换成你的头像（或用 GitHub 头像，保留即可）
  avatar: 'https://avatars.githubusercontent.com/u/103738421?v=4',
  bio: [
    "I'm a Computer Science student who loves exploring the logic under the hood — how things actually work, not just how they appear.",
    'I build full-stack applications, AI agents and automation tools across the stack, from Spring Boot backends to React Native apps and RAG-powered AI systems.',
    'Currently studying at Guangdong University of Foreign Studies South China Business College, based in China.',
  ],
};

export const contact = {
  email: '1875512848@qq.com', // TODO: 确认/更换邮箱
  location: 'China',
  links: [
    { label: 'GitHub', href: 'https://github.com/Annoyinghh' },
    { label: 'Email', href: 'mailto:1875512848@qq.com' },
  ],
  // TODO: 如果有其他社交账号（LinkedIn / X / 知乎等），在下面追加
  // { label: 'LinkedIn', href: 'https://linkedin.com/in/your-id' },
};

export const projects = [
  {
    name: 'NetOps Repair',
    repo: 'NetOps-Repair-App',
    url: 'https://github.com/Annoyinghh/NetOps-Repair-App',
    private: false,
    language: 'JavaScript',
    stars: 1,
    summary:
      '智能运维助手：手机控制 Windows 主机自检、网络修复与系统运维。支持资产巡检、硬件监控、一键自愈（SFC/DISM）、进程服务管理与 CSV 健康报告。',
    stack: ['React Native', 'Expo', 'Node.js', 'WebSocket', 'Docker'],
  },
  {
    name: 'Agent Memory',
    repo: 'Agent-Memory',
    url: 'https://github.com/Annoyinghh/Agent-Memory',
    private: false,
    language: 'Python',
    stars: 2,
    summary:
      '为 AI Agent 提供持久化记忆的混合检索系统：语义向量 + 关键词精确匹配，通过 REST API 与 MCP 协议接入任意 AI 工具，含知识图谱、备份恢复与增量同步。',
    stack: ['FastAPI', 'ChromaDB', 'SQLite FTS5', 'MCP', 'Next.js'],
  },
  {
    name: 'Personal Blog',
    repo: 'Personal_bolg',
    url: 'https://github.com/Annoyinghh/Personal_bolg',
    private: false,
    language: 'Vue',
    summary:
      '全栈个人博客平台：前后端分离，集成文章管理、JWT 认证、嵌套评论，并实现人脸识别登录的创新特性。',
    stack: ['Vue 3', 'Spring Boot', 'MySQL', 'JWT', 'face_recognition'],
  },
  {
    name: 'ReviewApp',
    repo: 'ReviewApp',
    url: 'https://github.com/Annoyinghh/ReviewApp',
    private: true,
    language: 'JavaScript',
    summary:
      '面向行测与申论的 AI 备考教练：OCR 录入、今日计划、间隔重复复习、错题诊断、周报月报，DeepSeek 驱动的手机优先 PWA。',
    stack: ['Next.js', 'Prisma', 'DeepSeek', 'PWA'],
  },
  {
    name: 'Chilema',
    repo: 'chilema',
    url: 'https://github.com/Annoyinghh/chilema',
    private: true,
    language: 'Java',
    summary:
      '“今天吃什么”随机推荐系统：Spring Boot 3.2 + Java 17，接入百度地图 POI，支持 JWT 认证、Redis Token 存储与 Swagger 文档。',
    stack: ['Spring Boot', 'Java 17', 'MySQL', 'Redis', 'MyBatis-Plus'],
  },
  {
    name: 'Wjx Survey',
    repo: 'wjx_survey',
    url: 'https://github.com/Annoyinghh/wjx_survey',
    private: false,
    language: 'Python',
    summary:
      '问卷星自动填写平台：Flask + AI 智能填写 + 权重配置，含用户体系、积分系统、管理员后台与填写记录追踪。',
    stack: ['Flask', 'AI 填写', 'PostgreSQL', 'Gunicorn'],
  },
  {
    name: 'Discord Agent',
    repo: 'DiscordAgent',
    url: 'https://github.com/Annoyinghh/DiscordAgent',
    private: false,
    language: 'Python',
    summary:
      'Discord 对话分析 Agent：LangChain ReAct 架构，自动切分会话、识别有效业务咨询、计算响应时间指标，支持 Ollama/LM Studio 本地模型。',
    stack: ['LangChain', 'ReAct', 'pandas', 'Ollama'],
  },
  {
    name: 'AI Customer Service',
    repo: 'Ai_agent',
    url: 'https://github.com/Annoyinghh/Ai_agent',
    private: false,
    language: 'Python',
    summary:
      '扫地机器人智能客服系统：RAG 检索问答 + 多工具集成的 ReAct Agent，带中间件监控、流式输出与 Streamlit 界面。',
    stack: ['LangChain', 'RAG', 'ChromaDB', 'Streamlit'],
  },
  {
    name: 'Smart Schedule',
    repo: 'schedule',
    url: 'https://github.com/Annoyinghh/schedule',
    demo: 'https://annoyinghh.github.io/schedule/',
    private: false,
    language: 'HTML',
    summary:
      '智能日程管理系统：月历视图、里程碑倒计时、打卡时间轴，支持微信 + 邮件双通道智能提醒与云端同步。',
    stack: ['HTML/CSS/JS', 'Node.js', 'Server酱', 'Nginx'],
  },
];

export const skills = [
  {
    category: 'AI / LLM',
    items: ['LangChain', 'RAG', 'ReAct Agent', 'MCP', 'DeepSeek', 'LiteLLM', 'Prompt Engineering'],
  },
  {
    category: '前端',
    items: ['Vue 3', 'React', 'React Native', 'Next.js', 'Vite', 'Tailwind', 'Streamlit'],
  },
  {
    category: '后端',
    items: ['Java', 'Spring Boot', 'Python', 'Flask', 'FastAPI', 'Node.js', 'REST API', 'WebSocket'],
  },
  {
    category: '数据 / 存储',
    items: ['MySQL', 'PostgreSQL', 'SQLite', 'Redis', 'ChromaDB', 'Prisma', 'MyBatis-Plus'],
  },
  {
    category: '工程 / 运维',
    items: ['Docker', 'Docker Compose', 'Git', 'JWT', 'Knife4j', 'Nginx'],
  },
];

export const experience = [
  {
    period: 'Present',
    title: 'B.S. in Computer Science',
    org: 'Guangdong University of Foreign Studies South China Business College',
    desc: 'Focusing on software engineering, AI applications and full-stack development.',
  },
  // TODO: 在这里追加你的实习 / 工作 / 项目经历，例如：
  // {
  //   period: '2025.06 — 2025.09',
  //   title: 'Software Engineer Intern',
  //   org: 'Some Company',
  //   desc: 'What you did and what you achieved.',
  // },
];
