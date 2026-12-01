
/*
 * 个人主页内容管理
 * 日常修改个人资料，只需要编辑此文件。
 * en = 英文，zh = 中文。
 */

window.PROFILE = {

  // ==================================================
  // 1. PERSONAL INFORMATION 个人信息
  // ==================================================

  name: {
    en: 'Jin Zhang',
    zh: '张进'
  },

  photo: 'portrait.jpg',

  email: 'jeffreyzhjin@foxmail.com',

  github: 'https://github.com/jeffreyzhjin',

  orcid: 'https://orcid.org/0009-0005-9432-2653',


  // ==================================================
  // 2. EDUCATION 教育经历
  // ==================================================

  education: [

    {
      title: {
        en: 'Renmin University of China',
        zh: '中国人民大学'
      },

      logo: 'assets/logos/ruc.png',

      subtitle: {
        en: 'Master’s · Low-altitude Intelligence & Smart Governance',
        zh: '硕士 · 低空智能与智慧治理'
      },

      date: '2027.09–2029.06'
    },

    {
      title: {
        en: 'Northeastern University',
        zh: '东北大学'
      },

      logo: 'assets/logos/neu.png',

      subtitle: {
        en: 'Undergraduate · Urban Planning',
        zh: '本科 · 城乡规划'
      },

      date: '2022.09–2027.06'
    }

  ],


  // ==================================================
  // 3. INTERNSHIP EXPERIENCE 实习经历
  // ==================================================

  experience: [

    {
      title: {
        en: 'CIIC Management Consulting Co., Ltd.',
        zh: '中智管理咨询有限公司'
      },

      logo: 'assets/logos/ciic.png',

      subtitle: {
        en: 'Northern Region Business Division II · Project Assistant',
        zh: '北方第二区域事业部 · 项目助理'
      },

      date: '2026.10–2027.01',

      description: {
        en: 'Policy research, fieldwork and financial analysis for SOE reform.',
        zh: '参与国企改革咨询，开展政策研究、企业调研及财务测算。'
      }
    },

    {
      title: {
        en: 'China Construction Bank',
        zh: '中国建设银行'
      },

      logo: 'assets/logos/ccb.svg',

      subtitle: {
        en: 'Shenbei New District Sub-branch in Shenyang · Branch Intern',
        zh: '沈阳沈北新区支行 · 营业网点实习生'
      },

      date: '2025.07–2025.08',

      description: {
        en: 'Supported customer service and branch operations.',
        zh: '参与银行业务实践、客户服务与网点运营。'
      }
    }

  ],


  // ==================================================
  // 4. HONORS AND AWARDS 荣誉与奖项
  // ==================================================

  awards: [

    {
      title: {
        en: 'National Scholarship (Top 1%)',
        zh: '国家奖学金'
      },

      date: '2026'
    },

    {
      title: {
        en: 'BYD Scholarship (Top 1%)',
        zh: '比亚迪奖学金'
      },

      date: '2025'
    }

  ],


  // ==================================================
  // 5. PUBLICATIONS 已发表论文
  // ==================================================

  publications: [

    {
      authors: [
        { name: 'Zhang, J.', highlight: true },
        { name: 'Li, L.' }
      ],

      year: '2026',

      title: 'Diagnosing Urban Green Space Service Mismatch in Built-Up Areas: Typology and Built Environment Differentiation in Shenyang',

      journal: 'Land',

      volume: '15',

      issue: '8',

      pages: '1451',

      doi: 'https://doi.org/10.3390/land15081451',

      metrics: [
        'SSCI',
        'JCR Q2 (2025)',
        '中科院3区 (2025)',
        'IF 3.5 (2025)'
      ]
    },

    {
      authors: [
        { name: 'Lyu, C.' },
        { name: 'Li, L.' },
        { name: 'Zhang, J.', highlight: true },
        { name: 'Wang, Z.' },
        { name: 'Gao, Y.' }
      ],

      year: '2026',

      title: 'Evaluation of Convenience of 15-Minute Community Life Circle Facilities and Analysis of Non-Linear Influencing Variables from the Perspective of Aging: A Case Study of Shenyang',

      journal: 'Land',

      volume: '15',

      issue: '2',

      pages: '285',

      doi: 'https://doi.org/10.3390/land15020285',

      metrics: [
        'SSCI',
        'JCR Q2 (2024)',
        '中科院3区 (2025)',
        'IF 3.2 (2024)'
      ]
    },

    {
      authors: [
        { name: 'Li, L.' },
        { name: 'Wu, Y.' },
        { name: 'Zhang, J.', highlight: true }
      ],

      year: '2025',

      title: 'Bridging Heritage Conservation and Urban Sustainability: A Multidimensional Coupling Framework for Walkability, Greening, and Cultural Heritage in the Historic City of Shenyang',

      journal: 'Sustainability',

      volume: '17',

      issue: '12',

      pages: '5284',

      doi: 'https://doi.org/10.3390/su17125284',

      metrics: [
        'SCIE',
        'SSCI',
        'JCR Q2 (2023)',
        '中科院3区 (2025)',
        'IF 3.3 (2023)'
      ]
    }

  ],


  // ==================================================
  // 6. MANUSCRIPTS UNDER REVIEW 在投论文
  // ==================================================

  manuscripts: [

    {
      title: {
        en: 'From the Built Environment to Perceived City Images: A Street-Based Analysis of Post-Industrial Neighborhoods Using Explainable Machine Learning',
        zh: '从建成环境到感知城市意象：基于可解释机器学习的后工业街区分析'
      },

      subtitle: {
        en: 'First author',
        zh: '第一作者'
      },

      venue: 'Cities',

      status: {
        en: 'Under review',
        zh: '审稿中'
      },

      metrics: [
        'SSCI',
        'JCR Q1 (2025)',
        '中科院1区 TOP (2025)',
        'ABS 2 (2024)',
        'IF 7.0 (2025)'
      ]
    },

    {
      title: {
        en: 'Capital conversion and spatial production in tourism-driven rural revitalization: An elite relay model from a Chinese ethnic village',
        zh: '旅游驱动乡村振兴中的资本转换与空间生产：中国民族村落的精英接力模型'
      },

      subtitle: {
        en: 'Second author · Supervisor as first author',
        zh: '第二作者 · 导师第一作者'
      },

      venue: 'Tourism Geographies',

      status: {
        en: 'Under review',
        zh: '审稿中'
      },

      metrics: [
        'SSCI',
        'JCR Q1 (2025)',
        '中科院3区 (2025)',
        'ABS 2 (2024)',
        'IF 6.6 (2025)'
      ]
    },

    {
      title: {
        en: 'Ecosystem Service Changes and Driving Mechanisms in the Seasonal Frozen-Ground Transition Zone from a Long Time-Series Perspective: A Case Study of Liaoning Province',
        zh: '长时间序列视角下季节性冻土过渡区生态系统服务演变及驱动机制——以辽宁省为例'
      },

      subtitle: {
        en: 'Fourth author',
        zh: '第四作者'
      },

      venue: {
        en: 'Geographical Science',
        zh: '地理科学'
      },

      status: {
        en: 'Under review',
        zh: '审稿中'
      },

      metrics: [
        'CSSCI',
        'CSCD',
        '北大核心'
      ]
    }

  ],


  // ==================================================
  // 7. COMPETITIONS & PROJECTS 竞赛与科研项目
  // ==================================================

  competitions: [

    {
      title: {
        en: 'National University Land Resources Practice and Innovation Competition',
        zh: '全国大学生土地资源实践创新大赛'
      },

      subtitle: {
        en: 'Core team member',
        zh: '核心成员'
      },

      status: {
        en: 'National First Prize',
        zh: '国家级一等奖'
      },

      date: '2026'
    },

    {
      title: {
        en: 'China International College Students’ Innovation Competition, Liaoning Division',
        zh: '中国国际大学生创新大赛辽宁赛区'
      },

      subtitle: {
        en: 'Project lead',
        zh: '第一负责人'
      },

      status: {
        en: 'Provincial Silver Award',
        zh: '省级银奖'
      },

      date: '2025'
    },

    {
      title: {
        en: 'National Green Building Design Competition',
        zh: '全国绿色建筑设计竞赛'
      },

      subtitle: {
        en: 'Project lead',
        zh: '第一负责人'
      },

      status: {
        en: 'National Excellence Award',
        zh: '国家级优秀奖'
      },

      date: '2024'
    },

    {
      title: {
        en: 'Northeast China Rural Revitalization Competition',
        zh: '东北地区“乡村振兴”主题竞赛'
      },

      subtitle: {
        en: 'Core team member',
        zh: '核心成员'
      },

      status: {
        en: 'Provincial Third Prize',
        zh: '省级三等奖'
      },

      date: '2024'
    },

    {
      title: {
        en: 'Cultural Symbiosis: Immersive Scenarios for Rural Cultural Revitalization',
        zh: '“朝”忆共生——沉浸式场景赋能乡村文化振兴路径探索'
      },

      subtitle: {
        en: 'Project lead',
        zh: '第一负责人'
      },

      status: {
        en: 'Provincial Undergraduate Innovation Project',
        zh: '省级大创项目'
      },

      date: '2026'
    },

    {
      title: {
        en: 'Renewing Cultural Memory: Integrated Agriculture, Culture and Tourism in an Ethnic Village',
        zh: '“朝”梦重辉，“族”韵新生——基于民族文化传承与活化的特色村庄农文旅协同发展项目'
      },

      subtitle: {
        en: 'Project lead',
        zh: '第一负责人'
      },

      status: {
        en: 'University Red Journey Project',
        zh: '校级红旅项目'
      },

      date: '2026'
    },

    {
      title: {
        en: 'Tourist Spatial Behavior and Landscape Production under Media Discipline',
        zh: '媒体规训下的游客空间行为与景观生产'
      },

      subtitle: {
        en: 'Project lead',
        zh: '第一负责人'
      },

      status: {
        en: 'University Research Training Project',
        zh: '校级科研训练'
      },

      date: '2025'
    }

  ],


  // ==================================================
  // 8. GITHUB PROJECTS 开发项目
  // ==================================================

  projects: [

    {
      title: {
        en: 'Commerce Operations Intelligence',
        zh: '电商经营分析与用户留存决策系统'
      },

      description: {
        en: 'A decision-oriented dashboard for diagnosing commerce KPI anomalies and translating customer segments into retention actions.',
        zh: '面向电商经营分析的决策看板，覆盖核心指标异常识别、收入驱动因素拆解、RFM 用户分层、留存分析与行动优先级。'
      },

      cover: 'https://raw.githubusercontent.com/jeffreyzhjin/commerce-operations-intelligence/main/screenshots/01-executive-diagnosis.png',

      demo: 'https://zhang-jin-commerce-operations.streamlit.app/',

      repo: 'https://github.com/jeffreyzhjin/commerce-operations-intelligence',

      stack: [
        'Python',
        'Streamlit',
        'Pandas',
        'Plotly'
      ]
    },

    {
      title: {
        en: 'Evidence-Grounded Business Research Agent',
        zh: '基于证据的商业研究决策助手'
      },

      description: {
        en: 'An AI research assistant that converts open-ended business questions into structured research plans, source evaluation and cited decision briefs.',
        zh: '将开放式商业问题转化为结构化研究计划，完成网页证据检索、来源质量评估，并生成带来源编号的中文决策简报。'
      },

      cover: 'https://raw.githubusercontent.com/jeffreyzhjin/business-research-decision-agent/main/docs/images/step-04-brief.png',

      demo: 'https://business-research-decision-agent.vercel.app/',

      repo: 'https://github.com/jeffreyzhjin/business-research-decision-agent',

      stack: [
        'Python',
        'FastAPI',
        'Pydantic',
        'Groq API',
        'Tavily API',
        'JavaScript'
      ]
    },

    {
      title: {
        en: 'Low-altitude Economy Scenario Strategy',
        zh: '低空经济场景战略分析与决策模拟器'
      },

      description: {
        en: 'A transparent scenario-prioritization model comparing low-altitude economy opportunities through adjustable criteria, scenario rankings and sensitivity analysis.',
        zh: '围绕低空经济六类应用场景开展战略比较，支持多维指标评价、权重调整、场景优先级排序及敏感性分析。'
      },

      cover: 'https://raw.githubusercontent.com/jeffreyzhjin/low-altitude-economy-strategy/main/screenshots/01-decision-view.png',

      demo: 'https://zhang-jin-low-altitude-strategy.streamlit.app/',

      repo: 'https://github.com/jeffreyzhjin/low-altitude-economy-strategy',

      stack: [
        'Python',
        'Streamlit',
        'Scenario Analysis',
        'Excel Model'
      ],

      resources: [
        {
          label: 'Strategy Brief',
          url: 'https://github.com/jeffreyzhjin/low-altitude-economy-strategy/blob/main/report/low-altitude-economy-strategy-brief.pdf'
        },
        {
          label: 'Decision Model',
          url: 'https://github.com/jeffreyzhjin/low-altitude-economy-strategy/blob/main/model/low-altitude-scenario-model.xlsx'
        }
      ]
    },

    {
      title: {
        en: 'AI Job Insight Assistant',
        zh: 'AI 求职洞察与岗位匹配助手'
      },

      description: {
        en: 'An AI-powered assistant that converts job descriptions into structured requirements, evidence-based resume matching, capability gaps and interview preparation.',
        zh: '通过 AI 解析岗位描述，提取任职要求，开展简历证据匹配、能力差距分析及针对性面试准备。'
      },

      cover: 'https://raw.githubusercontent.com/jeffreyzhjin/ai-job-insight-assistant/main/screenshots/02-analysis-result.png',

      demo: 'https://zhang-jin-ai-job-insight.streamlit.app/',

      repo: 'https://github.com/jeffreyzhjin/ai-job-insight-assistant',

      stack: [
        'Python',
        'Streamlit',
        'Pandas',
        'Pydantic',
        'OpenAI API'
      ]
    }

  ]

};
