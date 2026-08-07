// ============================================================
// Zixuan Xue — 科技产品发布作品集数据 (Cinematic Product Showcase)
// ============================================================

export const profile = {
  name: 'Zixuan Xue',
  handle: 'Annoyinghh',
  heroTitle: '让复杂系统，',
  heroTitleHighlight: '真正运行起来。',
  heroSubtitle: 'Zixuan Xue 独立构建 AI 基础设施、跨端应用、视觉识别与交互产品。',
  philosophy: '好的工程不仅在于代码行数，更在于系统能否在真实的终端、网络与硬件中稳定运转、解决实际问题。',
  education: {
    school: '安徽大学 (Anhui University)',
    major: '软件工程 (Software Engineering)',
    period: '2023 — 2027',
  },
  contact: {
    email: 'xuezx_0830@163.com',
    github: 'https://github.com/Annoyinghh',
    resumeUrl: '/resume.pdf',
  },
};

export const products = [
  {
    id: 'netops',
    name: 'NetOps Repair',
    headline: '把 Windows 运维，装进一部手机。',
    themeColor: '#3A7BFF',
    summary:
      '跨端智能运维助手：整合 React Native 移动端与 C# / C++ 系统底层 Native Agent，实现手机上对 Windows 主机的远程检测、故障自愈与命令行敏捷运维。',
    role: '独立完成全栈架构：从 React Native 移动端 UI 交互设计，到 C# / C++ Windows Agent 进程监听、SFC / DISM 命令行挂载及底层通信逻辑。',
    media: {
      type: 'phone',
      src: '/images/netops.png',
      alt: 'NetOps Repair 手机端真机运行界面',
    },
    capabilities: [
      '手机端一键挂载 SFC / DISM 自愈脚本，解耦复杂命令行操作',
      'USB / Wi-Fi 协议双通道穿透，实现亚秒级长连接心跳与监控',
      '实时系统资源调配、进程管控与远程 CLI 命令即时响应',
    ],
    technicalDetails: {
      architecture: 'React Native (Client) ➔ USB / Wi-Fi Protocol Gateway ➔ C# / C++ Native Agent (Windows Service)',
      engineeringDecisions: [
        '弃用重量级 Electron 方案，改用 C# / C++ 编写原生 Service Agent，后台常驻内存占用降低至 15MB 以下。',
        '传输层引入双向二进制握手协议，保障在网络抖动时 50ms 内快速完成断线重连。',
        '移动端构建指令队列缓存，即使主机离线，指令也可在上线瞬间有序重发。',
      ],
    },
    repo: 'https://github.com/Annoyinghh/NetOps-Repair-App',
  },
  {
    id: 'agent-memory',
    name: 'Agent Memory',
    headline: '让 Agent 记住，也能准确找回。',
    themeColor: '#8B6CFF',
    summary:
      '为 AI Agent 提供持久化记忆与知识图谱的混合检索基础设施。解决大模型长文本遗漏与记忆缺乏连续性的工程痛点。',
    role: '设计并实现混合检索架构（Dense Vector + FTS5 Sparse Full-Text），集成 Anthropic MCP 协议与自动化实体关系图谱提取。',
    media: {
      type: 'desktop',
      src: '/images/agent_memory_real.png',
      alt: 'Agent Memory 仪表盘控制台',
    },
    capabilities: [
      'Dense Vector 语义向量与 SQLite FTS5 全文关键词双路混合检索 (Hybrid Search)',
      '原生支持 Anthropic MCP (Model Context Protocol) 协议与 RESTful API',
      '自动化提取实体与跨会话关系知识图谱，提升复杂长文本归因准确率',
    ],
    technicalDetails: {
      architecture: 'LLM Query ➔ MCP Protocol Gateway ➔ Hybrid Reranker (Dense + FTS5) ➔ ChromaDB & Graph SQLite',
      engineeringDecisions: [
        '自研 Rerank 重排序双路匹配计算，兼顾语义相关性与精准专有名词搜索。',
        '基于 SQLite 封装轻量化知识图谱节点，避免在轻量部署中引入复杂图数据库。',
        '支持全量与增量快照恢复机制，保证在 Agent 崩溃重启后 100ms 内恢复记忆镜像。',
      ],
    },
    repo: 'https://github.com/Annoyinghh/Agent-Memory',
  },
  {
    id: 'yolo',
    name: 'YOLOv11 Plate Recognition',
    headline: '复杂道路条件下，也看清每一块车牌。',
    themeColor: '#FFB547',
    summary:
      '高召回率实时车牌检测与字符识别系统。在夜间、倾斜与反光等真实复杂道路场景下实现精准追踪与 OCR 提取。',
    role: '毕业设计独立研发：数据集标注微调、PyTorch 模型训练、OpenCV 视频流实时抓帧以及 TensorRT 边缘端部署。',
    media: {
      type: 'split',
      src: '/images/yolo.png',
      alt: 'YOLOv11 车牌检测与 OCR 输出',
    },
    capabilities: [
      'YOLOv11 目标检测模型微调与特征切片定位',
      'OpenCV 实时视频抓帧与多目标轨迹追踪自动裁切',
      '多算法组合校验与识别结果结构化数据导出',
    ],
    technicalDetails: {
      architecture: 'Video Feed (OpenCV) ➔ YOLOv11 Detector ➔ License Plate Crop ➔ OCR Slice Engine ➔ Structural Output',
      engineeringDecisions: [
        '针对光照不均与倾斜场景增加数据增强 Pipeline，提升特殊角度召回率。',
        '使用 TensorRT 对 PyTorch 模型进行 FP16 量化导出，大幅优化边缘设备推理开销。',
        '构建目标追踪 ID 状态机，避免前后帧车牌重复识别与抖动问题。',
      ],
    },
    repo: 'https://github.com/Annoyinghh/yolov11_car_plate_recognition',
  },
  {
    id: 'ai-tavern',
    name: 'AI Tavern',
    headline: '把聊天界面，变成一座会回应的舞台。',
    themeColor: '#EE6B8F',
    summary:
      '基于 Next.js 16 与 Galgame 架构的沉浸式 AI 角色对话与剧情流式演绎引擎。把平淡的文字 Chat 转换为包含立绘、音效与打字机效果的舞台。',
    role: '全栈独立研发：GalgameStage 动态舞台组件、角色人设状态机、背景打字机逻辑与大模型 SSE 流式接口接入。',
    media: {
      type: 'cinema',
      src: '/images/aitavern_real.png',
      alt: 'AI Tavern 视觉小说界面',
    },
    capabilities: [
      'Galgame 风格渲染引擎（角色立绘切换、文本框打字机效果与环境音效联动）',
      '基于 Server-Sent Events (SSE) 的低延时流式打字与表情动作同步',
      '角色人设卡片解析与长对话上下文记忆调度',
    ],
    technicalDetails: {
      architecture: 'User Input ➔ SSE Stream Parser ➔ Typewriter Buffer ➔ GalgameStage View (Sprite + Sound)',
      engineeringDecisions: [
        '设计自定义 SSE 流缓冲区，解决大模型生成 Token 间隔不均匀导致的界面打字卡顿。',
        '采用 CSS 硬件加速与 Web Audio API 异步处理，确保多元素动画维持 60FPS 顺滑。',
        '支持剧情分支节点树存储与会话全状态快照保存。',
      ],
    },
    repo: 'https://github.com/Annoyinghh/ai-tavern',
  },
];

