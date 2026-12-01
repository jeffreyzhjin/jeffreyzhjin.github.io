/* 中英文同时呈现。来源与状态说明见 CONTENT_SOURCES.md；不要在公开仓库存放私人材料。 */
window.PROFILE = {
  name: { en: 'Jin Zhang', zh: '张进' },
  photo: 'portrait.jpg',
  tagline: { en: 'Urban Planning · Business & Operations Analysis · AI Products', zh: '城乡规划 · 商业与运营分析 · AI 产品' },
  bio: {
    en: 'I am an undergraduate in Urban Planning at Northeastern University (Class of 2022), admitted through recommendation to Renmin University of China for postgraduate study beginning in 2027. My research connects urban public services, the built environment, and data-driven analysis; my portfolio explores business decisions, operations, and AI-assisted products.',
    zh: '我是张进，东北大学城乡规划专业 2022 级本科生，已推免至中国人民大学，预计 2027 年入学。我的研究围绕城市公共服务、建成环境与数据分析展开，也通过商业分析、运营研究与 AI 产品项目，把研究和分析能力转化为可实践的方案。'
  },
  bioNote: { en: 'Alongside research, I enjoy turning open-ended questions into structured evidence, clear priorities, and working prototypes.', zh: '科研之外，我也喜欢把开放的问题整理成可追溯的证据、清晰的行动优先级与可运行的原型。' },
  github: 'https://github.com/jeffreyzhjin',
  orcid: 'https://orcid.org/0009-0005-9432-2653',
  email: 'jeffreyzhjin@foxmail.com',
  cv: { en: '', zh: '' },
  facts: [
    { label:{en:'Education',zh:'教育背景'},value:{en:'Northeastern University · Urban Planning',zh:'东北大学 · 城乡规划'} },
    { label:{en:'Next chapter',zh:'下一阶段'},value:{en:'Incoming postgraduate at Renmin University of China · 2027',zh:'已推免中国人民大学 · 预计 2027 年入学'} },
    { label:{en:'Research',zh:'研究方向'},value:{en:'Urban services, built environment & spatial data',zh:'城市公共服务、建成环境与空间数据'} },
    { label:{en:'Practice',zh:'实践兴趣'},value:{en:'Strategy research, operations analysis & AI products',zh:'战略研究、运营分析与 AI 产品'} },
    { label:{en:'Data & Modeling',zh:'数据与建模'},value:{en:'Python, R, Excel, ArcGIS, XGBoost & SHAP',zh:'Python、R、Excel、ArcGIS、XGBoost 与 SHAP'} },
    { label:{en:'Product & Delivery',zh:'产品与交付'},value:{en:'Streamlit, Pydantic, GitHub, LaTeX & NVivo',zh:'Streamlit、Pydantic、GitHub、LaTeX 与 NVivo'} }
  ],
  education: [
    {title:{en:'Renmin University of China',zh:'中国人民大学'},logo:'assets/logos/ruc.png',subtitle:{en:'Master’s · Low-altitude Intelligence & Smart Governance',zh:'硕士 · 低空智能与智慧治理'},date:{en:'2027.09–2029.06 (expected)',zh:'预计'},description:{en:'Admitted by recommendation; studies begin in September 2027.',zh:'已推免，尚未入学，预计 2027 年 9 月入学。'}},
    {title:{en:'Northeastern University',zh:'东北大学'},logo:'assets/logos/neu.png',subtitle:{en:'Undergraduate · Urban Planning',zh:'本科 · 城乡规划'},date:{en:'2022.09–2027.06 (expected graduation)',zh:'预计毕业'},description:{en:'Focus on urban public services and spatial data analysis.',zh:'关注城市公共服务与空间数据分析。'}}
  ],
  experience: [
    {title:{en:'CIIC Management Consulting Co., Ltd.',zh:'中智管理咨询有限公司'},logo:'assets/logos/ciic.png',subtitle:{en:'Project Assistant · Management Consulting',zh:'项目助理 · 管理咨询'},description:{en:'Policy research, fieldwork and financial analysis for SOE reform.',zh:'参与国企改革咨询，开展政策研究、企业调研及财务测算。'}},
    {title:{en:'China Construction Bank',zh:'中国建设银行'},logo:'assets/logos/ccb.svg',subtitle:{en:'Branch Intern',zh:'营业网点实习生'},date:'2025.07–2025.08',description:{en:'Supported customer service and branch operations.',zh:'参与银行业务实践、客户服务与网点运营。'}}
  ],
  awards: [
    {title:{en:'National Scholarship',zh:'国家奖学金'}},
    {title:{en:'BYD Scholarship',zh:'比亚迪奖学金'},description:{en:'Sole recipient in the college.',zh:'学院唯一。'}},
    {title:{en:'First-Class Scholarship',zh:'一等奖学金'},description:{en:'Top 3%.',zh:'前 3%。'}},
    {title:{en:'Second-Class Scholarship',zh:'二等奖学金'}},
    {title:{en:'Third-Class Scholarship',zh:'三等奖学金'}},
    {title:{en:'Exemplary Outstanding Student',zh:'优秀学生标兵'},subtitle:{en:'Northeastern University',zh:'东北大学'}},
    {title:{en:'Outstanding Student Leader',zh:'优秀学生干部'}},
    {title:{en:'Exemplary Youth League Student Leader',zh:'优秀团干部标兵'}},
    {title:{en:'Outstanding Individual in Social Practice',zh:'社会实践优秀个人'}},
    {title:{en:'Captain of a National Outstanding Social Practice Team',zh:'全国优秀社会实践团队队长'}},
    {title:{en:'Outstanding Performer, Liaoning Provincial University Drama Festival',zh:'辽宁省大学生戏剧节优秀演员'}}
  ],
  publications: [
    {title:{en:'Diagnosing Urban Green Space Service Mismatch in Built-Up Areas: Typology and Built Environment Differentiation in Shenyang',zh:'沈阳建成区城市绿地服务错配诊断：类型识别与建成环境分异'},authors:'Jin Zhang; Li Li',subtitle:{en:'First author',zh:'第一作者'},venue:'Land · 2026, 15(8), 1451',status:{en:'Published',zh:'已发表'},url:'https://doi.org/10.3390/land15081451',description:{en:'Combines demand, supply and accessibility with XGBoost and SHAP to distinguish service-mismatch types and support targeted green-space improvements.',zh:'结合需求、供给与可达性识别绿地服务错配类型，通过 XGBoost 与 SHAP 分析建成环境差异，为分类型改善提供依据。'}},
    {title:{en:'Evaluation of Convenience of 15-Minute Community Life Circle Facilities and Analysis of Non-Linear Influencing Variables from the Perspective of Aging: A Case Study of Shenyang',zh:'老龄化视角下十五分钟社区生活圈设施便利度评价与非线性影响分析：以沈阳为例'},authors:'Chang Lyu; Li Li; Jin Zhang; Zijing Wang; Yanpeng Gao',subtitle:{en:'Third author',zh:'第三作者'},venue:'Land · 2026, 15(2), 285',status:{en:'Published',zh:'已发表'},url:'https://doi.org/10.3390/land15020285',description:{en:'Evaluates age-friendly service convenience and explores nonlinear associations using multi-source spatial data, XGBoost and SHAP.',zh:'通过多源空间数据、XGBoost 与 SHAP 评估适老服务便利度及其非线性关联。'}},
    {title:{en:'Bridging Heritage Conservation and Urban Sustainability: A Multidimensional Coupling Framework for Walkability, Greening, and Cultural Heritage in the Historic City of Shenyang',zh:'连接遗产保护与城市可持续发展：沈阳历史城区步行性、绿化与文化遗产的多维耦合框架'},authors:'Li Li; Yongjian Wu; Jin Zhang',subtitle:{en:'Third author',zh:'第三作者'},venue:'Sustainability · 2025, 17(12), 5284',status:{en:'Published',zh:'已发表'},url:'https://doi.org/10.3390/su17125284',description:{en:'A multi-source spatial framework linking walkability, street greening and cultural heritage through coupling-coordination analysis.',zh:'基于多源空间数据，以耦合协调分析连接步行性、街道绿化与文化遗产。'}},
    {title:{en:'From the Built Environment to Perceived City Images: A Street-Based Analysis of Post-Industrial Neighborhoods Using Explainable Machine Learning',zh:'从建成环境到感知城市意象：基于可解释机器学习的后工业街区分析'},subtitle:{en:'First author',zh:'第一作者'},venue:'Cities',status:{en:'Under review',zh:'审稿中'}},
    {title:{en:'Capital conversion and spatial production in tourism-driven rural revitalization: An elite relay model from a Chinese ethnic village',zh:'旅游驱动乡村振兴中的资本转换与空间生产：中国民族村落的精英接力模型'},subtitle:{en:'Second author · Supervisor as first author',zh:'第二作者 · 导师第一作者'},venue:'Tourism Geographies',status:{en:'Under review',zh:'审稿中'}},
    {title:{en:'Ecosystem Service Changes and Driving Mechanisms in the Seasonal Frozen-Ground Transition Zone from a Long Time-Series Perspective: A Case Study of Liaoning Province',zh:'长时间序列视角下季节性冻土过渡区生态系统服务演变及驱动机制——以辽宁省为例'},subtitle:{en:'Fourth author',zh:'第四作者'},venue:{en:'Scientia Geographica Sinica',zh:'地理科学'},status:{en:'Under review',zh:'审稿中'},description:{en:'Working title transcribed from supplied materials; final wording to be confirmed.',zh:'题名暂按提供材料整理，完整表述待校对。'}}
  ],
  competitions: [
    {title:{en:'National University Land Resources Practice and Innovation Competition',zh:'全国大学生土地资源实践创新大赛'},subtitle:{en:'Core team member',zh:'核心成员'},status:{en:'National First Prize',zh:'国家级一等奖'}},
    {title:{en:'China International College Students’ Innovation Competition (2025), Liaoning Division',zh:'中国国际大学生创新大赛（2025）辽宁赛区'},date:'2025',subtitle:{en:'Project lead',zh:'第一负责人'},status:{en:'Provincial Silver Award',zh:'省级银奖'}},
    {title:{en:'National Green Building Design Competition',zh:'全国绿色建筑设计竞赛'},subtitle:{en:'Project lead',zh:'第一负责人'},status:{en:'National Excellence Award',zh:'国家级优秀奖'}},
    {title:{en:'2024 Northeast China Rural Revitalization Competition',zh:'2024 东北地区“乡村振兴”主题竞赛'},date:'2024',subtitle:{en:'Core team member',zh:'核心成员'},status:{en:'Provincial Third Prize',zh:'省级三等奖'}},
    {title:{en:'Cultural Symbiosis: Immersive Scenarios for Rural Cultural Revitalization',zh:'“朝”忆共生——沉浸式场景赋能乡村文化振兴路径探索'},subtitle:{en:'Project lead',zh:'第一负责人'},status:{en:'Provincial Undergraduate Innovation Project',zh:'省级大创项目'}},
    {title:{en:'Renewing Cultural Memory: Integrated Agriculture, Culture and Tourism in an Ethnic Village',zh:'“朝”梦重辉，“族”韵新生——基于民族文化传承与活化的特色村庄农文旅协同发展项目'},subtitle:{en:'Project lead',zh:'第一负责人'},status:{en:'University Red Journey Project',zh:'校级红旅项目'}},
    {title:{en:'Tourist Spatial Behavior and Landscape Production under Media Discipline',zh:'媒体规训下的游客空间行为与景观生产'},subtitle:{en:'Project lead',zh:'第一负责人'},status:{en:'University Research Training Project',zh:'校级科研训练'},description:{en:'Study of social-media-driven tourist spaces; the specific case site is not disclosed in the supplied materials.',zh:'围绕网红打卡地展开研究；提供材料中的具体案例地为占位，未作为正式题名发布。'}}
  ],
  activities: [
    {title:{en:'Rural Culture & Tourism Fieldwork',zh:'乡村文化与旅游调研'},description:{en:'Led a 15-member interdisciplinary team; completed over 30 days of fieldwork and 32 stakeholder interviews. Supported four themed activities attracting over 6,000 visitors, and delivered planning, visual and communication materials.',zh:'带领 15 人跨学科团队，开展 30 余天田野调研与 32 场利益相关者访谈，支持开展 4 场主题活动、吸引 6,000 余名游客，交付规划、视觉与传播材料。'}},
    {title:{en:'Volunteer Outreach & Social Practice',zh:'志愿宣讲与社会实践'},description:{en:'Served as captain of a national university volunteer outreach team focused on the spirit of the Zunyi Conference; also recognized as captain of a national outstanding social practice team.',zh:'担任全国大学生遵义会议精神志愿宣讲团队长，并获评全国优秀社会实践团队队长。'}},
    {title:{en:'Theatre & Campus Life',zh:'戏剧与校园生活'},description:{en:'Recognized as an outstanding performer at the Liaoning Provincial University Drama Festival.',zh:'获评辽宁省大学生戏剧节优秀演员。'}}
  ],
  photos: [],
  projects: [
    {title:{en:'Commerce Operations Intelligence',zh:'电商经营分析与运营决策'},url:'https://github.com/jeffreyzhjin/commerce-operations-intelligence',description:{en:'A decision dashboard connecting KPI anomalies, revenue drivers, RFM segments and cohort retention to prioritized operating actions. Uses reproducible synthetic data for portfolio demonstration.',zh:'把 KPI 异常、收入驱动因素、RFM 用户分层与队列留存转化为有优先级的运营行动。使用可复现的模拟数据进行作品展示。'},tags:['Python','Streamlit','pandas','Plotly'],links:[{label:{en:'Live demo',zh:'在线演示'},url:'https://zhang-jin-commerce-operations.streamlit.app/'},{label:{en:'PRD',zh:'产品需求文档'},url:'https://github.com/jeffreyzhjin/commerce-operations-intelligence/blob/main/docs/PRD.md'}]},
    {title:{en:'Evidence-Grounded Business Research Agent',zh:'商业研究决策助手'},url:'https://github.com/jeffreyzhjin/business-research-decision-agent',description:{en:'Turns an open-ended business question into a research plan, retrieved sources, evidence-quality assessment and a decision brief with traceable citations.',zh:'将开放式商业问题转化为研究规划、外部检索、证据质量评估与带可追溯引用的决策简报。'},tags:['AI','Research','Evidence evaluation'],links:[{label:{en:'Live demo',zh:'在线演示'},url:'https://business-research-decision-agent.vercel.app'}]},
    {title:{en:'Low-altitude Economy Scenario Strategy',zh:'低空经济场景战略研究'},url:'https://github.com/jeffreyzhjin/low-altitude-economy-strategy',description:{en:'Compares six entry scenarios through an explicit weighted decision model, with policy evidence, sensitivity analysis, an editable Excel model and an interactive simulator. Scores are analyst judgments, not forecasts.',zh:'结合政策证据与显式加权决策模型比较六类进入场景，提供敏感性分析、可编辑 Excel 模型与交互模拟器。评分为分析判断，不是市场预测。'},tags:['Python','Strategy','Excel','Streamlit'],links:[{label:{en:'Live simulator',zh:'交互模拟器'},url:'https://zhang-jin-low-altitude-strategy.streamlit.app/'},{label:{en:'Strategy brief',zh:'战略简报'},url:'https://github.com/jeffreyzhjin/low-altitude-economy-strategy/blob/main/report/low-altitude-economy-strategy-brief.pdf'}]},
    {title:{en:'AI Job Insight Assistant',zh:'AI 求职洞察助手'},url:'https://github.com/jeffreyzhjin/ai-job-insight-assistant',description:{en:'Structures job requirements, maps them to résumé evidence, identifies capability gaps and generates role-specific interview preparation. Supports local demonstration and optional structured AI analysis.',zh:'结构化岗位要求，基于简历证据匹配能力、识别差距并生成岗位面试准备建议；支持本地演示和可选的结构化 AI 分析。'},tags:['Python','Streamlit','Pydantic','OpenAI API'],links:[{label:{en:'Live demo',zh:'在线演示'},url:'https://zhang-jin-ai-job-insight.streamlit.app/'},{label:{en:'PRD',zh:'产品需求文档'},url:'https://github.com/jeffreyzhjin/ai-job-insight-assistant/blob/main/docs/PRD.md'}]},
    {title:{en:'Personal Website',zh:'个人主页'},url:'https://github.com/jeffreyzhjin/jeffreyzhjin.github.io',description:{en:'A bilingual archive of experiences, research, projects and everyday moments.',zh:'同页双语展示经历、研究、项目与日常片段的个人档案。'},tags:['HTML','CSS','JavaScript']}
  ]
};
