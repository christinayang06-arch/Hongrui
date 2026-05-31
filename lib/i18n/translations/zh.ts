import type { TranslationSchema } from './en';

const zh: TranslationSchema = {
  nav: {
    home: '首页',
    products: '产品',
    supplyChain: '供应链',
    about: '关于我们',
    contact: '联系我们',
    requestSample: '申请样品',
  },
  home: {
    hero: {
      headline: '为全球鞋类品牌提供精密鞋底模具',
      subheadline: '工厂直销价格 · 7–10天打样 · 10年模具质保',
      ctaPrimary: '申请样品',
      ctaSecondary: '查看产能',
    },
    counters: [
      { value: '1300万+', label: '双/年' },
      { value: '20+', label: '年经验' },
      { value: '15+', label: '注塑机台' },
      { value: '50+', label: '品牌合作伙伴' },
    ],
    differentiators: {
      title: '为什么制造商选择鸿瑞',
      items: [
        {
          icon: 'factory',
          title: '省去中间环节',
          description:
            '直接对接工厂，消除分销加价——客户相比通过中间商采购可节省15–25%，同时拥有完整的生产透明度。',
        },
        {
          icon: 'science',
          title: '材料科学专业知识',
          description:
            'TPU、PVC、橡胶和EVA配方专家。我们在生产开始前识别潜在的模具问题，降低您的开发风险。',
        },
        {
          icon: 'design',
          title: '主动式模具设计',
          description:
            '我们的工程师早期分析客户痛点并提供工程解决方案，降低试样成本，加快从概念到确认样品的进程。',
        },
        {
          icon: 'chain',
          title: '一体化生产',
          description:
            '共注成型、套楦（3合1）、鞋底裁断和EVA磨边在同一屋檐下完成，通过单一可信赖的制造合作伙伴简化您的供应链。',
        },
      ],
    },
    capabilities: {
      title: '制造能力',
      items: [
        { title: 'TPR / TPU 鞋底模具', description: '适用于热塑性橡胶和聚氨酯鞋底的高精度模具。' },
        { title: '橡胶和PVC鞋底', description: '针对耐用性要求高的鞋类的硫化橡胶和PVC鞋底生产。' },
        { title: '共注成型 / 多色注塑', description: '双密度和多密度注塑技术，实现视觉分层和功能分区。' },
        { title: '套楦（3合1组装）', description: '鞋面、中底和外底的一体化组装，整合生产以提高效率。' },
        { title: '鞋底裁断', description: '针对EVA片材、泡棉组件和复杂鞋底形状的精密裁断。' },
        { title: 'EVA磨边/打磨/开槽', description: '用于EVA和泡棉鞋底组件的表面处理、开槽和打磨服务。' },
      ],
    },
    brandTrust: {
      title: '深受全球鞋类品牌信赖',
      subtitle:
        '我们为包括Zara、H&M、Deckers、Keen、Ralph Lauren等在内的国际品牌提供服务，涵盖时尚、休闲、户外和运动鞋类。',
      brands: ['ZARA', 'H&M', 'DECKERS', 'KEEN', 'RALPH LAUREN', 'SKECHERS', 'COLUMBIA', 'MERRELL'],
    },
    process: {
      title: '从询盘到生产',
      steps: [
        { number: '01', title: '询盘与需求确认', description: '提交您的规格和需求' },
        { number: '02', title: '模具设计评审', description: '工程审查和DFM反馈' },
        { number: '03', title: '打样（7–10天）', description: '实物样品生产和拍照' },
        { number: '04', title: '客户确认', description: '审查、修改和签字确认' },
        { number: '05', title: '批量生产', description: '全面生产，设有质检节点' },
        { number: '06', title: '质检与发货', description: '终检、包装和全球配送' },
      ],
    },
    supplyChain: {
      title: '超越鞋底——全供应链服务',
      footwear: {
        title: '鞋类供应链',
        description: '通过我们经验证的东莞/广东网络，提供鞋面、衬里、鞋垫、五金和包装的端到端采购。',
        cta: '了解更多',
      },
      bags: {
        title: '包袋与配件供应链',
        description: 'PU、真皮、帆布和五金材质的手袋、托特包、背包和配件的OEM/ODM采购。',
        cta: '了解更多',
      },
    },
  },
  products: {
    title: '产品类别',
    subtitle: '覆盖每种材料类别的精密鞋底解决方案',
    tabs: [
      {
        id: 'tpr-tpu',
        label: 'TPR / TPU模具',
        hero: 'TPR与TPU鞋底模具',
        description: '我们的TPR和TPU模具能力覆盖热塑性鞋底应用的全系列——从休闲时尚鞋履到性能运动款式。',
        specs: [
          { label: '材料', value: 'TPR, TPU, TPEE' },
          { label: '硬度范围', value: '45–85邵氏A' },
          { label: '认证', value: 'REACH, RoHS' },
          { label: '模具交期', value: '25–35天' },
          { label: '样品交期', value: '7–10天' },
          { label: '最小起订量', value: '500双/色' },
        ],
      },
      {
        id: 'rubber-pvc',
        label: '橡胶与PVC',
        hero: '橡胶与PVC鞋底',
        description: '适用于对耐用性和抓地力要求极高场合的硫化橡胶和PVC鞋底。',
        specs: [
          { label: '材料', value: '天然橡胶, SBR, PVC' },
          { label: '硬度范围', value: '50–90邵氏A' },
          { label: '认证', value: 'REACH, 耐磨测试' },
          { label: '模具交期', value: '30–40天' },
          { label: '样品交期', value: '7–12天' },
          { label: '最小起订量', value: '300双/色' },
        ],
      },
      {
        id: 'comold',
        label: '共注成型/多色',
        hero: '共注成型与多色鞋底',
        description: '双密度和多色注塑技术支持复杂鞋底结构——色彩对比区域、功能密度变化和品牌造型元素。',
        specs: [
          { label: '材料', value: 'TPR+TPU, 橡胶+EVA, PVC+TPR' },
          { label: '每双颜色数', value: '最多4色' },
          { label: '认证', value: 'REACH, RoHS' },
          { label: '模具交期', value: '35–45天' },
          { label: '样品交期', value: '10–14天' },
          { label: '最小起订量', value: '500双/配色' },
        ],
      },
      {
        id: 'stock-fitting',
        label: '套楦服务',
        hero: '套楦（3合1组装）',
        description: '我们的3合1套楦服务将鞋面组装、中底粘合和外底附着整合为单一流程，适合希望减少供应商数量和缩短生产周期的品牌。',
        specs: [
          { label: '组装类型', value: '胶粘、注射、Strobel' },
          { label: '鞋面材料', value: '皮革、网布、合成革' },
          { label: '中底选项', value: 'EVA, PU, Phylon' },
          { label: '交期', value: '30–50天' },
          { label: '样品交期', value: '10–15天' },
          { label: '最小起订量', value: '300双/款' },
        ],
      },
      {
        id: 'sole-cutting',
        label: '鞋底裁断',
        hero: '鞋底裁断（模刀裁断）',
        description: '针对EVA片材、泡棉组件、鞋垫坯料和复杂鞋底形状的高精度模刀裁断服务。',
        specs: [
          { label: '材料', value: 'EVA, PE泡棉, 乳胶, 软木' },
          { label: '厚度范围', value: '2mm – 40mm' },
          { label: '认证', value: 'REACH, RoHS' },
          { label: '刀模交期', value: '7–14天' },
          { label: '样品交期', value: '3–5天' },
          { label: '最小起订量', value: '1,000双' },
        ],
      },
      {
        id: 'eva-processing',
        label: 'EVA加工',
        hero: 'EVA磨边/打磨/开槽',
        description: '全面的EVA后加工服务，包括用于粘合的表面磨边、用于尺寸精度的周边打磨，以及用于抓地力和弯折槽的开槽处理。',
        specs: [
          { label: '工艺', value: '磨边, 打磨, 开槽, 片皮' },
          { label: '材料', value: 'EVA, Phylon, PU泡棉' },
          { label: '公差', value: '±0.3mm' },
          { label: '交期', value: '5–10天' },
          { label: '最小起订量', value: '500双' },
          { label: '认证', value: 'REACH, RoHS' },
        ],
      },
    ],
    requestQuote: '申请报价',
    specHighlights: '规格亮点',
  },
  supplyChain: {
    title: '一体化供应链服务',
    subtitle: '超越鞋底制造——您综合采购的单一联系点',
    footwear: {
      badge: '鞋类',
      title: '鞋类供应链',
      headline: '来自东莞的全服务鞋类采购',
      description: '凭借我们20年在东莞的深厚积累，我们为各规模的鞋类品牌提供全面的供应链服务。我们的经验证供应商网络覆盖每个组件类别。',
      features: [
        { title: '鞋面与衬里', description: '来自认证厂商的皮革、网布、合成革和针织鞋面生产。' },
        { title: '鞋垫与中底', description: 'OrthoLite、记忆棉、EVA和PU鞋垫的采购和定制生产。' },
        { title: '五金与配件', description: '扣具、D型环、鸡眼、鞋带、标签——全程质量管控。' },
        { title: '包装与鞋盒', description: '定制品牌包装、棉纸、吊牌和展示解决方案。' },
        { title: 'MOQ灵活性', description: '适合中小品牌的解决方案，每款最低300双起订。' },
        { title: '质量保证', description: '发货前按欧美标准进行在线和终检。' },
      ],
      cta: '咨询鞋类采购',
    },
    bags: {
      badge: '包袋与配件',
      title: '包袋与配件供应链',
      headline: '包袋与配件的OEM/ODM采购',
      description: '我们的配件采购部门将制造专业知识延伸至手袋、托特包、背包和时尚配件领域，连接全球品牌与广东顶级配件制造商。',
      features: [
        { title: '手袋与托特包', description: 'PU和真皮材质的结构性和非结构性包袋。' },
        { title: '背包', description: '带定制五金和衬里的技术型、时尚型和旅行背包。' },
        { title: '材料采购', description: 'PU皮革、全粒面皮革、帆布、尼龙和特种面料。' },
        { title: '五金与装饰', description: '拉链、搭扣、链条背带、底脚和雕刻金属组件。' },
        { title: 'OEM/ODM支持', description: '为私标或自有品牌开发提供从设计到交付的完整服务。' },
        { title: '小批量生产', description: '开发订单最低100件起，适合样品和预上市项目。' },
      ],
      cta: '咨询包袋采购',
    },
  },
  about: {
    title: '关于鸿瑞',
    subtitle: '二十年来在中国鞋业核心地带精密制造',
    story: {
      title: '我们的故事',
      paragraphs: [
        '鸿瑞鞋材有限公司于2005年在中国无可争议的鞋业制造之都——东莞道滘镇成立。从专注的鞋底模具业务起步，发展成为一家服务全球50多个鞋类品牌的综合鞋材制造商。',
        '在过去20年里，我们在鞋底材料科学、模具工程和全服务供应链协调方面积累了深厚的专业知识。我们的资深技术团队将数十年的一线工厂经验与前瞻性的材料创新理念相结合。',
        '如今，我们4,500平方米的工厂运营着15台精密注塑机和8台自动化机器，年产量超过1,300万双，服务欧洲、北美和亚太地区的客户。',
      ],
    },
    facility: {
      title: '厂房与设备',
      stats: [
        { value: '4,500㎡', label: '厂房面积' },
        { value: '15台', label: '注塑机' },
        { value: '8台', label: '自动化机器' },
        { value: '1300万+', label: '年产能' },
      ],
    },
    quality: {
      title: '质量控制',
      description: '每个生产车间内设有专属检测室，实现各工序的实时质量验证。我们的质检体系符合欧美进口标准，材料满足REACH和RoHS合规要求。',
      items: [
        '各车间独立检测站',
        '符合欧盟和美国标准',
        'REACH和RoHS材料合规',
        '耐磨性测试',
        '色彩一致性和附着力测试',
        '尺寸精度检验',
      ],
    },
    certifications: {
      title: '认证与合规',
      items: [
        { label: 'REACH合规', description: '欧盟化学品安全法规合规，适用于所有材料' },
        { label: 'RoHS合规', description: '生产材料中有害物质的限制' },
        { label: 'ISO体系质量管控', description: '与ISO 9001原则一致的质量管理流程' },
        { label: 'BSCI对标', description: '社会合规和工厂审核准备就绪' },
      ],
    },
    team: {
      title: '我们的团队',
      description: '我们的资深模具工程师、材料化学师、色彩专家和质检专业人员团队平均拥有12年以上的鞋类制造经验。这种深度专业知识使我们能够在技术问题影响您的生产周期之前识别并解决它们。',
    },
    shipping: {
      title: '全球物流',
      description: '我们通过空运、海运和陆运向全球客户发货。我们的物流团队处理所有出口单证、清关协调和交货跟踪——确保您的订单准时到达。',
      modes: ['空运', '海运（整柜和拼柜）', '陆运/多式联运', '快递'],
    },
  },
  contact: {
    title: '联系我们',
    subtitle: '准备好讨论您的鞋底或供应链需求了吗？我们的团队在24小时内回复。',
    info: {
      title: '联系信息',
      name: 'Leo Liu（刘先生）',
      role: '国际销售经理',
      email: 'leo.liu@solemakers.vip',
      whatsapp: '+86 137 1196 4075',
      location: '中国广东省东莞市道滘镇',
    },
    form: {
      title: '发送询盘',
      name: '姓名',
      company: '公司名称',
      country: '国家/地区',
      email: '电子邮件地址',
      whatsapp: 'WhatsApp号码',
      productInterest: '产品兴趣',
      productOptions: [
        { value: 'sole-molds', label: '鞋底模具' },
        { value: 'supply-chain', label: '供应链服务' },
        { value: 'both', label: '两者均有/一般询盘' },
      ],
      message: '请描述您的项目',
      submit: '发送询盘',
      success: '感谢您的询盘！我们将在24小时内与您联系。',
      errors: {
        required: '此项为必填项',
        email: '请输入有效的电子邮件地址',
      },
    },
  },
  footer: {
    tagline: '精密制造，始于2005年',
    quickLinks: '快速链接',
    contact: '联系我们',
    language: '语言',
    copyright: '© 2026 鸿瑞鞋材有限公司 版权所有。',
    compliance: ['REACH合规', 'RoHS合规', 'ISO体系质量管控'],
  },
};

export default zh;
