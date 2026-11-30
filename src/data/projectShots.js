import factoryStudio from '../assets/factory-studio.webp?no-inline';
import factoryRelease from '../assets/factory-release.webp?no-inline';
import factoryCollection from '../assets/project-shots/factory-collection.webp?no-inline';
import factoryProduction from '../assets/project-shots/factory-production.webp?no-inline';
import factoryWide from '../assets/project-shots/factory-wide-current.webp?no-inline';
import factorySocial from '../assets/project-shots/factory-social-current.webp?no-inline';
import memoryVault from '../assets/project-shots/memory-vault-current.webp?no-inline';
import memoryObservatory from '../assets/project-shots/memory-observatory-current.webp?no-inline';
import memoryGalaxy from '../assets/project-shots/memory-galaxy-current.webp?no-inline';
import memorySource from '../assets/project-shots/memory-source-current.webp?no-inline';
import memoryEvidence from '../assets/project-shots/memory-evidence-current.webp?no-inline';
import memoryContext from '../assets/project-shots/memory-context-current.webp?no-inline';
import examDaily from '../assets/project-shots/exam-daily-current.webp?no-inline';
import examPath from '../assets/project-shots/exam-path-current.webp?no-inline';
import examLesson from '../assets/project-shots/exam-lesson-current.webp?no-inline';
import examWorked from '../assets/project-shots/exam-worked-current.webp?no-inline';
import examPractice from '../assets/project-shots/exam-practice-current.webp?no-inline';
import examBank from '../assets/project-shots/exam-bank-current.webp?no-inline';
import examAnswer from '../assets/project-shots/exam-answer-current.webp?no-inline';
import chilemaHome from '../assets/project-shots/chilema-home.webp?no-inline';
import chilemaTicket from '../assets/project-shots/chilema-ticket.webp?no-inline';
import chilemaReroll from '../assets/project-shots/chilema-reroll.webp?no-inline';
import chilemaPreferences from '../assets/project-shots/chilema-preferences.webp?no-inline';
import chilemaExclusions from '../assets/project-shots/chilema-exclusions.webp?no-inline';
import chilemaHistory from '../assets/project-shots/chilema-history.webp?no-inline';
import chilemaServices from '../assets/project-shots/chilema-services.svg?inline';
import tavernArrival from '../assets/project-shots/tavern-arrival-current.webp?no-inline';
import tavernCommissions from '../assets/project-shots/tavern-commissions-current.webp?no-inline';
import tavernScene from '../assets/project-shots/tavern-scene-current.webp?no-inline';
import tavernDice from '../assets/project-shots/tavern-dice-current.webp?no-inline';
import tavernHero from '../assets/project-shots/tavern-hero-current.webp?no-inline';
import tavernWorkshop from '../assets/project-shots/tavern-workshop-current.webp?no-inline';
import tavernBranches from '../assets/project-shots/tavern-branches-current.webp?no-inline';
import compactPreviews from '../assets/project-shots/compact-previews.json';

const sources = {
  factoryStudio, factoryRelease, factoryCollection, factoryProduction, factoryWide, factorySocial,
  memoryVault, memoryObservatory, memoryGalaxy, memorySource, memoryEvidence, memoryContext,
  examDaily, examPath, examLesson, examWorked, examPractice, examBank, examAnswer,
  chilemaHome, chilemaTicket, chilemaReroll, chilemaPreferences, chilemaExclusions, chilemaHistory,
  tavernArrival, tavernCommissions, tavernScene, tavernDice, tavernHero, tavernWorkshop, tavernBranches,
};
const previews = new Map(Object.entries(sources).map(([id, src]) => [src, compactPreviews[id]]));
previews.set(chilemaServices, [chilemaServices, 960, 570]);

function shot(title, src, alt, explanation, focus = '50% 35%', scale = 1) {
  const [preview, width, height] = previews.get(src);
  return { title, src, alt, explanation, focus, scale, preview, width, height };
}