export const otherProjects = [
  { name: 'AI Video Generator', category: 'AI 工具', repo: 'https://github.com/Annoyinghh/ai-video-generator' },
  { name: 'Discord Agent', category: 'AI Agent', repo: 'https://github.com/Annoyinghh/DiscordAgent' },
  { name: 'Personal Blog', category: '全栈 Web', repo: 'https://github.com/Annoyinghh/Personal_bolg' },
  { name: 'Chilema Food App', category: '全栈后端', repo: 'https://github.com/Annoyinghh/chilema' },
  { name: 'Wjx Survey Engine', category: '自动化工具', repo: 'https://github.com/Annoyinghh/wjx_survey' },
  { name: 'Question Helper Proxy', category: '浏览器扩展 / Proxy', repo: 'https://github.com/Annoyinghh/question-helper' },
  { name: 'Smart Schedule', category: '前端全栈', repo: 'https://github.com/Annoyinghh/schedule' },
  { name: 'Electronic File Cabinet', category: '桌面工具', repo: 'https://github.com/Annoyinghh/electronic-file-cabinet' },
  { name: 'USB Folder Sync', category: '系统工具', repo: 'https://github.com/Annoyinghh/usb-folder-sync' },
];

export const coreOverview = '专注于用系统思维将复杂工程落地为可信产品：擅长全栈架构、AI Agent 基础设施、实时图像推理与跨端轻量化开发。';
