/**
 * Jacob 个人主页核心配置文件（13年跨境出海实战经验｜黑金科技版）
 * ----------------------------------------------------
 * 后续只需修改本文件并提交到 GitHub，页面就会自动更新。
 */
window.SITE_DATA = {
  // 基本信息
  profile: {
    brand: "JACOB",
    pageTitle: "Jacob | 13年跨境出海实战经验 · 海外运营与AI技术应用",
    status: "13年跨境出海实战经验｜海外运营与AI技术应用",
    headline: "大家好，我是 Jacob",
    subtitle:
      "深耕跨境电商及海外数字化技术服务 13 年，长期专注于企业出海、海外社交媒体运营、跨境电商技术搭建及 AI 应用开发。不仅懂海外市场，更擅长把技术、流量、产品和商业资源整合起来，帮助个人创业者和传统企业真正走向海外市场。",
    avatar: "./avatar.jpg",
    avatarAlt: "Jacob 个人形象照",
    githubUrl: "https://github.com/wangzhi0809",
    phone: "13996808861",
    wechat: "13996808861",
    whatsapp: "8613996808861",
    whatsappDisplay: "+86 139 9680 8861",
    footerText: "© 2026 Jacob · 让技术服务于商业，让中国好产品走向全球",
    highlights: [
      { label: "实战沉淀", value: "13 年跨境出海与数字化服务" },
      { label: "流量与独立站", value: "社媒矩阵 · Shopify & 独立站" },
      { label: "AI 与部署", value: "GPT / Codex / Claude Code" },
      { label: "实体供应链", value: "微耕机 · 工业涂料 · 消费耳机" },
    ],
  },

  // 五大核心能力（完整呈现逐条内容）
  skills: [
    {
      index: "01",
      category: "海外社交媒体运营与推广",
      summary: "搭建多平台海外流量入口，实现品牌曝光与精准获客。",
      points: [
        "TikTok、Instagram、YouTube、X（Twitter）等海外主流平台的账号搭建、内容运营、流量增长及商业推广。",
        "海外品牌 IP 打造、短视频内容策划、海外市场营销及获客。",
        "多平台运营体系搭建，帮助企业建立自己的海外流量入口。",
      ],
      items: ["TikTok", "Instagram", "YouTube", "X (Twitter)", "海外品牌 IP"],
    },
    {
      index: "02",
      category: "跨境电商技术与独立站搭建",
      summary: "从建站开发到支付与服务器配套，一站式交付跨境电商技术底座。",
      points: [
        "Shopify 及各类海外独立站搭建。",
        "企业出海网站、品牌官网及营销型网站开发。",
        "海外支付、域名、服务器及相关技术环境配置。",
        "跨境电商业务系统及运营技术支持。",
      ],
      items: ["Shopify", "品牌独立站", "海外支付", "域名与服务器"],
    },
    {
      index: "03",
      category: "海外网络环境与技术部署",
      summary: "为跨境团队与账号运营打造稳定、规范的基础设施环境。",
      points: [
        "海外网络环境搭建与部署。",
        "海外服务器、VPS 及网络线路配置。",
        "面向海外业务的网络环境规划、账号运营基础设施及技术维护。",
        "为跨境团队提供稳定、规范的技术解决方案。",
      ],
      items: ["海外网络环境", "VPS 与线路配置", "账号基础设施", "技术维护"],
    },
    {
      index: "04",
      category: "AI 应用与软件开发",
      summary: "以 AI 赋能传统业务，加速原型交付、降本增效。",
      points: [
        "熟练使用 ChatGPT、GPT Codex、Claude Code 等 AI 工具。",
        "能够通过 AI 辅助开发软件、网站、自动化工具及商业应用。",
        "从需求分析、产品设计到代码开发、部署落地，实现快速原型和项目交付。",
        "帮助传统业务与 AI 结合，降低开发成本，提高运营效率。",
      ],
      items: ["ChatGPT", "GPT Codex", "Claude Code", "自动化工具", "商业应用"],
    },
    {
      index: "05",
      category: "实体产品与供应链资源",
      summary: "懂互联网也了解实体产业，技术、流量与源头货源深度整合。",
      points: [
        "农业机械：微耕机等产品。",
        "工业建材：涂料及相关产品。",
        "消费电子：耳机等数码产品。",
        "以及其他实体产业资源和供应链合作渠道。",
      ],
      items: ["微耕机（农机）", "工业建材涂料", "蓝牙耳机", "实体供应链"],
    },
  ],

  // 成品案例分享（支持顶部按 category 自动筛选）
  cases: [
    {
      category: "独立站 × 实体出海",
      code: "CASE 01",
      title: "农业机械（微耕机）海外独立站与询盘获客方案",
      summary:
        "整合国内源头微耕机产业资源，搭建面向海外农场主与经销商的品牌独立站，结合 YouTube / TikTok 实测短视频引流与 WhatsApp 直连转化。",
      metrics: [
        { value: "从 0 到 1", label: "建站 + 流量 + 货源闭环" },
        { value: "精准获客", label: "海外 B2B / B2C 询盘" },
      ],
      deliverables: [
        "企业出海官网 / Shopify 独立站与支付域名全套配置",
        "YouTube / TikTok 短视频策划与海外流量增长",
        "农业机械微耕机源头供应链资源对接",
      ],
      tags: ["独立站", "微耕机", "海外获客"],
      ctaText: "咨询同类成品 →",
      ctaUrl: "#contact",
    },
    {
      category: "海外社媒与网络基建",
      code: "CASE 02",
      title: "多平台海外社媒矩阵搭建与稳定网络部署方案",
      summary:
        "面向跨境团队与出海品牌，提供海外服务器、VPS 线路配置与规范的账号运营基础设施，支撑 TikTok、Instagram、YouTube、X 多平台长期稳定运营。",
      metrics: [
        { value: "4 大平台", label: "TikTok / IG / YT / X" },
        { value: "稳定规范", label: "VPS 与网络基础设施" },
      ],
      deliverables: [
        "海外网络环境规划、VPS 线路部署与持续技术维护",
        "多平台账号搭建、品牌 IP 定位与内容运营体系",
        "为跨境团队提供可复制的运营技术方案",
      ],
      tags: ["海外运营", "网络部署", "VPS"],
      ctaText: "获取技术方案 →",
      ctaUrl: "#contact",
    },
    {
      category: "AI 软件与工具成品",
      code: "CASE 03",
      title: "ChatGPT / Codex / Claude Code 商业应用与自动化交付",
      summary:
        "将传统业务流程与前沿 AI 编程结合，快速完成从需求分析、产品设计到代码开发与上线部署的全流程，大幅降低开发成本并提升运营效率。",
      metrics: [
        { value: "快速原型", label: "AI 驱动全流程交付" },
        { value: "降本增效", label: "网站 / 软件 / 自动化" },
      ],
      deliverables: [
        "营销型网站、个人/企业品牌官网与定制 Web 应用",
        "跨境业务自动化脚本与内部效率工具开发",
        "完整源码交付与后续技术支持",
      ],
      tags: ["ChatGPT", "GPT Codex", "Claude Code"],
      ctaText: "查看 GitHub / 定制 →",
      ctaUrl: "https://github.com/wangzhi0809",
    },
    {
      category: "供应链资源合作",
      code: "CASE 04",
      title: "工业涂料 & 消费电子耳机 实体产业出海渠道整合",
      summary:
        "依托线下实体工厂与供应链合作渠道，为跨境卖家与海外买家提供涂料、耳机等优质产品资源，并可配套独立站与海外社媒推广一站式出海。",
      metrics: [
        { value: "多品类资源", label: "农机 / 涂料 / 消费电子" },
        { value: "资源整合", label: "技术 + 流量 + 产品" },
      ],
      deliverables: [
        "工业建材涂料、消费电子耳机等线下源头产品对接",
        "配套海外品牌包装、独立站建设与海外商业推广",
        "支持个人创业者与传统企业灵活合作",
      ],
      tags: ["工业涂料", "消费耳机", "供应链合作"],
      ctaText: "对接产品与资源 →",
      ctaUrl: "#contact",
    },
  ],

  // 理念与从 0 到 1 落地宣言
  manifesto: {
    eyebrow: "EXECUTION & VISION",
    title: "我能提供的不只是建议，而是从 0 到 1 的实际落地能力",
    lead: "我不仅懂互联网，也了解实体产业；不仅能做技术，也能对接产品和资源。",
    paragraphs: [
      "从海外市场布局、社交媒体账号搭建、独立站建设、网络环境部署，到 AI 软件开发、产品出海及海外推广，都可以提供技术支持与项目合作。",
      "我相信，未来的跨境竞争，不只是产品和价格的竞争，更是技术、流量、效率与资源整合能力的竞争。",
    ],
    motto: "13年实战经验，持续拥抱AI。让技术服务于商业，让中国好产品走向全球。",
  },

  // 社交与直达联系方式
  socials: [
    { label: "WhatsApp: +86 139 9680 8861", url: "https://wa.me/8613996808861" },
    { label: "GitHub", url: "https://github.com/wangzhi0809" },
  ],
};