export const projectShots = {
  'content-factory': [
    shot('B 站横版成片', factoryWide, '内容工厂导出的进博会展台横版包装样片，左侧为现场实拍画面，右侧为本段看点与原图来源',
      '横版成片把现场画面、分节看点、原图出处和底部口播字幕统一排版，每帧素材都可追溯到原报道。', '50% 48%'),
    shot('运营总览', factoryStudio, '内容工厂的今日节目单、采集与成片指标、内容趋势和今日排片',
      '界面示意。总览把当天的节目单、待审片数量和各平台排片放在同一页，先看哪期卡在审片。', '50% 30%'),
    shot('采集库', factoryCollection, '采集库按时间展示资讯标题和报道来源',
      '在按时间整理的公开报道中挑选题材，保留媒体来源便于后续核对。', '30% 28%'),
    shot('选题与分镜', factoryProduction, '创作台中的选题、分镜操作与成片预览',
      '确认选题后可编辑分镜、补充片头素材，并在工作台预览成片与配文。', '54% 40%'),
    shot('小红书竖版成片', factorySocial, '内容工厂导出的 9:16 竖版包装样片，依次排布标题、现场照片、本段看点与摄影出处',
      '竖版成片按手机阅读节奏依次排布主题、实拍图与本段看点，底部注明原图摄影出处。', '50% 42%'),
    shot('发布中心', factoryRelease, '发布中心的本周排期、成片队列、审片状态和目标平台',
      '界面示意。审片通过的成片按日期排队，选好平台后由扩展填进创作者后台，发布前再人工核对。', '50% 45%'),
  ],
  'agent-memory': [
    shot('数字档案空间', memoryVault, 'Agent Memory 桌面端的三维数字档案空间，检索函数后高亮源码索引槽位并展开文件路径与调用关系',
      '桌面端把 Agent 上下文、依赖关系、源码索引和项目记忆放进同一空间，检索符号即可定位文件路径、行号与调用链。', '55% 56%'),
    shot('三维观测台', memoryObservatory, '三维星系里按目录着色的源码节点，选中函数后显示调用关系卡片',
      '界面示意。源码符号按目录着色放进三维星系，选中一个函数就能看到谁调用它、它又调用了谁。', '45% 50%'),
    shot('星系图谱', memoryGalaxy, '以一个函数为中心展开的两跳关系图和右侧节点目录',
      '界面示意。以 is_within_roots 为中心展开两跳关系，右侧目录可按符号、文件和类型筛选。', '40% 50%'),
    shot('节点源码', memorySource, '高亮显示函数所在行的源码，以及调用方和被调用方列表',
      '界面示意。从节点打开源码，高亮符号所在行，右侧列出调用方和被调用方，方便回到原处核查。', '35% 40%'),
    shot('检索证据回放', memoryEvidence, '一次检索的问题、结论、两段源码证据和回归测试',
      '界面示意。回放一次检索：结论里的每个判断都标出对应源码段，没采用的候选也列出原因。', '40% 35%'),
    shot('Agent 收到的上下文', memoryContext, 'Agent 收到的 XML 上下文、Token 预算和候选来源表',
      '界面示意。按 Token 预算装入源码和调用关系，保留文件、行号、相关度和时效，过时或超预算的来源被舍弃。', '35% 40%'),
  ],
  'exam-journey': [
    shot('今日学习', examDaily, '考公之旅的今日学习工作台，包含国考与广东省考备考方向、短练入口与全科巩固进度',
      '首页汇集备考方向、今日待做与资料分析短练入口，底部按全科 723 个知识点追踪长期巩固进度。', '40% 35%'),
    shot('知识路径', examPath, '七大科目的知识点入口卡片与知识导图切换',
      '按成语、资料分析、数量、言语、判断、申论与政治常识分组进入，也可直接打开知识导图找薄弱点。', '45% 45%'),
    shot('动手看原理', examLesson, '同比与环比交互原理图，点击月份卡片实时对照基期与增速变化',
      '用可交互的月份格子先看清同比和环比各自盯哪一格，再切到大白话和解题步骤巩固定义。', '48% 42%'),
    shot('跟做例子', examWorked, '同比与环比讲义中的分步跟做例题对照区',
      '左侧保留题目条件，右侧分三步逐一拆解现期与比较对象，看完直接进入自测。', '46% 42%'),
    shot('手机即时练', examPractice, '手机端的「换一道，自己做」自编小验证题目与选项',
      '读完讲义立刻做一道自编小验证，拿不准时可标记并展开选项，选后立即看错因。', '50% 24%', 1.12),
    shot('专项题库', examBank, '专项刷题页的随机组题、科目筛选、整套练习与资料分析题库列表',
      '支持随机组题、41 套整套练习和按来源与题型筛选，覆盖讲义原题与材料组题。', '42% 38%'),
    shot('对照题目解析', examAnswer, '单题练习提交后的原题图、整理参考答案与题干信号拆解',
      '作答后左右对照原题图与整理参考，拆解「十三五前两年」等题干信号并回溯对应方法。', '46% 38%'),
  ],
  chilema: [
    shot('抽一张餐签', chilemaHome, 'Chilema 手机上的饭点小票机和附近抽签入口',
      '用户点击「帮我选一家」后才请求位置，游客也能直接抽取附近的餐签。', '50% 28%'),
    shot('附近餐签', chilemaTicket, '北京望京试用餐签中的门店、距离、人均与选中理由',
      '把门店、距离、人均和选中理由放到一张餐签上，可直接打开地图。截图使用北京望京试用坐标。', '50% 20%'),
    shot('换店再摇', chilemaReroll, '同一试用会话中换到另一家望京餐厅',
      '同一会话内换一家，服务端跳过已经推荐过的门店。游客会话在 Redis 保留 30 分钟。', '50% 20%'),
    shot('口味问卷', chilemaPreferences, '口味问卷第二步：预算、口味、忌口和步行距离',
      '界面示意。按预算、口味、忌口和愿意走的距离设置偏好，登录后用于后续推荐。', '50% 20%', 1.12),
    shot('排除规则', chilemaExclusions, '冷却中和永久排除的门店列表，冷却门店显示剩余天数',
      '界面示意。永久排除一直生效，冷却到期自动恢复。推荐服务在抽样前先过滤这些门店。', '50% 20%', 1.12),
    shot('摇号记录', chilemaHistory, '本月抽签统计、每日抽签柱状图和按日期分组的用餐记录',
      '界面示意。记录每次抽到的店、距离、人均和换了几次，也标出哪些店正在冷却。', '50% 25%', 1.12),
    shot('微服务拆分', chilemaServices, 'Chilema 推荐主服务、餐厅数据服务和数据存储的架构示意图',
      '架构示意。主服务负责推荐和会话，餐厅数据服务负责百度 POI 检索与缓存。登录会话写入 MySQL。', '54% 42%'),
  ],
  'ai-tavern': [
    shot('酒馆大厅', tavernArrival, '流浪者之憩酒馆大厅与迎接访客的艾琳',
      '从大厅接下委托、跟艾琳练一遍规则、整备队伍，或去吧台找老汤姆互动。', '78% 48%'),
    shot('挑选委托', tavernCommissions, '委托墙面板上艾琳递出委托信，按奇幻、悬疑、科幻等题材筛选剧本',
      '从委托墙按题材挑选剧本，查看规则体系后再决定今晚踏入哪段故事。', '46% 48%'),
    shot('剧情现场', tavernScene, '夺心魔螺壳舰舱室里的对白、行动者切换与自由行动输入栏',
      '环境、人物与对白在同一幕展开，既可跟随章节推进，也可直接输入自由行动交给主持裁定。', '50% 52%'),
    shot('检定与掷骰', tavernDice, '艾琳的冒险课中的三维二十面骰练习桌与 DC 13 难度检定',
      '行动触发技能检定，三维二十面骰实时滚出点数并叠加修正值，与难度阈值同屏核对。', '56% 54%'),
    shot('角色档案', tavernHero, '三栏冒险者档案中的木精灵游侠立绘、属性资料与站姿交谈备战动作预览',
      '自由编辑身份、属性、技能与立绘，并切换站姿、交谈与备战动作预览，支持导出 JSON 角色卡。', '50% 50%'),
    shot('剧本工坊', tavernWorkshop, '剧本工坊里 210 章史诗长篇的章节目录、场景设定与单章试玩入口',
      '在工坊维护章节、角色、场景图与背景知识库，支持任意单章直接试玩和导出项目包。', '44% 38%'),
    shot('分支结构', tavernBranches, '剧本分支架构图中各章节的选择去向、检定难度与按角色重算的通过率',
      '切换角色即可重算每条分支的所需骰点与通过率，方便创作时核对每一处剧情走向。', '46% 42%'),
  ],
};
