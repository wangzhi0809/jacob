/**
 * Jacob 个人主页核心配置文件（黑金科技版）
 * ----------------------------------------------------
 * 后续只需修改本文件并提交到 GitHub，页面就会自动更新。
 */
window.SITE_DATA = {
  // 基本信息
  profile: {
    brand: "JACOB",
    pageTitle: "Jacob | 海外运营 · 独立站 · AI 软件开发 · 跨境供应链",
    status: "开放跨境出海、成品定制与供应链合作",
    headline: "你好，我是 Jacob",
    subtitle:
      "深耕海外社媒运营、跨境电商独立站与纯净海外网络搭建，熟练使用 GPT、Codex、Claude Code 交付定制软件成品，同时整合微耕机、涂料、耳机等线下源头供应链资源。",
    avatar: "./avatar.jpg",
    avatarAlt: "Jacob 个人形象照",
    githubUrl: "https://github.com/wangzhi0809",
    phone: "13996808861",
    wechat: "13996808861",
    whatsapp: "8613996808861",
    footerText: "© 2026 Jacob · Hosted on GitHub Pages",
    highlights: [
      { label: "海外增长", value: "TikTok / IG / YT / X 全链路运营" },
      { label: "跨境技术", value: "品牌独立站 · 纯净海外网络" },
      { label: "AI 研发", value: "GPT · Codex · Claude Code 交付" },
      { label: "实体货源", value: "微耕机 · 涂料 · 耳机源头供应" },
    ],
  },

  // 成品案例分享（支持顶部按 category 自动筛选，随时可替换为你的真实案例链接）
  cases: [
    {
      category: "独立站 × 实体出海",
      code: "CASE 01",
      title: "农机微耕机海外品牌独立站与 B2B 询盘闭环",
      summary:
        "结合国内源头微耕机工厂供应链，搭建面向海外农场主与经销商的多语言独立站，配合 YouTube 实拍测试视频与 TikTok 短视频引流，直接沉淀 WhatsApp 询盘。",
      metrics: [
        { value: "全链路落地", label: "建站 + 引流 + 供货" },
        { value: "直连询盘", label: "WhatsApp / 表单转化" },
      ],
      deliverables: [
        "高转化产品展示独立站 + 响应式移动端适配",
        "YouTube / TikTok 农机实测内容矩阵运营",
        "微耕机源头工厂直供与海外选品对接",
      ],
      tags: ["独立站", "微耕机", "YouTube", "TikTok"],
      ctaText: "咨询同类成品 →",
      ctaUrl: "#contact",
    },
    {
      category: "海外社媒矩阵",
      code: "CASE 02",
      title: "TikTok / IG / X 多平台出海账号基建与网络环境方案",
      summary:
        "针对跨境电商团队与个人出海项目，搭建纯净、稳定的海外业务网络环境，完成多平台账号冷启动、养号规范与自然流 + 投放协同推广。",
      metrics: [
        { value: "4 大平台", label: "TikTok / IG / YT / X" },
        { value: "环境隔离", label: "纯净海外网络配套" },
      ],
      deliverables: [
        "独立纯净海外网络与账号安全隔离方案",
        "TikTok / Instagram / Twitter (X) 起号与内容分发",
        "社媒主页导流独立站与私域承接流程",
      ],
      tags: ["海外运营", "纯净网络", "社媒推广"],
      ctaText: "获取搭建方案 →",
      ctaUrl: "#contact",
    },
    {
      category: "AI 定制软件",
      code: "CASE 03",
      title: "GPT / Codex / Claude Code 驱动的效率软件与自动化项目",
      summary:
        "运用 GPT、OpenAI Codex 与 Claude Code 构建快速开发工作流，面向跨境卖家与中小团队交付轻量 Web 应用、批量自动化脚本与专属展示站点。",
      metrics: [
        { value: "极速交付", label: "AI 协同全栈开发" },
        { value: "零运维成本", label: "支持静态托管与轻部署" },
      ],
      deliverables: [
        "个人/企业展示官网与营销落地页定制",
        "跨境运营效率脚本与数据自动化处理工具",
        "源码交付，支持持续迭代与二次扩展",
      ],
      tags: ["GPT", "Codex", "Claude Code", "软件成品"],
      ctaText: "查看 GitHub / 定制 →",
      ctaUrl: "https://github.com/wangzhi0809",
    },
    {
      category: "供应链出海",
      code: "CASE 04",
      title: "蓝牙耳机 & 工业/建筑涂料 源头供应链跨境合作",
      summary:
        "整合国内高性价比蓝牙耳机与专业涂料线下货源资源，可为跨境卖家提供稳定供货，或联合打造垂直品类独立站与海外社媒品牌曝光。",
      metrics: [
        { value: "源头直供", label: "耳机 / 涂料 / 微耕机" },
        { value: "灵活合作", label: "供货 / 联合出海" },
      ],
      deliverables: [
        "蓝牙耳机、工业与建筑涂料稳定线下货源对接",
        "配套海外视觉包装、独立站页面与社媒推广",
        "支持小单试跑与长期 B2B 渠道合作",
      ],
      tags: ["蓝牙耳机", "涂料资源", "跨境供货"],
      ctaText: "对接货源资源 →",
      ctaUrl: "#contact",
    },
  ],

  // 核心技能与业务能力
  skills: [
    {
      category: "海外社媒运营与推广",
      summary:
        "从 0 到 1 搭建海外内容矩阵，覆盖账号基建、内容策划、精准投放与自然流增长。",
      items: [
        "TikTok 运营",
        "Instagram 增长",
        "YouTube 频道搭建",
        "Twitter (X) 推广",
        "账号矩阵搭建",
        "海外内容引流",
      ],
    },
    {
      category: "独立站与跨境电商技术服务",
      summary:
        "提供跨境出海全链路技术落地，打造高转化独立站与稳定、纯净的海外业务网络环境。",
      items: [
        "品牌独立站制作",
        "跨境电商技术服务",
        "纯净海外网络搭建",
        "站点部署与性能优化",
        "出海业务技术顾问",
      ],
    },
    {
      category: "AI 驱动软件与项目开发",
      summary:
        "结合前沿 AI 编程工作流，高效开发各类定制软件、自动化工具与 Web 应用。",
      items: [
        "GPT 工作流",
        "OpenAI Codex",
        "Claude Code",
        "定制软件开发",
        "自动化工具",
        "Web 项目实战",
      ],
    },
    {
      category: "线下实体供应链资源",
      summary:
        "依托国内优质线下产业带与实体工厂资源，支持跨境选品、品牌出海与 B2B/B2C 合作。",
      items: [
        "微耕机（农机设备）",
        "工业 / 建筑涂料",
        "消费级蓝牙耳机",
        "源头工厂对接",
        "跨境选品与供应链",
      ],
    },
  ],

  // 可交付服务与项目（支持顶部标签筛选）
  projects: [
    {
      title: "海外社媒矩阵搭建与流量推广方案",
      description:
        "覆盖 TikTok、Instagram、YouTube、Twitter (X) 多平台，从账号冷启动、网络环境隔离到内容分发与询盘转化的一体化实战方案。",
      tags: ["海外运营", "跨境电商"],
      repoUrl: "",
      demoUrl: "#contact",
    },
    {
      title: "品牌独立站快速建站与出海技术服务",
      description:
        "面向跨境卖家与外贸工厂提供独立站设计开发、部署上线及干净稳定的海外网络环境配套服务，助力打造自有品牌阵地。",
      tags: ["独立站", "跨境电商"],
      repoUrl: "",
      demoUrl: "#contact",
    },
    {
      title: "AI 驱动定制软件与效率工具开发",
      description:
        "熟练运用 GPT、Codex、Claude Code 进行需求拆解、全栈编码与快速迭代，覆盖实用桌面/Web 工具、业务脚本与个性化项目定制。",
      tags: ["AI 开发", "软件项目"],
      repoUrl: "https://github.com/wangzhi0809",
      demoUrl: "",
    },
    {
      title: "微耕机 / 涂料 / 耳机 线下供应链出海合作",
      description:
        "整合国内实体工厂与线下货源资源（农机微耕机、各类涂料、蓝牙耳机等），可结合独立站与海外社媒直接打通海外渠道。",
      tags: ["线下资源", "跨境电商"],
      repoUrl: "",
      demoUrl: "#contact",
    },
  ],

  // 经历与定位
  journey: [
    {
      period: "当前聚焦",
      title: "跨境出海技术服务 × AI 编程 × 实体供应链整合",
      description:
        "将海外社媒推广、独立站搭建、AI 辅助软件开发与自身线下源头供应链结合，提供从产品、技术到流量的闭环能力。",
    },
    {
      period: "长期深耕",
      title: "海外多平台运营与跨境基础设施搭建",
      description:
        "持续实战 TikTok、Instagram、YouTube、Twitter (X) 等平台运营与增长，积累了丰富的独立站建设与海外网络环境配置经验。",
    },
  ],

  // 社交与直达联系方式
  socials: [
    { label: "WhatsApp: 13996808861", url: "https://wa.me/8613996808861" },
    { label: "GitHub", url: "https://github.com/wangzhi0809" },
  ],
};
