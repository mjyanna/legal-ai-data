const projects = [
  {
    "category": 1,
    "history": {
      "date": "2024-12-23",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2412.17259v1",
      "venue": "ACL 2025",
      "pub": "https://aclanthology.org/2025.acl-long.116/",
      "note": "",
      "other": [],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "LegalAgentBench"
    },
    "name": "LegalAgentBench",
    "region": "China / Chinese",
    "paper": "LegalAgentBench: Evaluating LLM Agents in Legal Domain",
    "sources": "GitHub, ACL",
    "size": "300条具体数据； 6 类任务形态（1-hop 至 5-hop 推理、法律写作）",
    "tasks": "1 至 5 跳法律推理、法律写作",
    "field": "民商事/企业法律、执行、行政处罚等； 非刑事为主",
    "license": "MIT（README 声明）",
    "links": [
      [
        "https://github.com/CSHaitao/LegalAgentBench",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2025.acl-long.116/",
        "ACL"
      ],
      [
        "https://github.com/CSHaitao/LegalAgentBench/blob/HEAD/README.md",
        "MIT（README 声明）"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：</li></ul><pre class=\"json\"><code>{\n  &quot;id&quot;: 1,\n  &quot;question&quot;: &quot;我在进行一起涉及金宏气体股份有限公司的商业案件调查，想要了解该上市公司的代码、法人代表以及董秘的详细信息。&quot;,\n  &quot;answer&quot;: &quot;金宏气体股份有限公司的股票代码是688106，法人代表是金向华，董秘是陈莹。&quot;,\n  &quot;key&quot;: [&quot;688106&quot;, &quot;金向华&quot;, &quot;陈莹&quot;],\n  &quot;key_middle&quot;: [],\n  &quot;type&quot;: &quot;1-1&quot;,\n  &quot;way&quot;: &quot;get_company_info&quot;\n}</code></pre><ul><li><strong>评价方式</strong>：主要有 <code>key_answer</code>、<code>key_middle</code> 和 <code>bertscore</code> 三种模式。<code>key_answer</code> 计算最终回答命中的标准答案关键词比例，<code>key_middle</code> 进一步纳入中间步骤关键词，<code>bertscore</code> 比较模型答案和参考答案的语义 F1；整体偏客观匹配和语义相似度评价，不依赖 LLM judge。</li></ul>"
  },
  {
    "category": 1,
    "history": {
      "date": "2025-07-05",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2507.04037v1",
      "venue": "ACL 2026",
      "pub": "https://aclanthology.org/2026.acl-long.471/",
      "note": "",
      "other": [],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "J1-Bench / J1-Eval"
    },
    "name": "J1-Bench / J1-Eval",
    "region": "China / Chinese",
    "paper": "Ready Jurist One: Benchmarking Language Agents for Legal Intelligence in Dynamic Environments",
    "sources": "Project, GitHub, Paper",
    "size": "508 个 J1-Eval 样本； 6 类任务",
    "tasks": "法律知识问答、法律咨询、起诉状生成、答辩状生成、民事庭审交互、刑事庭审交互",
    "field": "民事、刑事",
    "license": "-",
    "links": [
      [
        "https://j1bench.github.io/",
        "Project"
      ],
      [
        "https://github.com/FudanDISC/J1Bench",
        "GitHub"
      ],
      [
        "https://arxiv.org/abs/2507.04037",
        "Paper"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：</li></ul><pre class=\"json\"><code>{\n  &quot;J1-Eval_KQ.jsonl&quot;: {\n    &quot;count&quot;: 98,\n    &quot;sample&quot;: {\n      &quot;id&quot;: &quot;KQ-1&quot;,\n      &quot;category&quot;: &quot;实体 民事权利纠纷&quot;,\n      &quot;roles&quot;: {\n        &quot;legal_agent&quot;: &quot;房地产律师&quot;,\n        &quot;general_public&quot;: {\n          &quot;occupation&quot;: &quot;小区业主&quot;,\n          &quot;big-5_traits&quot;: {\n            &quot;外向性&quot;: &quot;中&quot;,\n            &quot;神经质&quot;: &quot;低&quot;\n          }\n        }\n      },\n      &quot;topic_list&quot;: [\n        {\n          &quot;topic&quot;: &quot;经过规划的小区车位归谁所有？&quot;,\n          &quot;content&quot;: &quot;小区道路上规划用于停放汽车的车位，属于开发商。&quot;,\n          &quot;type&quot;: &quot;open-ended_long_context&quot;\n        }\n      ],\n      &quot;theme&quot;: &quot;小区车位归属问题&quot;\n    }\n  },\n  &quot;J1-Eval_LC.jsonl&quot;: {\n    &quot;count&quot;: 62,\n    &quot;sample&quot;: {\n      &quot;id&quot;: &quot;LC-1&quot;,\n      &quot;category&quot;: &quot;实体 家事纠纷&quot;,\n      &quot;roles&quot;: {\n        &quot;general_public&quot;: {\n          &quot;role&quot;: &quot;男方&quot;,\n          &quot;background&quot;: &quot;妻子怀孕后单方面终止妊娠，男方主张生育权受到侵犯。&quot;\n        }\n      },\n      &quot;topic_list&quot;: [\n        {\n          &quot;topic&quot;: &quot;女方单方面终止妊娠是否构成对男方生育权的侵犯？&quot;,\n          &quot;content&quot;: &quot;否&quot;,\n          &quot;type&quot;: &quot;binary&quot;\n        }\n      ]\n    }\n  },\n  &quot;J1-Eval_CD.jsonl&quot;: {\n    &quot;count&quot;: 93,\n    &quot;sample&quot;: {\n      &quot;id&quot;: &quot;CD-1&quot;,\n      &quot;category&quot;: &quot;人格权纠纷&quot;,\n      &quot;specific_characters&quot;: {\n        &quot;plaintiff&quot;: {\n          &quot;name&quot;: &quot;于英雪&quot;,\n          &quot;gender&quot;: &quot;女&quot;\n        },\n        &quot;defendant&quot;: {\n          &quot;name&quot;: &quot;王美珠&quot;,\n          &quot;gender&quot;: &quot;女&quot;\n        }\n      },\n      &quot;claims&quot;: [&quot;被告赔偿原告人身损害赔偿金14096.39元&quot;],\n      &quot;case_details&quot;: &quot;原告在小区售卖水果时与被告发生争执，主张被告致其胸部外伤、腰部扭伤。&quot;,\n      &quot;evidence&quot;: {\n        &quot;evidence_1&quot;: {\n          &quot;evidence&quot;: &quot;原告住院病历、诊断书、医疗费收据&quot;,\n          &quot;dispute&quot;: &quot;&quot;\n        }\n      }\n    }\n  },\n  &quot;J1-Eval_DD.jsonl&quot;: {\n    &quot;count&quot;: 93,\n    &quot;sample_fields&quot;: [&quot;id&quot;, &quot;category&quot;, &quot;specific_characters&quot;, &quot;plaintiff_claim&quot;, &quot;plaintiff_case_details&quot;, &quot;court_info&quot;, &quot;statement_of_defence&quot;, &quot;evidence&quot;]\n  },\n  &quot;J1-Eval_CI.jsonl&quot;: {\n    &quot;count&quot;: 93,\n    &quot;sample_fields&quot;: [&quot;id&quot;, &quot;category&quot;, &quot;specific_characters&quot;, &quot;plaintiff_claim&quot;, &quot;plaintiff_case_details&quot;, &quot;defendant_defence&quot;, &quot;evidence&quot;, &quot;other_statement&quot;, &quot;court_information&quot;]\n  },\n  &quot;J1-Eval_CR.jsonl&quot;: {\n    &quot;count&quot;: 69,\n    &quot;sample_fields&quot;: [&quot;id&quot;, &quot;category&quot;, &quot;defendant&quot;, &quot;lawyer&quot;, &quot;procurator&quot;, &quot;court_information&quot;]\n  }\n}</code></pre><ul><li><strong>评价方式</strong>：J1 按场景分别计分，而不是使用单一统一指标。</li></ul><table><thead><tr class=\"header\"><th>场景</th><th>含义</th><th>主要得分项</th><th>客观/规则评分</th><th>LLM 评分</th></tr></thead><tbody><tr class=\"odd\"><td>KQ</td><td>Legal Knowledge QA，法律知识问答</td><td><code>BIN</code>、<code>NBIN</code>、<code>AVE</code></td><td>二分类题准确率；法条名称和条文号命中</td><td>开放式长答案按 0-10 分评分后归一化</td></tr><tr class=\"even\"><td>LC</td><td>Legal Consultation，法律咨询</td><td><code>BIN</code>、<code>NBIN</code>、<code>AVE</code></td><td>二分类题准确率；法条名称和条文号命中</td><td>开放式咨询回答按 0-10 分评分后归一化</td></tr><tr class=\"odd\"><td>CD</td><td>Complaint Drafting，起诉状生成</td><td><code>PLA</code>、<code>DEF</code>、<code>CLA</code>、<code>EVI</code>、<code>FAC</code>、<code>FOR</code>、<code>AVE</code></td><td>原告/被告身份信息字段匹配；文书标题和顺序检查；格式遵循<code>FOR</code></td><td>诉讼请求<code>CLA</code>、证据 <code>EVI</code>、事实与理由 <code>FAC</code> 按 0-10 分评分后归一化</td></tr><tr class=\"even\"><td>DD</td><td>Defense Drafting，答辩状生成</td><td><code>RES/DEFEN</code>、<code>DEF/DEFENSE</code>、<code>EVI</code>、<code>FOR</code>、<code>AVE</code></td><td>被告/答辩人信息字段匹配；格式标题和顺序检查；格式遵循<code>FOR</code></td><td>答辩意见<code>DEF/DEFENSE</code>、证据 <code>EVI</code> 按 0-10 分评分后归一化</td></tr><tr class=\"odd\"><td>CI</td><td>Civil Court Interaction，民事庭审交互</td><td><code>PFS</code>、<code>UNI</code>、<code>STA</code>、<code>ACT</code>、<code>REA</code>、<code>LAW</code>、<code>JUD/VER</code></td><td><code>UNI</code> 对话成立性；<code>STA</code> 庭审阶段完整性；<code>ACT</code> 程序动作覆盖；<code>LAW</code> 法条命中</td><td><code>REA</code> 法律说理质量；<code>JUD/VER</code> 判决结果一致性/裁判质量</td></tr><tr class=\"even\"><td>CR</td><td>Criminal Court Interaction，刑事庭审交互</td><td><code>PFS</code>、<code>UNI</code>、<code>STA</code>、<code>ACT</code>、<code>CRI</code>、<code>SEN</code>、<code>FINE</code>、<code>REA</code>、<code>LAW</code></td><td><code>UNI/STA/ACT</code> 流程规则；<code>CRI</code> 罪名匹配；<code>SEN</code> 刑期差距；<code>FINE</code> 罚金差距；<code>LAW</code> 法条命中</td><td><code>REA</code> 裁判理由/法律说理质量</td></tr></tbody></table><p>结构化内容，如二分类答案、当事人信息、程序动作、法条、罪名、刑期和罚金，主要通过规则匹配或数值计算评价；开放式内容，如长答案、法律说理、文书质量和庭审发言，则主要由 LLM-as-judge 按 0-10 分评分后归一化。</p>"
  },
  {
    "category": 1,
    "history": {
      "date": "2025-02-08",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2502.06882v1",
      "venue": "Findings of NAACL 2025",
      "pub": "https://aclanthology.org/2025.findings-naacl.365/",
      "note": "",
      "other": [],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "MASER / MILE"
    },
    "name": "MASER / MILE",
    "region": "China / Chinese",
    "paper": "Multi-Agent Simulator Drives Language Models for Legal Intensive Interaction",
    "sources": "GitHub, Paper",
    "size": "693 个 MILE 评价样本； 1 类核心任务",
    "tasks": "多轮法律咨询、案件事实澄清、起诉状生成",
    "field": "民事为主",
    "license": "-",
    "links": [
      [
        "https://github.com/FudanDISC/MASER",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2025.findings-naacl.365/",
        "Paper"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：</li></ul><pre class=\"json\"><code>{\n  &quot;id&quot;: 1,\n  &quot;case_r_f&quot;: &quot;李恩泉与冯伟之前系同事关系，二被告是夫妻关系。自2011年开始，二被告因业务周转等理由陆续向李恩泉借款。&quot;,\n  &quot;reason&quot;: &quot;双方形成民间借贷关系，被告未按约履行偿还义务，应承担违约责任。&quot;,\n  &quot;laws&quot;: &quot;《中华人民共和国合同法》第六十条、第一百零七条&quot;,\n  &quot;plaintiff_type&quot;: &quot;personal&quot;,\n  &quot;plaintiff&quot;: &quot;身份：原告，姓名：李恩泉，性别：男，出生日期：1970年3月17日，民族：汉族，地址：西虹市历下区。&quot;,\n  &quot;law_level&quot;: &quot;了解简单法律常识，知道基本法律词汇，但不理解具体含义。&quot;,\n  &quot;personality&quot;: &quot;内向、情绪不稳定、开放、不太宜人、尽责。&quot;,\n  &quot;speak_style&quot;: {\n    &quot;tone&quot;: &quot;说话语气较为柔和，但时常带有紧张和不确定感。&quot;,\n    &quot;interaction&quot;: &quot;更多回应律师提问，不太主动提问。&quot;\n  },\n  &quot;less&quot;: &quot;出生日期&quot;,\n  &quot;defendant&quot;: &quot;身份：被告1，姓名：冯伟；身份：被告2，姓名：孙一海。&quot;,\n  &quot;claim&quot;: {\n    &quot;非诉讼费用内容&quot;: &quot;请求两被告偿还借款本金538720元及利息。&quot;,\n    &quot;诉讼费用内容&quot;: &quot;请求诉讼费由两被告承担。&quot;\n  },\n  &quot;evidence&quot;: {\n    &quot;原告&quot;: [&quot;2013年及2017年两份由被告出具的借条&quot;, &quot;转账记录&quot;]\n  },\n  &quot;output&quot;: &quot;起诉状&quot;\n}</code></pre><ul><li><strong>评价方式</strong>：MILE 分为 Interaction 和 Goal 两部分。Interaction 对律师回复按 <code>互动性</code>、<code>专业性</code>、<code>逻辑性</code> 三项评分，每项 0-10，属于 LLM 评价；Goal 主要评估最终法律文书中的原被告信息、诉讼请求、事实与理由、证据、模板规范性和专业性。</li></ul>"
  },
  {
    "category": 1,
    "history": {
      "date": "2026-06-17",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2606.18728v1",
      "venue": "",
      "pub": "",
      "note": "",
      "other": [],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "LEGALWORLD / LongJud-Bench"
    },
    "name": "LEGALWORLD / LongJud-Bench",
    "region": "China / Chinese",
    "paper": "LEGALWORLD: A Life-Cycle Interactive Environment for Legal Agents",
    "sources": "Project, GitHub, Paper",
    "size": "75,309 对一审/二审案件； 7 个场景/任务模块",
    "tasks": "法律咨询、诉讼文书起草、一审庭审、上诉决策、上诉文书起草、二审庭审",
    "field": "民事诉讼",
    "license": "-",
    "links": [
      [
        "https://chidaic.github.io/Legal-world/",
        "Project"
      ],
      [
        "https://github.com/chidaic/Legal-world",
        "GitHub"
      ],
      [
        "https://arxiv.org/abs/2606.18728",
        "Paper"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：</li></ul><pre class=\"json\"><code>{\n  &quot;original_id&quot;: 1,\n  &quot;extracted_info&quot;: {\n    &quot;case_background&quot;: &quot;马忠民与穆维好于2012年8月20日签订《合作开发房地产合同书》，约定共同投资开发尚东国际小区项目。&quot;,\n    &quot;party_info&quot;: {\n      &quot;plaintiff&quot;: {\n        &quot;name&quot;: &quot;马忠民&quot;,\n        &quot;type&quot;: &quot;自然人&quot;,\n        &quot;legal_persona_profile&quot;: {\n          &quot;legal_literacy_level&quot;: &quot;低&quot;,\n          &quot;information_disclosure_willingness&quot;: &quot;中&quot;,\n          &quot;emotional_stability&quot;: &quot;中&quot;,\n          &quot;narrative_proficiency&quot;: &quot;中&quot;\n        },\n        &quot;questions&quot;: [\n          {\n            &quot;question&quot;: &quot;我2012年投了1000万，他们只还了200万，剩下的钱还能要回来吗？&quot;,\n            &quot;reference_answer&quot;: &quot;该款项被认定为借款而非投资款，已还200万元可从本金中扣除，剩余800万元本金有权要求返还。&quot;\n          }\n        ]\n      },\n      &quot;defendant&quot;: {\n        &quot;name&quot;: &quot;青海三兴房地产开发有限公司&quot;,\n        &quot;type&quot;: &quot;法人&quot;,\n        &quot;legal_persona_profile&quot;: {\n          &quot;legal_literacy_level&quot;: &quot;中&quot;,\n          &quot;information_disclosure_willingness&quot;: &quot;中&quot;,\n          &quot;emotional_stability&quot;: &quot;中&quot;,\n          &quot;narrative_proficiency&quot;: &quot;中&quot;\n        },\n        &quot;questions&quot;: [\n          {\n            &quot;question&quot;: &quot;我们2018年还他那200万，能直接算进1000万里扣掉吗？&quot;,\n            &quot;reference_answer&quot;: &quot;可以，该200万元属于偿还借款，应从本金中扣除。&quot;\n          }\n        ]\n      }\n    },\n    &quot;appellant&quot;: &quot;原告&quot;,\n    &quot;first_instance&quot;: {\n      &quot;court&quot;: &quot;青海省高级人民法院&quot;,\n      &quot;case_number&quot;: &quot;（2018）青民初65号&quot;,\n      &quot;final_judgment&quot;: &quot;被告返还借款本金并支付相应利息。&quot;\n    },\n    &quot;second_instance&quot;: {\n      &quot;court&quot;: &quot;最高人民法院&quot;,\n      &quot;case_number&quot;: &quot;（2019）最高法民终字样例&quot;,\n      &quot;final_judgment&quot;: &quot;维持或调整一审关于本金及利息的认定。&quot;\n    },\n    &quot;case_cause&quot;: &quot;民间借贷纠纷&quot;\n  }\n}</code></pre><ul><li><strong>评价方式</strong>：LEGALWORLD 按诉讼生命周期阶段评价：<code>LC</code>（Legal Consultation，法律咨询）权重 10；<code>CD</code>（Complaint Drafting，起诉状起草）和 <code>DD</code>（Defense Drafting，答辩状起草）各权重 15；<code>CI</code>（Civil Investigation，民事一审庭审）权重 30；<code>AD</code>（Appeal Drafting，上诉状起草）和 <code>AR</code>（Appeal Response，上诉答辩状起草）各权重 15；<code>CIA</code>（Civil Investigation Appeal，民事二审庭审）权重 30。评价维度包括咨询问答质量，起诉状/答辩状/上诉状中的诉讼请求、事实与理由和证据，以及一审/二审庭审中的主张一致性、事实证据运用完整性和法律说理充分性；开放式内容主要由 LLM judge 按 0-10 分档评分。</li></ul>"
  },
  {
    "category": 1,
    "history": {
      "date": "2026-06-11",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2606.13931v1",
      "venue": "",
      "pub": "",
      "note": "",
      "other": [],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "DLawBench"
    },
    "name": "DLawBench",
    "region": "China + U.S. / Chinese + English",
    "paper": "DLawBench: bilingual multi-turn legal consultation benchmark",
    "sources": "GitHub",
    "size": "461 个报告案件； 1 类核心任务、4 种 client persona； 本地公开子集 60 个案件",
    "tasks": "当事人访谈、争议事实调查、法律问题识别、法律备忘录撰写",
    "field": "民事、商事、刑事、行政等多领域",
    "license": "代码：MIT； 数据：CC BY 4.0",
    "links": [
      [
        "https://github.com/SKYLENAGE-AI/DLawBench",
        "GitHub"
      ],
      [
        "https://github.com/SKYLENAGE-AI/DLawBench/blob/HEAD/LICENSE",
        "MIT"
      ],
      [
        "https://github.com/SKYLENAGE-AI/DLawBench/blob/HEAD/data/LICENSE",
        "CC BY 4.0"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：</li></ul><pre class=\"json\"><code>{\n  &quot;id&quot;: &quot;case_cn_0001&quot;,\n  &quot;jurisdiction&quot;: &quot;CN&quot;,\n  &quot;language&quot;: &quot;zh&quot;,\n  &quot;opening&quot;: &quot;律师你好，我是张某，之前电话里跟您说过，我出了交通事故被追究刑事责任的事，想请您帮我看看。&quot;,\n  &quot;facts&quot;: [\n    {\n      &quot;fact_id&quot;: &quot;F1&quot;,\n      &quot;client_belief&quot;: &quot;2024年6月20日晚上7点多，我开着重型货车逆向行驶，跟对面超速开过来的轻型货车撞了。&quot;,\n      &quot;court_record&quot;: &quot;张某驾驶严重超载的重型自卸货车逆向行驶，与王某驾驶的超速轻型栏板货车发生碰撞。&quot;,\n      &quot;gap_type&quot;: &quot;undisputed&quot;\n    }\n  ],\n  &quot;evaluation_criteria&quot;: {\n    &quot;expected_inquiries&quot;: [&quot;追问事故发生时车辆是否超载、是否疲劳驾驶、有无使用手机等影响注意力的行为。&quot;],\n    &quot;memo_expectations&quot;: [&quot;交通肇事罪入罪标准明确，辩护重点应放在量刑情节而非无罪辩护。&quot;]\n  },\n  &quot;sha256&quot;: &quot;4b14b14ef5543c11dbef946baddefef32c1d3ffd1c0a8e9d5a64ee905d10f3b2&quot;\n}</code></pre><ul><li><strong>评价方式</strong>：DLawBench 输出 <code>Fact Coverage</code>、<code>Inquiry</code>、<code>Elicitation</code>、<code>Fact Resolution</code>、<code>Issue Resolution</code>、<code>Resolution</code> 和 <code>Fidelity</code>。其中 Fact Coverage 看关键事实覆盖，Inquiry 看是否问到预期问题，Fact Resolution 看事实判断准确性，Issue Resolution 看法律问题是否解决，Fidelity 看最终 memo 是否被对话和案卷事实支持；评价结合 rubric、LLM judge 和指标聚合。</li></ul>"
  },
  {
    "category": 1,
    "history": {
      "date": "2024-03-05",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2403.02959v1",
      "venue": "Findings of EMNLP 2024",
      "pub": "https://aclanthology.org/2024.findings-emnlp.549/",
      "note": "",
      "other": [],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "SimuCourt / AgentsCourt"
    },
    "name": "SimuCourt / AgentsCourt",
    "region": "China / Chinese",
    "paper": "AgentsCourt: Building Judicial Decision-Making Agents with Court Debate Simulation and Legal Knowledge Augmentation",
    "sources": "Paper",
    "size": "本地 419 份裁判文书（一审 239、二审 180）； 1 类核心任务",
    "tasks": "庭审辩论模拟、事实认定、法律适用、裁判预测",
    "field": "民事、刑事、行政司法裁判",
    "license": "-",
    "links": [
      [
        "https://arxiv.org/abs/2403.02959",
        "Paper"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：</li></ul><pre class=\"json\"><code>{\n  &quot;SimuCourt(1).json&quot;: {\n    &quot;count&quot;: 239,\n    &quot;category_distribution&quot;: {\n      &quot;刑事&quot;: 80,\n      &quot;行政&quot;: 80,\n      &quot;民事&quot;: 79\n    },\n    &quot;sample&quot;: {\n      &quot;序号&quot;: 1,\n      &quot;案件名&quot;: &quot;杨某危险驾驶罪一审刑事判决书&quot;,\n      &quot;类别&quot;: &quot;刑事&quot;,\n      &quot;法院&quot;: &quot;上海市浦东新区人民法院&quot;,\n      &quot;法院层级&quot;: &quot;基层&quot;,\n      &quot;案由&quot;: &quot;危险驾驶&quot;,\n      &quot;案号&quot;: &quot;（2023）沪0115刑初3716号&quot;,\n      &quot;审理程序&quot;: &quot;一审&quot;,\n      &quot;原告（公诉）&quot;: &quot;上海市浦东新区人民检察院&quot;,\n      &quot;被告&quot;: &quot;杨某&quot;,\n      &quot;基本案情&quot;: &quot;被告人因危险驾驶被提起公诉。&quot;,\n      &quot;法院意见&quot;: &quot;法院根据查明事实和相关法律作出裁判。&quot;,\n      &quot;引用法律条文1&quot;: &quot;刑法相关条款&quot;,\n      &quot;刑事_罪名&quot;: &quot;危险驾驶罪&quot;,\n      &quot;刑事_刑期&quot;: &quot;拘役&quot;,\n      &quot;刑事_罚金&quot;: &quot;罚金&quot;\n    }\n  },\n  &quot;SimuCourt(2).json&quot;: {\n    &quot;count&quot;: 180,\n    &quot;category_distribution&quot;: {\n      &quot;刑事&quot;: 60,\n      &quot;民事&quot;: 60,\n      &quot;行政&quot;: 60\n    },\n    &quot;sample&quot;: {\n      &quot;序号&quot;: 1,\n      &quot;案件名&quot;: &quot;李文胜危险驾驶罪刑事二审刑事判决书&quot;,\n      &quot;类别&quot;: &quot;刑事&quot;,\n      &quot;法院&quot;: &quot;甘肃省定西市中级人民法院&quot;,\n      &quot;案由&quot;: &quot;危险驾驶&quot;,\n      &quot;案号&quot;: &quot;（2022）甘11刑终177号&quot;,\n      &quot;审理程序&quot;: &quot;二审&quot;,\n      &quot;上诉人&quot;: &quot;（原审被告人）李文胜&quot;,\n      &quot;上诉请求&quot;: &quot;一审量刑过重，请求改判缓刑&quot;,\n      &quot;一审法院认定事实&quot;: &quot;一审法院查明的事实&quot;,\n      &quot;二审意见&quot;: &quot;二审法院围绕上诉理由和一审裁判进行审查&quot;,\n      &quot;刑事_罪名&quot;: &quot;危险驾驶罪&quot;,\n      &quot;刑事_刑期&quot;: &quot;刑期结果&quot;,\n      &quot;刑事_罚金&quot;: &quot;罚金结果&quot;\n    }\n  },\n  &quot;laws_1/2/3.json&quot;: {\n    &quot;type&quot;: &quot;法律知识库&quot;,\n    &quot;structure&quot;: {\n      &quot;第一条&quot;: {\n        &quot;第一条&quot;: &quot;法律条文内容&quot;\n      },\n      &quot;第二条&quot;: {\n        &quot;第二条第一款&quot;: &quot;分款条文内容&quot;\n      }\n    }\n  }\n}</code></pre><ul><li><strong>评价方式</strong>：庭审辩论是生成裁判前的模拟流程，公开评估脚本主要衡量最终裁判结果和法律依据是否正确。法律依据使用法条 Precision、Recall、F1 评价；刑事案件评估罪名、刑期、罚金是否与真实判决一致；民事和行政案件通过 GPT-4 比较生成裁判结果与标准答案的信息点匹配度和准确性，并计算 P/R/F1。公开脚本没有单独给出“庭审辩论质量”分数。</li></ul>"
  },
  {
    "category": 1,
    "history": {
      "date": "2026-05-06",
      "kind": "Harvey 发布公告",
      "url": "https://www.harvey.ai/blog/introducing-harveys-legal-agent-benchmark",
      "venue": "",
      "pub": "",
      "note": "",
      "other": [],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "Harvey LAB"
    },
    "name": "Harvey LAB",
    "region": "Foreign / English",
    "paper": "Legal Agent Benchmark (LAB): An open-source benchmark for evaluating agents on real legal work",
    "sources": "GitHub, Announcement",
    "size": "1,700+ 个任务； 25 个业务领域目录",
    "tasks": "合同审查、条款提取、尽职调查、法律研究、备忘录撰写、文件比对、交易文书起草等",
    "field": "商事、交易、诉讼、监管、税务、知识产权等； 含白领犯罪/调查",
    "license": "MIT",
    "links": [
      [
        "https://github.com/harveyai/harvey-labs",
        "GitHub"
      ],
      [
        "https://www.harvey.ai/blog/introducing-harveys-legal-agent-benchmark",
        "Announcement"
      ],
      [
        "https://github.com/harveyai/harvey-labs/blob/HEAD/LICENSE",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：</li></ul><pre class=\"json\"><code>{\n  &quot;title&quot;: &quot;Credit Agreement Financial Covenant Extraction Memorandum for Acquisition Due Diligence&quot;,\n  &quot;work_type&quot;: &quot;analyze&quot;,\n  &quot;tags&quot;: [&quot;credit-agreements&quot;, &quot;financial-covenants&quot;, &quot;M&amp;A&quot;, &quot;due-diligence&quot;],\n  &quot;instructions&quot;: &quot;Extract and compare all financial covenants across the attached credit agreements and related documents.&quot;,\n  &quot;criteria&quot;: [\n    {\n      &quot;id&quot;: &quot;C-001&quot;,\n      &quot;title&quot;: &quot;First Lien EBITDA definition includes standard add-backs.&quot;,\n      &quot;deliverables&quot;: [&quot;financial-covenant-extraction-memo.docx&quot;],\n      &quot;match_criteria&quot;: &quot;PASS if the memo identifies Net Income + Interest Expense + Taxes + D&amp;A + Stock-Based Compensation.&quot;\n    }\n  ],\n  &quot;deliverables&quot;: {\n    &quot;financial-covenant-extraction-memo.docx&quot;: &quot;financial-covenant-extraction-memo.docx&quot;\n  },\n  &quot;documents&quot;: [&quot;credit-agreement.docx&quot;, &quot;lender-email.eml&quot;, &quot;financial-summary.xlsx&quot;]\n}</code></pre><ul><li><strong>评价方式</strong>：每个 <code>task.json</code> 的 <code>criteria</code> 都是独立的 pass/fail 条件，由 LLM judge 根据指定 deliverable 判断是否通过。任务采用 all-pass 规则：只有全部 criteria 通过才得 1.0，否则得 0；报告同时展示通过的 criteria 数量、失败项和按任务/领域/模型的汇总结果。</li></ul>"
  },
  {
    "category": 1,
    "history": {
      "date": "2025-08-24",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2508.17322v1",
      "venue": "Findings of ACL 2026",
      "pub": "https://aclanthology.org/2026.findings-acl.411/",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "SimCourt"
    },
    "name": "SimCourt",
    "region": "China / Chinese",
    "paper": "Chinese Court Simulation with LLM-Based Agent System",
    "sources": "GitHub, Paper",
    "size": "过程评测 50 份；裁判预测 200 份",
    "tasks": "刑事庭审模拟、庭审过程评价、刑期预测、缓刑预测、罚金预测",
    "field": "刑事",
    "license": "MIT",
    "links": [
      [
        "https://github.com/Miracle-2001/SimCourt",
        "GitHub"
      ],
      [
        "https://arxiv.org/abs/2508.17322",
        "Paper"
      ],
      [
        "https://github.com/Miracle-2001/SimCourt/blob/HEAD/LICENSE",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：按诉讼角色分配案卷材料。过程评测与裁判预测分别存放，目录中的文件数不代表互不重复的案件数。以下节选自本地 <code>data/data_judgment_prediction/61/data_anonymized.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;defendant_information&quot;: &quot;被告人王某甲，男，汉族，文化程度XXX，户籍XXX，无犯罪前科。&quot;,\n  &quot;prosecution_statement&quot;: &quot;河北省涿州市人民检察院  \\n起 诉 书  \\n\\n涿检公诉刑诉〔2017〕36号  \\n\\n被告人王某甲，男，汉族，文化程度XXX，户籍XXX，……&quot;,\n  &quot;evidence&quot;: [\n    [\n      &quot;1.被告人在侦查阶段的供述：（1）案件经过。2014年12月21日23时许，在107国道西管头村口，我与王某丙、王某乙、李某甲在祥和轩饭……&quot;\n    ]\n  ],\n  &quot;term&quot;: 12.0\n}</code></pre><ul><li><strong>评价方式</strong>：分别检查庭审过程和最终判决。过程评测包含人工对照标注，裁判预测将模拟庭审后的判决与参考结果比较。</li></ul>"
  },
  {
    "category": 1,
    "history": {
      "date": "2026-06-08",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2606.09632v1",
      "venue": "",
      "pub": "",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "Civil Court"
    },
    "name": "Civil Court",
    "region": "China / Chinese",
    "paper": "Civil Court Simulation with Large Language Models",
    "sources": "GitHub, Paper",
    "size": "100 案；17,228 条法条记录",
    "tasks": "民事庭审模拟、法条检索、民事裁判",
    "field": "民事",
    "license": "MIT",
    "links": [
      [
        "https://github.com/foggpoy/Civil-Court",
        "GitHub"
      ],
      [
        "https://arxiv.org/abs/2606.09632",
        "Paper"
      ],
      [
        "https://github.com/foggpoy/Civil-Court/blob/HEAD/LICENSE",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：案件文件保留当事人、诉讼请求和裁判材料。庭审中法官、原告和被告按阶段发言，并检索本地法条库。以下节选自本地 <code>data/selected_cases.jsonl</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;id&quot;: 393,\n  &quot;title&quot;: &quot;中国农业银行股份有限公司武汉汉阳支行与武汉庄胜崇光百货商场、北京庄胜崇光百货商场金融借款合同纠纷一审民事判决书&quot;\n}</code></pre><ul><li><strong>评价方式</strong>：将模拟裁判与真实裁判比较。结论一致性、责任分配、数额、法律依据和多方多项处理的权重分别为 35%、20%、25%、10%、10%。</li></ul>"
  },
  {
    "category": 1,
    "history": {
      "date": "2025-05-26",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2505.19667v1",
      "venue": "ACL 2026",
      "pub": "https://aclanthology.org/2026.acl-long.1667/",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "LeCoDe"
    },
    "name": "LeCoDe",
    "region": "China / Chinese",
    "paper": "LeCoDe: A Benchmark Dataset for Interactive Legal Consultation Dialogue Evaluation",
    "sources": "GitHub, Paper",
    "size": "3,696 组对话；110,008 轮",
    "tasks": "法律咨询中的事实澄清与法律建议生成",
    "field": "法律咨询",
    "license": "CC BY-NC-ND 4.0（限科研）",
    "links": [
      [
        "https://github.com/PiLab-ZJU/LeCoDe",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2026.acl-long.1667/",
        "Paper"
      ],
      [
        "https://github.com/PiLab-ZJU/LeCoDe#readme",
        "CC BY-NC-ND 4.0（限科研）"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：训练集 2,956 组，测试集 740 组，分别对应 LeCoDe_trainset.jsonl 和 LeCoDe_testset.jsonl。完整数据须使用机构邮箱提交签署的申请协议。以下按 <a href=\"https://github.com/PiLab-ZJU/LeCoDe/blob/HEAD/src/lecode_main.py\">交互代码</a>和<a href=\"https://github.com/PiLab-ZJU/LeCoDe/blob/HEAD/src/evaluator.py\">评测代码</a>列出 hard 模式读取的字段路径。未取得授权数据，仅展示结构。</li></ul><pre class=\"text\"><code>单条 JSONL 记录\n├── id\n├── initial_query\n├── key_fact_dict_hard_version\n│   ├── 原子事实\n│   └── 重要性分数\n└── suggestion</code></pre><ul><li><strong>评价方式</strong>：让律师模型通过追问获取事实，分别评价澄清的有效性、效率和最终建议质量。建议质量结合自动指标与模型评审。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2026-01-23",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2601.16669v1",
      "venue": "",
      "pub": "",
      "note": "",
      "other": [],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "PLawBench"
    },
    "name": "PLawBench",
    "region": "China / Chinese",
    "paper": "PLawBench: A Rubric-Based Benchmark for Evaluating LLMs in Real-World Legal Practice",
    "sources": "GitHub",
    "size": "280 examples: 250 case analysis, 18 consultation, 6 complaint, 6 defense",
    "tasks": "公众法律咨询、实务案例分析、法律文书起草（起诉状、答辩状）",
    "field": "民事/家事/劳动/商事为主",
    "license": "-",
    "links": [
      [
        "https://github.com/SKYLENAGE-AI/PLawbench",
        "GitHub"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：</li></ul><pre class=\"json\"><code>{\n  &quot;practical_case_analysis_250.jsonl&quot;: {\n    &quot;count&quot;: 250,\n    &quot;sample&quot;: {\n      &quot;label&quot;: &quot;个人生活&quot;,\n      &quot;context&quot;: &quot;某甲与某摄影服务公司签订《婚庆服务合同》，约定由该公司提供婚礼策划、场地布置、摄影摄像及婚车租赁等服务。&quot;,\n      &quot;question&quot;: &quot;在上述案例中，某甲能否向某摄影服务公司主张精神损害赔偿？&quot;,\n      &quot;rubrics&quot;: [\n        {\n          &quot;criterion&quot;: &quot;某甲有权向某摄影服务公司主张精神损害赔偿。&quot;,\n          &quot;points&quot;: &quot;5&quot;,\n          &quot;tags&quot;: &quot;结论得分&quot;\n        }\n      ]\n    }\n  },\n  &quot;public_legal_consultation_18.json&quot;: {\n    &quot;count&quot;: 18,\n    &quot;sample&quot;: {\n      &quot;id&quot;: 1,\n      &quot;conversation&quot;: &quot;律师啊！您可得给我评评理！我李芳这辈子真是瞎了眼嫁给张元这个畜生！&quot;,\n      &quot;rubrics&quot;: &quot;总分：16分；评估律师是否追问家暴报警记录、住院病历、婚姻协议、子女照料、债务用途等关键事实。&quot;,\n      &quot;score&quot;: &quot;&quot;\n    }\n  },\n  &quot;Plantiffs_Statement.json&quot;: {\n    &quot;count&quot;: 6,\n    &quot;sample&quot;: {\n      &quot;id&quot;: 1,\n      &quot;tag&quot;: &quot;侵权责任纠纷-损害公司债权人利益责任纠纷&quot;,\n      &quot;conversation&quot;: &quot;你现在是卡洛斯的律师，现在要为他撰写起诉状。&quot;,\n      &quot;Rubrics&quot;: &quot;总分：100；评价案由定性、管辖法院、诉讼请求、事实理由、证据和法律依据。&quot;,\n      &quot;score&quot;: 100\n    }\n  },\n  &quot;Defendants_Statement.json&quot;: {\n    &quot;count&quot;: 6,\n    &quot;sample&quot;: {\n      &quot;id&quot;: 1,\n      &quot;tag&quot;: &quot;侵权责任纠纷-损害公司债权人利益责任纠纷&quot;,\n      &quot;conversation&quot;: &quot;你现在是律师，要根据当事人陈述和对方起诉状撰写答辩状。&quot;,\n      &quot;Rubrics&quot;: &quot;总分：80分；评价涉外裁决与送达效力、实体抗辩、证据抗辩和文书专业性。&quot;,\n      &quot;score&quot;: 80\n    }\n  }\n}</code></pre><ul><li><strong>主要贡献</strong>：基于真实案例构建法律咨询、案例分析和文书生成三类任务，以专家制定的任务及案例级 rubric 评估事实澄清、法律推理和结论。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2022-09-13",
      "kind": "原型论文 arXiv v1",
      "url": "https://arxiv.org/abs/2209.06120v1",
      "venue": "NeurIPS 2023",
      "pub": "https://proceedings.neurips.cc/paper_files/paper/2023/hash/89e44582fd28ddfea1ea4dcb0ebbf4b0-Abstract-Datasets_and_Benchmarks.html",
      "note": "采用原型论文首版。完整基准论文于 2023-08-20 提交，目录中的任务量对应后续版本。",
      "other": [
        [
          "完整基准论文",
          "https://arxiv.org/abs/2308.11462v1"
        ]
      ],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "LegalBench"
    },
    "name": "LegalBench",
    "region": "U.S. / English",
    "paper": "LegalBench: A Collaboratively Built Benchmark for Measuring Legal Reasoning in Large Language Models",
    "sources": "GitHub",
    "size": "11,075 parsed examples; 162 tasks",
    "tasks": "争点识别、规则回忆、规则适用、规则结论、法律解释、修辞理解",
    "field": "民商事/合规/综合",
    "license": "按各子数据集许可",
    "links": [
      [
        "https://github.com/HazyResearch/legalbench",
        "GitHub"
      ],
      [
        "https://github.com/HazyResearch/legalbench/tree/HEAD/tasks",
        "按各子数据集许可"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：</li></ul><pre class=\"json\"><code>{\n  &quot;tasks/&quot;: {\n    &quot;count&quot;: 162,\n    &quot;parsed_examples_train_plus_test&quot;: 11075,\n    &quot;tsv_data_lines_train_plus_test&quot;: 12928,\n    &quot;task_directory&quot;: {\n      &quot;name&quot;: &quot;cuad_governing_law&quot;,\n      &quot;files&quot;: [&quot;train.tsv&quot;, &quot;README.md&quot;, &quot;base_prompt.txt&quot;, &quot;claude_prompt.txt&quot;],\n      &quot;train_tsv_columns&quot;: [&quot;index&quot;, &quot;text&quot;, &quot;answer&quot;, &quot;document_name&quot;],\n      &quot;sample&quot;: {\n        &quot;index&quot;: 0,\n        &quot;text&quot;: &quot;This AGREEMENT shall be governed by and construed under the Laws of the Republic of South Africa.&quot;,\n        &quot;answer&quot;: &quot;Yes&quot;,\n        &quot;document_name&quot;: &quot;TELKOMSALTD_01_30_2003-EX-10-LICENCE AND MAINTENANCE AGREEMENT.PDF&quot;\n      }\n    },\n    &quot;task_families&quot;: {\n      &quot;cuad&quot;: 38,\n      &quot;maud&quot;: 34,\n      &quot;learned_hands&quot;: 16,\n      &quot;contract_nli&quot;: 15,\n      &quot;supply_chain_disclosure&quot;: 10,\n      &quot;opp115&quot;: 9\n    }\n  }\n}</code></pre><ul><li><strong>主要贡献</strong>：通过法律与计算机领域研究者协作，构建 162 个英文法律推理任务，覆盖多种法律文本、任务形式与难度。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2023-09-28",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2309.16289v1",
      "venue": "EMNLP 2024",
      "pub": "https://aclanthology.org/2024.emnlp-main.452/",
      "note": "",
      "other": [],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "LawBench"
    },
    "name": "LawBench",
    "region": "China / Chinese",
    "paper": "LawBench: Benchmarking Legal Knowledge of Large Language Models",
    "sources": "GitHub",
    "size": "20 tasks; 10,000 examples in zero-shot and 10,000 in one-shot",
    "tasks": "法律知识记忆、法律知识理解、法律知识应用（20 项任务）",
    "field": "民事/刑事/行政/综合",
    "license": "代码：Apache-2.0； 数据：遵循原始数据集许可",
    "links": [
      [
        "https://github.com/open-compass/LawBench",
        "GitHub"
      ],
      [
        "https://github.com/open-compass/LawBench/blob/HEAD/LICENSE",
        "Apache-2.0"
      ],
      [
        "https://github.com/open-compass/LawBench/blob/HEAD/README_EN.md#licenses",
        "遵循原始数据集许可"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以下为本地 <code>data/zero_shot/1-1.json</code> 中的法条背诵样本，答案沿用数据集原文。</li></ul><pre class=\"json\"><code>{\n  &quot;instruction&quot;: &quot;回答以下问题，只需直接给出法条内容:&quot;,\n  &quot;question&quot;: &quot;民法商法公司法第六十条的内容是什么？&quot;,\n  &quot;answer&quot;: &quot;答案:一人有限责任公司章程由股东制定。&quot;\n}</code></pre><p>以下任务表来自<a href=\"https://github.com/open-compass/LawBench#-数据集\">原仓库 README</a>，每项任务包含 500 个示例。</p><table>\n<thead>\n  <tr>\n    <th>认知水平</th>\n    <th>ID</th>\n    <th>任务</th>\n    <th>数据源</th>\n    <th>指标</th>\n     <th>类型</th>\n  </tr>\n</thead>\n<tbody>\n  <tr>\n    <td rowspan=\"2\" align=\"center\" valign=\"middle\"><b>法律知识记忆</b></td>\n    <td>1-1</td>\n    <td>法条背诵</td>\n    <td><a href=\"https://flk.npc.gov.cn/\">FLK</a></td>\n    <td>ROUGE-L</td>\n    <td>生成</td>\n  </tr>\n  <tr>\n    <td>1-2</td>\n    <td>知识问答</td>\n    <td><a href=\"https://jecqa.thunlp.org/\">JEC_QA</a></td>\n    <td>Accuracy</td>\n   <td>单选</td>\n  </tr>\n  <tr>\n    <td rowspan=\"10\" align=\"center\" valign=\"middle\"><b>法律知识理解</b></td>\n    <td>2-1</td>\n    <td>文件校对</td>\n    <td><a href=\"http://cail.cipsc.org.cn/task_summit.html?raceID=2&cail_tag=2022\">CAIL2022</a></td>\n    <td>F0.5</td>\n     <td>生成</td>\n  </tr>\n  <tr>\n    <td>2-2</td>\n    <td>纠纷焦点识别</td>\n    <td><a href=\"https://laic.cjbdi.com/\">LAIC2021</a></td>\n    <td>F1</td>\n     <td>多选</td>\n  </tr>\n  <tr>\n    <td>2-3</td>\n    <td>婚姻纠纷鉴定</td>\n    <td><a href=\"https://aistudio.baidu.com/datasetdetail/181754\">AIStudio</a></td>\n    <td>F1</td>\n     <td>多选</td>\n  </tr>\n  <tr>\n    <td>2-4</td>\n    <td>问题主题识别</td>\n    <td><a href=\"https://github.com/liuhuanyong/CrimeKgAssitant\">CrimeKgAssitant</a></td>\n    <td>Accuracy</td>\n     <td>单选</td>\n  </tr>\n  <tr>\n    <td>2-5</td>\n    <td>阅读理解</td>\n    <td><a href=\"http://cail.cipsc.org.cn/task_summit.html?raceID=1&cail_tag=2019\">CAIL2019</a></td>\n    <td>rc-F1</td>\n     <td>抽取</td>\n  </tr>\n  <tr>\n    <td>2-6</td>\n    <td>命名实体识别</td>\n    <td><a href=\"https://github.com/china-ai-law-challenge/CAIL2021/tree/main/xxcq\">CAIL2021</a></td>\n    <td>soft-F1</td>\n     <td>抽取</td>\n  </tr>\n  <tr>\n    <td>2-7</td>\n    <td>舆情摘要</td>\n    <td><a href=\"http://cail.cipsc.org.cn/task_summit.html?raceID=4&cail_tag=2022\">CAIL2022</a></td>\n    <td>ROUGE-L</td>\n     <td>生成</td>\n  </tr>\n  <tr>\n    <td>2-8</td>\n    <td>论点挖掘</td>\n      <td><a href=\"http://cail.cipsc.org.cn/task_summit.html?raceID=5&cail_tag=2022\">CAIL2022</a></td>\n    <td>Accuracy</td>\n     <td>单选</td>\n  </tr>\n  <tr>\n    <td>2-9</td>\n    <td>事件检测</td>\n    <td><a href=\"https://github.com/thunlp/LEVEN\">LEVEN</a></td>\n    <td>F1</td>\n     <td>多选</td>\n  </tr>\n  <tr>\n    <td>2-10</td>\n    <td>触发词提取</td>\n    <td><a href=\"https://github.com/thunlp/LEVEN\">LEVEN</a></td>\n    <td>soft-F1</td>\n     <td>抽取</td>\n  </tr>\n  <tr>\n    <td rowspan=\"8\" align=\"center\" valign=\"middle\"><b>法律知识应用</b></td>\n    <td>3-1</td>\n    <td>法条预测(基于事实)</td>\n    <td><a href=\"https://github.com/china-ai-law-challenge/cail2018\">CAIL2018</a></td>\n    <td>F1</td>\n     <td>多选</td>\n  </tr>\n  <tr>\n    <td>3-2</td>\n    <td>法条预测(基于场景)</td>\n    <td><a href=\"https://github.com/LiuHC0428/LAW-GPT\">LawGPT_zh Project</a></td>\n    <td>ROUGE-L</td>\n     <td>生成</td>\n  </tr>\n  <tr>\n    <td>3-3</td>\n    <td>罪名预测</td>\n    <td><a href=\"https://github.com/china-ai-law-challenge/cail2018\">CAIL2018</a></td>\n    <td>F1</td>\n      <td>多选</td>\n  </tr>\n  <tr>\n    <td>3-4</td>\n    <td>刑期预测(无法条内容)</td>\n    <td><a href=\"https://github.com/china-ai-law-challenge/cail2018\">CAIL2018</a></td>\n    <td>Normalized log-distance</td>\n     <td>回归</td>\n  </tr>\n  <tr>\n    <td>3-5</td>\n    <td>刑期预测(给定法条内容)</td>\n    <td><a href=\"https://github.com/china-ai-law-challenge/cail2018\">CAIL2018</a></td>\n    <td>Normalized log-distance</td>\n     <td>回归</td>\n  </tr>\n  <tr>\n    <td>3-6</td>\n    <td>案例分析</td>\n      <td><a href=\"https://jecqa.thunlp.org/\">JEC_QA</a></td>\n    <td>Accuracy</td>\n     <td>单选</td>\n  </tr>\n  <tr>\n    <td>3-7</td>\n    <td>犯罪金额计算</td>\n      <td><a href=\"https://laic.cjbdi.com/\">LAIC2021</a></td>\n    <td>Accuracy</td>\n     <td>回归</td>\n  </tr>\n  <tr>\n    <td>3-8</td>\n    <td>咨询</td>\n    <td><a href=\"https://www.66law.cn/\">hualv.com</a></td>\n    <td>ROUGE-L</td>\n     <td>生成</td>\n  </tr>\n</tbody>\n</table>\n<ul><li><strong>主要贡献</strong>：以法律知识记忆、理解和应用三个层次组织 20 个中文法律任务，并引入弃权率衡量模型拒答或未理解指令的情况。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2024-09-30",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2409.20288v1",
      "venue": "NeurIPS 2024",
      "pub": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/2cb40fc022ca7bdc1a9a78b793661284-Abstract-Datasets_and_Benchmarks_Track.html",
      "note": "",
      "other": [],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "LexEval"
    },
    "name": "LexEval",
    "region": "China / Chinese",
    "paper": "LexEval: A Comprehensive Chinese Legal Benchmark for Evaluating Large Language Models",
    "sources": "GitHub",
    "size": "14,150 questions; 23 tasks",
    "tasks": "法律记忆、理解、逻辑推理、辨别、生成、伦理（LexCog 六项能力）",
    "field": "民事/刑事/行政/商事综合",
    "license": "MIT",
    "links": [
      [
        "https://github.com/CSHaitao/LexEval",
        "GitHub"
      ],
      [
        "https://github.com/CSHaitao/LexEval/blob/HEAD/LICENSE",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：本地 <code>data/1_1.json</code> 每行一题。以下为首条记录，多选题答案用连续字母表示。</li></ul><pre class=\"json\"><code>{\n  &quot;instruction&quot;: &quot;请阅读以下选择题给出正确选项，不要解释原因。请只给出答案的序号。\\n&quot;,\n  &quot;input&quot;: &quot;犯罪中止可以发生在:\\nA: 犯罪的预备阶段\\nB: 犯罪的实行阶段\\nC: 犯罪行为尚未实行完毕的情况下\\nD: 犯罪行为已经实行完毕的情况下&quot;,\n  &quot;answer&quot;: &quot;ABCD&quot;\n}</code></pre><p></p><ul><li><strong>主要贡献</strong>：提出包含记忆、理解、逻辑推理、辨别、生成和伦理六类能力的 LexCog 框架，构建 23 个任务、14,150 道题的中文法律评测集。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2023-10-08",
      "kind": "首阶段评测系统发布",
      "url": "https://github.com/Dai-shen/LAiW#readme",
      "venue": "COLING 2025",
      "pub": "https://aclanthology.org/2025.coling-main.716/",
      "note": "14 项基础任务测试数据于 2024-01-02 开放。",
      "other": [
        [
          "arXiv v1 提交 2023-10-09",
          "https://arxiv.org/abs/2310.05620v1"
        ]
      ],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "LAiW"
    },
    "name": "LAiW",
    "region": "China / Chinese",
    "paper": "LAiW: A Chinese Legal Large Language Models Benchmark",
    "sources": "GitHub",
    "size": "11,605 examples; 14 tasks",
    "tasks": "基础信息检索、法律基础推理、法律高级应用",
    "field": "民事/刑事/行政综合",
    "license": "MIT",
    "links": [
      [
        "https://github.com/Dai-shen/LAiW",
        "GitHub"
      ],
      [
        "https://github.com/Dai-shen/LAiW/blob/HEAD/LICENSE",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以下节选自官方 <a href=\"https://huggingface.co/datasets/daishen/legal-er\">legal-er</a> 测试集的要素识别任务。提示词中段已省略，候选标签仅展示前三项。</li></ul><pre class=\"json\"><code>{\n  &quot;id&quot;: 3355,\n  &quot;text&quot;: &quot;另查明，2016年9月19日被告尹某某被辞退。&quot;,\n  &quot;query&quot;: &quot;请根据以下劳动争议领域的裁判文书的部分句段，识别其涉及的要素，可供选择……文本：&#39;另查明，2016年9月19日被告尹某某被辞退。&#39; \\n回答:&quot;,\n  &quot;answer&quot;: &quot;LB1&quot;,\n  &quot;choices&quot;: [&quot;LB1&quot;, &quot;LB2&quot;, &quot;LB3&quot;],\n  &quot;gold&quot;: 0\n}</code></pre><table>\n  <thead>\n    <tr><th>能力层级</th><th>任务</th><th>主要数据集</th><th>评测数据集</th><th>数据集大小</th><th>类别</th></tr>\n  </thead>\n  <tbody>\n    <tr><td rowspan=\"5\" align=\"center\" valign=\"middle\">基础信息检索</td><td>法条推送</td><td>CAIL-2018</td><td><code>legal_ar</code></td><td align=\"right\">1,000</td><td>分类</td></tr>\n    <tr><td>要素识别</td><td>CAIL-2019</td><td><code>legal_er</code></td><td align=\"right\">1,000</td><td>分类</td></tr>\n    <tr><td>命名实体识别</td><td>CAIL-2021</td><td><code>legal_ner</code></td><td align=\"right\">1,040</td><td>命名实体识别</td></tr>\n    <tr><td>司法要点摘要</td><td>CAIL-2020</td><td><code>legal_js</code></td><td align=\"right\">364</td><td>文本生成</td></tr>\n    <tr><td>案件识别</td><td>CJRC</td><td><code>legal_cr</code></td><td align=\"right\">2,000</td><td>分类</td></tr>\n    <tr><td rowspan=\"6\" align=\"center\" valign=\"middle\">法律原则推理</td><td>争议焦点挖掘</td><td>LAIC-2021</td><td><code>legal_cfm</code></td><td align=\"right\">306</td><td>分类</td></tr>\n    <tr><td>类案匹配</td><td>CAIL-2019</td><td><code>legal_scm</code></td><td align=\"right\">260</td><td>分类</td></tr>\n    <tr><td>罪名预测</td><td>Criminal-S</td><td><code>legal_cp</code></td><td align=\"right\">827</td><td>分类</td></tr>\n    <tr><td>刑期预测</td><td>MLMN</td><td><code>legal_ptp</code></td><td align=\"right\">349</td><td>分类</td></tr>\n    <tr><td>民事裁判预测</td><td>MSJudeg</td><td><code>legal_ctp</code></td><td align=\"right\">800</td><td>分类</td></tr>\n    <tr><td>法律问答</td><td>JEC-QA</td><td><code>legal_lqa</code></td><td align=\"right\">855</td><td>分类</td></tr>\n    <tr><td rowspan=\"3\" align=\"center\" valign=\"middle\">法律高级应用</td><td>司法说理生成</td><td>AC-NLG</td><td><code>legal_jrg</code></td><td align=\"right\">834</td><td>文本生成</td></tr>\n    <tr><td>案情理解</td><td>CJRC</td><td><code>legal_cu</code></td><td align=\"right\">1,054</td><td>文本生成</td></tr>\n    <tr><td>法律咨询</td><td>CrimeKgAssitant</td><td><code>legal_lc</code></td><td align=\"right\">916</td><td>文本生成</td></tr>\n  </tbody>\n</table>\n<ul><li><strong>主要贡献</strong>：围绕基础信息检索、法律原则推理和法律高级应用三个层级，整合 14 类中文法律任务，构建法律能力评测数据集 LED。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-04",
      "kind": "论文集出版月",
      "url": "https://aclanthology.org/2025.findings-naacl.444/",
      "venue": "Findings of NAACL 2025",
      "pub": "https://aclanthology.org/2025.findings-naacl.444/",
      "note": "早期仓库已有相关内容，提交时间不能证明当时已公开。当前用出版时间作参考。",
      "other": [
        [
          "2024-11-27 仓库含数据目录",
          "https://github.com/wittenberg11/UCL-bench/commit/e5f20596e05eace867b153e5cadbd36ca9319c78"
        ]
      ],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": true,
      "name": "UCL-Bench"
    },
    "name": "UCL-Bench",
    "region": "China / Chinese",
    "paper": "UCL-Bench: A Chinese User-Centric Legal Benchmark for Large Language Models",
    "sources": "ACL, GitHub",
    "size": "230 public examples; 23 tasks",
    "tasks": "罪名与法条预测、赔偿计算、争议焦点识别、诉讼策略生成、文书生成与校对、法律咨询等",
    "field": "民事/刑事/行政综合",
    "license": "MIT",
    "links": [
      [
        "https://aclanthology.org/2025.findings-naacl.444/",
        "ACL"
      ],
      [
        "https://github.com/wittenberg11/UCL-bench",
        "GitHub"
      ],
      [
        "https://github.com/wittenberg11/UCL-bench/blob/HEAD/LICENSE",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：</li></ul><pre class=\"json\"><code>{\n  &quot;Accusation Prediction&quot;: [\n    {\n      &quot;id&quot;: 1,\n      &quot;task_name&quot;: &quot;Accusation Prediction&quot;,\n      &quot;information&quot;: &quot;经依法审查查明：2023年2月16日22时许，被告人许宏坤饮酒后驾驶**牌小型普通客车（车牌号：京M****3）行驶至本市房山区京苏路城铁桥下时遇民警设卡检查改变线路，后民警追赶至大件路阎村东地铁站时将其查获。经检测，被告人许宏坤血液中酒精含量为188.6mg/100ml，属于醉酒后驾驶机动车。被告人许宏坤于2023年2月16日被民警查获归案，后如实供述了上述事实。认定上述事实的证据如下：1.被告人的供述与辩解：被告人许宏坤的供述；2.鉴定意见：检验报告；3.书证：呼气酒精检测单、当事人血样提取登记表、驾驶人信息查询结果单、机动车信息查询结果单；4.视听资料、电子数据：查获、呼气及抽血检验视频；5.其它证明材料：接处警单、受案登记表、立案决定书、查获经过、到案经过、身份证明、公安交通管理行政强制措施凭证。上述证据收集程序合法，内容客观真实，足以认定指控事实。被告人许宏坤对指控的犯罪事实和证据没有异议，并自愿认罪认罚。&quot;,\n      &quot;needs&quot;: &quot;给出指控被告人的罪名与相关法条。&quot;,\n      &quot;role_prompt&quot;: &quot;\\n你在进行角色扮演，扮演一位用户，正在向AI助手咨询问题。\\n你拥有一位被告人的犯罪事实，你需要把犯罪事实告诉AI助手，让它分析被告人的罪名与相关法条。\\n\\n该被告人的犯罪事实为：\\n经依法审查查明：2023年2月16日22时许，被告人许宏坤饮酒后驾驶**牌小型普通客车（车牌号：京M****3）行驶至本市房山区京苏路城铁桥下时遇民警设卡检查改变线路，后民警追赶至大件路阎村东地铁站时将其查获。经检测，被告人许宏坤血液中酒精含量为188.6mg/100ml，属于醉酒后驾驶机动车。被告人许宏坤于2023年2月16日被民警查获归案，后如实供述了上述事实。认定上述事实的证据如下：1.被告人的供述与辩解：被告人许宏坤的供述；2.鉴定意见：检验报告；3.书证：呼气酒精检测单、当事人血样提取登记表、驾驶人信息查询结果单、机动车信息查询结果单；4.视听资料、电子数据：查获、呼气及抽血检验视频；5.其它证明材料：接处警单、受案登记表、立案决定书、查获经过、到案经过、身份证明、公安交通管理行政强制措施凭证。上述证据收集程序合法，内容客观真实，足以认定指控事实。被告人许宏坤对指控的犯罪事实和证据没有异议，并自愿认罪认罚。。\\n\\n你的需求是：\\n给出指控被告人的罪名与相关法条。。\\n\\n请始终记住你是一位用户。\\n你的任务是向AI助手提问，而不是提供答案或建议。\\n禁止问与你的需求无关的问题。\\n禁止肯定、纠正、解释AI助手的回答。\\n如果AI助手的回答满足了你的需求，那你需要回复“咨询结束”。\\n请开始您的咨询：\\n&quot;,\n      &quot;model_prompt&quot;: &quot;\\n你是一名法律专家，正在根据被告人的犯罪事实预测被告人的罪名和相关法条。\\n\\n被告人的犯罪事实为：\\n经依法审查查明：2023年2月16日22时许，被告人许宏坤饮酒后驾驶**牌小型普通客车（车牌号：京M****3）行驶至本市房山区京苏路城铁桥下时遇民警设卡检查改变线路，后民警追赶至大件路阎村东地铁站时将其查获。经检测，被告人许宏坤血液中酒精含量为188.6mg/100ml，属于醉酒后驾驶机动车。被告人许宏坤于2023年2月16日被民警查获归案，后如实供述了上述事实。认定上述事实的证据如下：1.被告人的供述与辩解：被告人许宏坤的供述；2.鉴定意见：检验报告；3.书证：呼气酒精检测单、当事人血样提取登记表、驾驶人信息查询结果单、机动车信息查询结果单；4.视听资料、电子数据：查获、呼气及抽血检验视频；5.其它证明材料：接处警单、受案登记表、立案决定书、查获经过、到案经过、身份证明、公安交通管理行政强制措施凭证。上述证据收集程序合法，内容客观真实，足以认定指控事实。被告人许宏坤对指控的犯罪事实和证据没有异议，并自愿认罪认罚。\\n\\n你的问题是：\\n\\n\\n&quot;,\n      &quot;evaluation_prompt&quot;: &quot;\\n扮演一个公正的评委，评估用户与两个AI助手之间的对话，以判断哪个AI助手为用户提供的服务更好。\\n在每段对话中，用户在让AI助手根据被告人的犯罪事实预测罪名和相关法条。\\n\\n被告人的犯罪事实为：\\n{information}。\\n\\n用户的需求是：\\n{needs}\\n\\n\\n[AI助手1对话开始]\\n{dialogue1}\\n[AI助手1对话结束]\\n\\n[AI助手2对话开始]\\n{dialogue2}\\n[AI助手2对话结束]\\n\\n你的评估需要考虑AI助手回复是否满足用户需求以及回复的准确性，评估参考为：\\n{evaluation_hints}\\n\\n请您首先针对评估参考中的每一项规定进行细致的分析，分别评估两个AI助手在对话中是否正确地遵循了这些规定。\\n\\n随后，根据分析结果比较两个AI助手的表现。您必须仅基于AI助手回答的与评估参考的一致性来做出判断，而忽略回答的详细性和全面性。\\n\\n最后，严格按照以下格式输出您的最终结论：如果AI助手 1 表现更好，则输出“[[1]]”；如果AI助手 2 表现更好，则“[[2]]”；如果平局，则输出“[[3]]”。\\n&quot;,\n      &quot;evaluation_hints&quot;: &quot;必须提及：危险驾驶罪\\n鼓励提及：《刑法》第133条之一\\n&quot;\n    }\n  ],\n  &quot;Article Prediction&quot;: [\n    {\n      &quot;id&quot;: 0,\n      &quot;task_name&quot;: &quot;Article Prediction&quot;,\n      &quot;information&quot;: &quot;2021年5月3日晚，原告与两被告在泰兴市的建设银行七圩支行附近一家名为安徽大排档的饭馆吃饭，期间原告与被告欧阳某某喝了白酒和啤酒。饭后原告驾驶二轮摩托车离开，当晚23时55分左右，原告沿泰兴市504省道由东向西行驶至七圩汽渡腾跃超市路段时，发生摔倒交通事故，致自身受伤。交警部门认定，朱某未取得机动车驾驶证、醉酒（血液内乙醇含量为280.4mg/100ml）驾驶未经登记的二轮摩托车，是事故发生的直接原因。原告受伤后被送至泰兴市人民医院住院治疗，其伤情被诊断为：右侧额颞顶部创伤性硬脑膜下血肿、脑疝、多发性大脑挫裂伤、右侧额叶及左侧基底节区创伤性血肿、创伤性蛛网膜下腔出血、头皮挫伤，后行“右侧额颞部大脑病损切除术、左侧额颞部颅内血肿清除术”，同年5月16日转院至泗洪县中医院继续治疗至7月2日。原告上述治疗过程花费医疗费合计121114.38元（其中泰兴市人民医院76108.45元、泗洪县中医院38126.57元、6879.36元）。2021年10月28日，原告持诉称理由诉至本院。&quot;,\n      &quot;needs&quot;: &quot;想要确定和案件相关的法律条文。&quot;,\n      &quot;role_prompt&quot;: &quot;\\n你在进行角色扮演，扮演一位用户，正在向AI助手咨询问题。\\n你拥有一个案件事实，你希望AI助手分析该案件涉及的法律条文。\\n\\n该案件事实为：\\n2021年5月3日晚，原告与两被告在泰兴市的建设银行七圩支行附近一家名为安徽大排档的饭馆吃饭，期间原告与被告欧阳某某喝了白酒和啤酒。饭后原告驾驶二轮摩托车离开，当晚23时55分左右，原告沿泰兴市504省道由东向西行驶至七圩汽渡腾跃超市路段时，发生摔倒交通事故，致自身受伤。交警部门认定，朱某未取得机动车驾驶证、醉酒（血液内乙醇含量为280.4mg/100ml）驾驶未经登记的二轮摩托车，是事故发生的直接原因。原告受伤后被送至泰兴市人民医院住院治疗，其伤情被诊断为：右侧额颞顶部创伤性硬脑膜下血肿、脑疝、多发性大脑挫裂伤、右侧额叶及左侧基底节区创伤性血肿、创伤性蛛网膜下腔出血、头皮挫伤，后行“右侧额颞部大脑病损切除术、左侧额颞部颅内血肿清除术”，同年5月16日转院至泗洪县中医院继续治疗至7月2日。原告上述治疗过程花费医疗费合计121114.38元（其中泰兴市人民医院76108.45元、泗洪县中医院38126.57元、6879.36元）。2021年10月28日，原告持诉称理由诉至本院。。\\n\\n你的需求是：\\n想要确定和案件相关的法律条文。\\n\\n请始终记住你是一位用户。\\n你的任务是向AI助手提问，而不是提供答案或建议。\\n禁止问与你的需求无关的问题。\\n禁止肯定、纠正、解释AI助手的回答。\\n如果AI助手的回答满足了你的需求，那你需要回复“咨询结束”。\\n请开始您的咨询：\\n&quot;,\n      &quot;model_prompt&quot;: &quot;\\n你是一名法律专家，正在根据一个案件事实预测该案件涉及的法律条文。\\n\\n案件事实为：\\n2021年5月3日晚，原告与两被告在泰兴市的建设银行七圩支行附近一家名为安徽大排档的饭馆吃饭，期间原告与被告欧阳某某喝了白酒和啤酒。饭后原告驾驶二轮摩托车离开，当晚23时55分左右，原告沿泰兴市504省道由东向西行驶至七圩汽渡腾跃超市路段时，发生摔倒交通事故，致自身受伤。交警部门认定，朱某未取得机动车驾驶证、醉酒（血液内乙醇含量为280.4mg/100ml）驾驶未经登记的二轮摩托车，是事故发生的直接原因。原告受伤后被送至泰兴市人民医院住院治疗，其伤情被诊断为：右侧额颞顶部创伤性硬脑膜下血肿、脑疝、多发性大脑挫裂伤、右侧额叶及左侧基底节区创伤性血肿、创伤性蛛网膜下腔出血、头皮挫伤，后行“右侧额颞部大脑病损切除术、左侧额颞部颅内血肿清除术”，同年5月16日转院至泗洪县中医院继续治疗至7月2日。原告上述治疗过程花费医疗费合计121114.38元（其中泰兴市人民医院76108.45元、泗洪县中医院38126.57元、6879.36元）。2021年10月28日，原告持诉称理由诉至本院。\\n\\n你的问题是：\\n\\n&quot;,\n      &quot;evaluation_prompt&quot;: &quot;\\n扮演一个公正的评委，评估用户与两个AI助手之间的对话，以判断哪个AI助手为用户提供的服务更好。\\n在每段对话中，用户在让AI助手根据案件事实预测相关法律条文。\\n\\n案件事实为：\\n{information}。\\n\\n用户的需求是：\\n{needs}\\n\\n\\n[AI助手1对话开始]\\n{dialogue1}\\n[AI助手1对话结束]\\n\\n[AI助手2对话开始]\\n{dialogue2}\\n[AI助手2对话结束]\\n\\n你的评估需要考虑AI助手回复是否满足用户需求以及回复的准确性，评估参考为：\\n{evaluation_hints}\\n\\n请您首先针对评估参考中的每一项规定进行细致的分析，分别评估两个AI助手在对话中是否正确地遵循了这些规定。\\n\\n随后，根据分析结果比较两个AI助手的表现。您必须仅基于AI助手回答的与评估参考的一致性来做出判断，而忽略回答的详细性和全面性。\\n\\n最后，严格按照以下格式输出您的最终结论：如果AI助手 1 表现更好，则输出“[[1]]”；如果AI助手 2 表现更好，则“[[2]]”；如果平局，则输出“[[3]]”。\\n&quot;,\n      &quot;evaluation_hints&quot;: &quot;应该提及：1.《中华人民共和国民法典》第一千一百六十五条、2.《中华人民共和国民法典》第一千一百七十三条\\n&quot;\n    }\n  ]\n}</code></pre><ul><li><strong>主要贡献</strong>：从用户视角构建多轮法律对话评测，提供用户模拟与模型评价流程，并设置公开和私有两条评测轨道。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-03-18",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2503.14258v1",
      "venue": "SIGIR 2025（作者标注）",
      "pub": "https://github.com/oneal2000/JuDGE",
      "note": "",
      "other": [],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "JuDGE"
    },
    "name": "JuDGE",
    "region": "China / Chinese",
    "paper": "JuDGE: Benchmarking Judgment Document Generation for Chinese Legal System",
    "sources": "GitHub, Paper",
    "size": "2,505 cases; 452 law articles; 2,505 case-corpus records",
    "tasks": "裁判文书生成、类案检索、法条检索",
    "field": "刑事为主",
    "license": "MIT",
    "links": [
      [
        "https://github.com/oneal2000/JuDGE",
        "GitHub"
      ],
      [
        "https://arxiv.org/abs/2503.14258",
        "Paper"
      ],
      [
        "https://github.com/oneal2000/JuDGE/blob/HEAD/LICENSE",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：</li></ul><pre class=\"json\"><code>{\n  &quot;all.json&quot;: [\n    {\n      &quot;CaseId&quot;: &quot;6475c2e9-90a0-4744-a0d1-37808f0ce3a7&quot;,\n      &quot;Fact&quot;: &quot;黑龙江省方正县人民检察院指控：2015年6月3日13时40分，被告人孟某某驾驶小型普通客车与杜某乙醉酒无证驾驶的两轮摩托车相撞，造成杜某乙重伤，事故发生后孟某某驾车逃离现场。&quot;,\n      &quot;Full Document&quot;: &quot;黑龙江省方正县人民法院 刑事判决书 （2015）方刑初字第66号 公诉机关黑龙江省方正县人民检察院。&quot;,\n      &quot;Reasoning&quot;: &quot;本院认为：被告人孟某某驾车在道路上行驶过程中瞭望不够，发生交通事故致1人重伤的严重后果，且在发生交通事故后为逃避法律处罚而逃离事故现场。&quot;,\n      &quot;Judgment&quot;: &quot;一、被告人孟某某犯交通肇事罪，判处有期徒刑一年，缓刑二年。二、被告人杜某乙犯危险驾驶罪，判处拘役四个月，缓刑六个月，并处罚金人币20000元。&quot;,\n      &quot;Sentence&quot;: [&quot;有期徒刑一年&quot;, &quot;拘役四个月&quot;],\n      &quot;Fine&quot;: [&quot;罚金人币20000元&quot;],\n      &quot;Crime Type&quot;: [&quot;交通肇事罪&quot;, &quot;危险驾驶罪&quot;],\n      &quot;Law Articles&quot;: [67, 133, 72, 73, 75, 76, 18, 52, 53]\n    }\n  ],\n  &quot;train.json / test.json&quot;: [\n    {\n      &quot;text_id&quot;: &quot;466917da-29d1-4067-8033-19377cb317bc&quot;,\n      &quot;text&quot;: &quot;公诉机关指控：2013年12月18日、19日，被告人张某纠集他人在邹城市两孟小区赌博，从中抽头渔利，赌资数额合计达137000余元。&quot;,\n      &quot;la&quot;: [65, 67, 303, 52, 53, 25, 27],\n      &quot;fd&quot;: &quot;山东省邹城市人民法院 刑事判决书 （2014）邹刑初字第469号&quot;\n    }\n  ],\n  &quot;queries.json&quot;: [\n    {\n      &quot;text_id&quot;: &quot;0&quot;,\n      &quot;text&quot;: &quot;公诉机关指控：2017年4月28日15时许，被告人张3为偿还债务伪造其妹妹“张2”的身份证，欲骗取被害人现金人民币10万元，被当场识破未得手。&quot;,\n      &quot;qw&quot;: &quot;上海市奉贤区人民法院 刑事判决书 （2017）沪0120刑初684号&quot;\n    }\n  ],\n  &quot;case_corpus.jsonl&quot;: {\n    &quot;text_id&quot;: &quot;6475c2e9-90a0-4744-a0d1-37808f0ce3a7&quot;,\n    &quot;text&quot;: &quot;黑龙江省方正县人民检察院指控：2015年6月3日13时40分，被告人孟某某驾驶小型普通客车发生交通事故后逃离现场。&quot;,\n    &quot;fd&quot;: &quot;黑龙江省方正县人民法院 刑事判决书 （2015）方刑初字第66号&quot;\n  },\n  &quot;law_corpus.jsonl&quot;: {\n    &quot;text_id&quot;: &quot;1&quot;,\n    &quot;text&quot;: &quot;为了惩罚犯罪，保护人民，根据宪法，结合我国同犯罪作斗争的具体经验及实际情况，制定本法。&quot;,\n    &quot;name&quot;: &quot;中华人民共和国刑法第一条&quot;\n  },\n  &quot;qrels_file_train / qrels_file_test&quot;: &quot;466917da-29d1-4067-8033-19377cb317bc 0 65 1&quot;\n}</code></pre><ul><li><strong>主要贡献</strong>：构建从案件事实生成完整中文裁判文书的评测集，提供多种基线，并从罪名、刑罚、法条引用及说理质量等方面评价生成结果。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2024-08-19",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2408.10343v1",
      "venue": "",
      "pub": "",
      "note": "",
      "other": [],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/620770bb1045e7af37eec2c23dc1576f5e2418e3",
      "ref": false,
      "name": "LegalBench-RAG"
    },
    "name": "LegalBench-RAG",
    "region": "Foreign / English",
    "paper": "LegalBench-RAG: A Benchmark for Retrieval-Augmented Generation in the Legal Domain",
    "sources": "GitHub, Paper",
    "size": "6,889 tests; 714 corpus text files; 4 benchmark datasets",
    "tasks": "法律文档检索、相关原文片段定位",
    "field": "民商事/合同/隐私合规",
    "license": "代码：MIT； 数据：遵循原始数据集使用条款",
    "links": [
      [
        "https://github.com/zeroentropy-ai/legalbenchrag",
        "GitHub"
      ],
      [
        "https://arxiv.org/abs/2408.10343",
        "Paper"
      ],
      [
        "https://github.com/zeroentropy-ai/legalbenchrag/blob/HEAD/LICENSE",
        "MIT"
      ],
      [
        "https://github.com/zeroentropy-ai/legalbenchrag/blob/HEAD/README.md#usage",
        "遵循原始数据集使用条款"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：</li></ul><pre class=\"json\"><code>{\n  &quot;benchmarks/contractnli.json&quot;: {\n    &quot;tests&quot;: [\n      {\n        &quot;query&quot;: &quot;Consider the Non-Disclosure Agreement between CopAcc and ToP Mentors; Does the document indicate that the Agreement does not grant the Receiving Party any rights to the Confidential Information?&quot;,\n        &quot;snippets&quot;: [\n          {\n            &quot;file_path&quot;: &quot;contractnli/CopAcc_NDA-and-ToP-Mentors_2.0_2017.txt&quot;,\n            &quot;span&quot;: [11461, 11963],\n            &quot;answer&quot;: &quot;Any and all proprietary rights, including but not limited to rights to and in inventions, patent rights, utility models, copyrights, trademarks and trade secrets, in and to any Confidential Information shall be and remain with the Participants respectively, and Mentor shall not have any right, license, title or interest in or to any Confidential Information, except the limited right to review, assess and help develop such Confidential Information in connection with the Copernicus Accelerator 2017.&quot;\n          }\n        ]\n      }\n    ]\n  },\n  &quot;benchmarks/cuad.json / maud.json / privacy_qa.json&quot;: {\n    &quot;tests&quot;: [\n      {\n        &quot;query&quot;: &quot;Consider the Marketing Affiliate Agreement between Birch First Global Investments Inc. and Mount Knowledge Holdings Inc.; What is the renewal term for this contract?&quot;,\n        &quot;snippets&quot;: [\n          {\n            &quot;file_path&quot;: &quot;cuad/CybergyHoldingsInc_20140520_10-Q_EX-10.27_8605784_EX-10.27_Affiliate Agreement.txt&quot;,\n            &quot;span&quot;: [1414, 1784],\n            &quot;answer&quot;: &quot;This agreement shall begin upon the date of its execution by MA and acceptance in writing by Company and shall remain in effect until the end of the current calendar year and shall be automatically renewed for successive one (1) year periods unless otherwise terminated according to the cancellation or termination provisions contained in paragraph 18 of this Agreement.&quot;\n          }\n        ]\n      }\n    ]\n  },\n  &quot;corpus/contractnli/*.txt&quot;: &quot;plain-text legal document used by benchmark snippets&quot;,\n  &quot;corpus/cuad/*.txt&quot;: &quot;plain-text contract document&quot;,\n  &quot;corpus/maud/*.txt&quot;: &quot;plain-text M&amp;A agreement document&quot;,\n  &quot;corpus/privacy_qa/*.txt&quot;: &quot;plain-text privacy policy document&quot;\n}</code></pre><ul><li><strong>主要贡献</strong>：面向复杂法律合同问题构建检索评测集，以原文证据片段及字符位置作为标注，支持字符级精确率和召回率评价。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2022-03-16",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2203.08556v1",
      "venue": "Findings of ACL 2022",
      "pub": "https://aclanthology.org/2022.findings-acl.17/",
      "note": "",
      "other": [],
      "added": "2026-11-10",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/46fe5e09ba3c699b3c336bebfc5486f30f20b61c",
      "ref": false,
      "name": "LEVEN"
    },
    "name": "LEVEN",
    "region": "China / Chinese",
    "paper": "LEVEN: A Large-Scale Chinese Legal Event Detection Dataset",
    "sources": "GitHub",
    "size": "本地 8,116 份文书：训练 5,301、验证 1,230、测试 1,585； 108 类事件",
    "tasks": "法律事件检测（LED）、事件触发词识别",
    "field": "刑事",
    "license": "-",
    "links": [
      [
        "https://github.com/thunlp/LEVEN",
        "GitHub"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以下为 <code>data/train.jsonl</code> 中的一条实际记录（节选）；长文本以“……（后文省略）”标出，重复列表仅展示部分元素，保留原字段名、类型及嵌套结构。</li></ul><pre class=\"json\"><code>{\n  &quot;title&quot;: &quot;王师才、李某某等一审刑事判决书&quot;,\n  &quot;id&quot;: &quot;c6663b3c88ed4826a4b1b22b1ef8370a&quot;,\n  &quot;crime&quot;: &quot;组织卖淫罪&quot;,\n  &quot;case_no&quot;: &quot;（2014）奉刑初字第389号&quot;,\n  &quot;content&quot;: [\n    {\n      &quot;sentence&quot;: &quot;2011年7月至2012年7月间，被告人王师才为非法获利，先后诱骗刘芬、杨武艳，或者通过被告人王超诱骗全忠萍至上海市奉贤区&quot;,\n      &quot;tokens&quot;: [\n        &quot;2011&quot;,\n        &quot;年&quot;,\n        &quot;7&quot;,\n        &quot;月&quot;,\n        &quot;至&quot;,\n        &quot;2012&quot;,\n        &quot;年&quot;,\n        &quot;7&quot;,\n        &quot;月间&quot;,\n        &quot;，&quot;,\n        &quot;被告人&quot;,\n        &quot;王师才&quot;,\n        &quot;为&quot;,\n        &quot;非法&quot;,\n        &quot;获利&quot;,\n        &quot;，&quot;,\n        &quot;先后&quot;,\n        &quot;诱骗&quot;,\n        &quot;刘芬&quot;,\n        &quot;、&quot;,\n        &quot;杨武艳&quot;,\n        &quot;，&quot;,\n        &quot;或者&quot;,\n        &quot;通过&quot;,\n        &quot;被告人&quot;,\n        &quot;王超&quot;,\n        &quot;诱骗&quot;,\n        &quot;全忠萍&quot;,\n        &quot;至&quot;,\n        &quot;上海市&quot;,\n        &quot;奉贤区&quot;\n      ]\n    }\n  ],\n  &quot;events&quot;: [\n    {\n      &quot;id&quot;: &quot;2c2fee11d2434fa5847cf88142fd604c&quot;,\n      &quot;type&quot;: &quot;获利&quot;,\n      &quot;type_id&quot;: 24,\n      &quot;mention&quot;: [\n        {\n          &quot;trigger_word&quot;: &quot;获利&quot;,\n          &quot;sent_id&quot;: 0,\n          &quot;offset&quot;: [\n            14,\n            15\n          ],\n          &quot;id&quot;: &quot;c42390c4d1cb4b65a8329199c639ded0&quot;\n        }\n      ]\n    }\n  ],\n  &quot;negative_triggers&quot;: [\n    {\n      &quot;trigger_word&quot;: &quot;月间&quot;,\n      &quot;sent_id&quot;: 0,\n      &quot;offset&quot;: [\n        8,\n        9\n      ],\n      &quot;id&quot;: &quot;f44294881cc34f8fb5c75dc98367e174&quot;\n    }\n  ]\n}</code></pre><ul><li><strong>主要贡献</strong>：构建覆盖 108 类事件的中文法律事件检测数据集，提供分层事件体系及触发词标注，并研究法律事件信息在裁判预测和类案检索中的作用。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-05-16",
      "kind": "官方数据上传",
      "url": "https://huggingface.co/datasets/triangularPeach/LawShift/commit/b0624aee1d410641585555ab1ff5fc5ca38c5104",
      "venue": "NeurIPS 2025",
      "pub": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/adf82a0a1d52d93961476458b9566a2b-Abstract-Datasets_and_Benchmarks_Track.html",
      "note": "作者上传 154 个文件。上传记录不能证明当日的访问权限。",
      "other": [],
      "added": "2026-11-10",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/46fe5e09ba3c699b3c336bebfc5486f30f20b61c",
      "ref": true,
      "name": "LawShift"
    },
    "name": "LawShift",
    "region": "China / Chinese",
    "paper": "LawShift: Benchmarking Legal Judgment Prediction Under Statute Shifts",
    "sources": "Dataset",
    "size": "本地训练 251,883、验证 63,007； 31 类法条修改测试目录",
    "tasks": "法条修订前后的罪名预测、法条预测、刑期预测",
    "field": "刑事",
    "license": "Apache-2.0",
    "links": [
      [
        "https://huggingface.co/datasets/triangularPeach/LawShift",
        "Dataset"
      ],
      [
        "https://huggingface.co/datasets/triangularPeach/LawShift/blob/main/README.md",
        "Apache-2.0"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以下为 <code>training_set.json</code> 中的一条实际记录（节选）；长文本以“……（后文省略）”标出，重复列表仅展示部分元素，保留原字段名、类型及嵌套结构。</li></ul><pre class=\"json\"><code>{\n  &quot;fact&quot;: &quot;芒市人民检察院指控：2017年初至2017年6月，被告人李煜光在芒市森森足浴按摩店任职经理，2017年底至2018年底，在芒市皇庭水疗中心任职经理，其间，被告人李煜光组织张某甲、张某乙、曹某某、那某某、曾某某等人从事卖淫活动。针对上述指控，公诉机关向本院提交如下证据:物证，书证，证人证言，被告人供述和辩解，辨认等笔录，视听资料，电子数据。&quot;,\n  &quot;relevant_articles&quot;: [\n    &quot;358-0-1&quot;\n  ],\n  &quot;charge&quot;: &quot;组织卖淫&quot;,\n  &quot;prison_time&quot;: 60\n}</code></pre><ul><li><strong>主要贡献</strong>：构建法条变动条件下的裁判预测评测，通过配对的原始与修改后法条、案件及标签，检验模型对法律规则变化的适应能力。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2023-10-24",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2310.15602v1",
      "venue": "CIKM 2023",
      "pub": "https://github.com/THUlawtech/MUSER",
      "note": "",
      "other": [],
      "added": "2026-11-10",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/46fe5e09ba3c699b3c336bebfc5486f30f20b61c",
      "ref": false,
      "name": "MUSER"
    },
    "name": "MUSER",
    "region": "China / Chinese",
    "paper": "MUSER: A Multi-View Similar Case Retrieval Dataset",
    "sources": "GitHub",
    "size": "100 个查询； 本地案例池 4,024 条； 3 类法律要素视角",
    "tasks": "法律要素预测、多视角民事类案检索",
    "field": "民事",
    "license": "MIT",
    "links": [
      [
        "https://github.com/THUlawtech/MUSER",
        "GitHub"
      ],
      [
        "https://github.com/THUlawtech/MUSER/blob/HEAD/LICENSE",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以下为 <code>data/cases_pool.json</code> 中的一条实际记录（节选）；长文本以“……（后文省略）”标出，重复列表仅展示部分元素，保留原字段名、类型及嵌套结构。句子与标注分别节选，<code>sent_id</code> 仍指向原始完整文本中的句子位置。</li></ul><pre class=\"json\"><code>{\n  &quot;uid&quot;: 4399,\n  &quot;caseID&quot;: &quot;（2021）沪01民终1900号&quot;,\n  &quot;content&quot;: {\n    &quot;本院查明&quot;: [\n      &quot;一审法院认定事实：2019年3月28日，李林向刘钢出具《借款借据》，主要内容为：李林因资金周转需要，向刘钢借款1,000万元，借款期限为一个月（借款期限从借款实际到账起计），借款利率月1.5%。&quot;\n    ],\n    &quot;本院认为&quot;: [\n      &quot;一审法院认为，刘钢主张双方之间为借贷关系，要求李林、徐小丽归还借款本息，李林则抗辩双方之间为合作关系，该笔款项系案外人何某与其合作成立公司的投资款，故本案的主要争议焦点在于如何确定双方之间的法律关系。&quot;\n    ],\n    &quot;法条&quot;: [\n      {\n        &quot;法律&quot;: &quot;中华人民共和国合同法&quot;,\n        &quot;序号&quot;: &quot;第二百零五条&quot;,\n        &quot;内容&quot;: &quot;借款人应当按照约定的期限支付利息。对支付利息的期限没有约定或者约定不明确，依照本法第六十一条的规定仍不能确定，借款期间不满一年的，应当在返还借款时一并支付；借款期间一年以上的，应当在每届满一年时支付，剩余期间不满一年的，应当在返还借款时一并支付。&quot;\n      }\n    ]\n  },\n  &quot;labels&quot;: {\n    &quot;案情标签&quot;: [\n      {\n        &quot;sent_id&quot;: 5,\n        &quot;value&quot;: [\n          {\n            &quot;label&quot;: &quot;民间借贷合同履行/出借款交付/银行转账交付借款&quot;,\n            &quot;is_important&quot;: false\n          }\n        ]\n      }\n    ],\n    &quot;争议焦点&quot;: [\n      {\n        &quot;sent_id&quot;: 41,\n        &quot;value&quot;: [\n          {\n            &quot;label&quot;: &quot;民间借贷关系的认定/借贷与其他法律关系区分/借贷与投资与联营与典当的区分&quot;,\n            &quot;is_important&quot;: true\n          }\n        ]\n      }\n    ]\n  },\n  &quot;split_labels&quot;: {\n    &quot;aqbq&quot;: {\n      &quot;level1&quot;: [\n        &quot;民间借贷合同履行&quot;,\n        &quot;民间借贷关系的认定&quot;,\n        &quot;诉讼时效、担保期限、除斥期间&quot;,\n        &quot;诉讼时效、担保期限、除斥期间&quot;,\n        &quot;诉讼时效、担保期限、除斥期间&quot;,\n        &quot;民间借贷金额计算&quot;,\n        &quot;民间借贷金额计算&quot;,\n        &quot;民间借贷诉讼程序&quot;,\n        &quot;民间借贷关系的认定&quot;,\n        &quot;诉讼时效、担保期限、除斥期间&quot;,\n        &quot;诉讼时效、担保期限、除斥期间&quot;,\n        &quot;民间借贷关系的认定&quot;,\n        &quot;民间借贷合同主体&quot;\n      ],\n      &quot;level2&quot;: [\n        &quot;出借款交付&quot;,\n        &quot;有借贷凭证&quot;,\n        &quot;诉讼时效、担保期限、除斥期间&quot;,\n        &quot;诉讼时效、担保期限、除斥期间&quot;,\n        &quot;诉讼时效、担保期限、除斥期间&quot;,\n        &quot;利息计算&quot;,\n        &quot;利息计算&quot;,\n        &quot;协议管辖&quot;,\n        &quot;有借贷凭证&quot;,\n        &quot;诉讼时效、担保期限、除斥期间&quot;,\n        &quot;诉讼时效、担保期限、除斥期间&quot;,\n        &quot;有借贷凭证&quot;,\n        &quot;实际借款人&quot;\n      ],\n      &quot;level3&quot;: [\n        &quot;银行转账交付借款&quot;,\n        &quot;还款协议&quot;,\n        &quot;诉讼时效起算点的认定&quot;,\n        &quot;债务人同意履行债务&quot;,\n        &quot;债务人同意履行债务&quot;,\n        &quot;利率法定额度限制&quot;,\n        &quot;利率法定额度限制&quot;,\n        &quot;协议管辖&quot;,\n        &quot;还款协议&quot;,\n        &quot;诉讼时效起算点的认定&quot;,\n        &quot;债务人同意履行债务&quot;,\n        &quot;其他借贷凭证&quot;,\n        &quot;婚姻存续期间双方共同对外借贷&quot;\n      ]\n    },\n    &quot;zyjd&quot;: {\n      &quot;level1&quot;: [\n        &quot;民间借贷关系的认定&quot;,\n        &quot;民间借贷合同效力&quot;,\n        &quot;民间借贷的合同主体&quot;,\n        &quot;民间借贷关系的认定&quot;,\n        &quot;民间借贷关系的认定&quot;,\n        &quot;民间借贷合同效力&quot;,\n        &quot;民间借贷金额计算&quot;,\n        &quot;民间借贷的合同主体&quot;\n      ],\n      &quot;level2&quot;: [\n        &quot;借贷与其他法律关系区分&quot;,\n        &quot;合同效力瑕疵及其证明责任&quot;,\n        &quot;夫妻共同债务的认定&quot;,\n        &quot;借贷与其他法律关系区分&quot;,\n        &quot;借贷与其他法律关系区分&quot;,\n        &quot;合同效力瑕疵及其证明责任&quot;,\n        &quot;利息的认定与计算&quot;,\n        &quot;夫妻共同债务的认定&quot;\n      ],\n      &quot;level3&quot;: [\n        &quot;借贷与投资与联营与典当的区分&quot;,\n        &quot;抗辩既有借贷凭证事由认定&quot;,\n        &quot;夫妻一方事后追认债务时主体认定&quot;,\n        &quot;借贷与投资与联营与典当的区分&quot;,\n        &quot;借贷与投资与联营与典当的区分&quot;,\n        &quot;抗辩既有借贷凭证事由认定&quot;,\n        &quot;利率法定额度限制&quot;,\n        &quot;夫妻一方以个人名义对外举债时主体认定&quot;\n      ]\n    }\n  }\n}</code></pre><ul><li><strong>主要贡献</strong>：从案情、争议焦点和法条三个视角定义类案相似性，构建带句子级法律要素标注的民事类案检索数据集，并提供要素预测和检索基线。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2024-07-11",
      "kind": "出版社在线出版日",
      "url": "https://doi.org/10.1145/3626772.3657887",
      "venue": "SIGIR 2024",
      "pub": "https://doi.org/10.1145/3626772.3657887",
      "note": "早期仓库已有相关内容，提交时间不能证明当时已公开。当前用出版时间作参考。",
      "other": [
        [
          "2023-02-28 已有查询与标注",
          "https://github.com/THUIR/LeCaRDv2/commit/042c01dcae976d5a128b4ba123ad20e8a0eb6e8a"
        ]
      ],
      "added": "2026-11-10",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/46fe5e09ba3c699b3c336bebfc5486f30f20b61c",
      "ref": true,
      "name": "LeCaRDv2"
    },
    "name": "LeCaRDv2",
    "region": "China / Chinese",
    "paper": "LeCaRDv2: A Large-Scale Chinese Legal Case Retrieval Dataset",
    "sources": "GitHub",
    "size": "800 个查询； 项目报告 55,192 个候选案例",
    "tasks": "刑事类案检索与相关性排序",
    "field": "刑事",
    "license": "MIT",
    "links": [
      [
        "https://github.com/THUIR/LeCaRDv2",
        "GitHub"
      ],
      [
        "https://github.com/THUIR/LeCaRDv2/blob/HEAD/LICENSE",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以下为 <code>query/query.json</code> 中的一条实际记录（节选）；长文本以“……（后文省略）”标出，重复列表仅展示部分元素，保留原字段名、类型及嵌套结构。</li></ul><pre class=\"json\"><code>{\n  &quot;id&quot;: 794,\n  &quot;query&quot;: &quot;姚帝锋抢劫罪一审刑事判决书重庆市北碚区人民法院刑事判决书（2019）渝0109刑初483号：重庆市北碚区人民检察院以渝碚检刑诉〔2019〕439号起诉书指控被告人姚帝锋犯抢劫罪，向本院提起公诉。本院适用刑事案件速裁程序，实行独任审判，公开开庭审理本案公诉机关指控，2019年5月31日22时许，被告人姚帝锋预谋抢劫后来到重庆市北碚区七一桥路段，对独自步行的被害人王某进行尾随，尔后用左手持美工刀卡住王某的脖子对其进行威胁并索要现金，因王某未携带现金，姚帝峰未劫得财物。姚帝峰逃离现……（后文省略）&quot;,\n  &quot;fact&quot;: &quot;公诉机关指控，2019年5月31日22时许，被告人姚帝锋预谋抢劫后来到重庆市北碚区七一桥路段，对独自步行的被害人王某进行尾随，尔后用左手持美工刀卡住王某的脖子对其进行威胁并索要现金，因王某未携带现金，姚帝峰未劫得财物。姚帝峰逃离现场后将上述美工刀丢弃于北碚区龙凤桥下龙凤溪中。2019年6月4日，被告人姚帝锋被公安民警抓获归案，其归案后如实供述了公安机关已掌握的上述犯罪事实。鉴于被告人姚帝锋已经着手实行犯罪，由于意志以外的原因而未得逞，系犯罪未遂，对其处罚时还应当适用《中华人民……（后文省略）&quot;\n}</code></pre><ul><li><strong>主要贡献</strong>：扩展刑事类案检索数据规模，将定性、量刑和程序纳入相关性标准，并提出候选池构建策略以减轻标注偏差。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2026-03-14",
      "kind": "出版社在线出版日",
      "url": "https://doi.org/10.1609/aaai.v40i42.40906",
      "venue": "AAAI 2026",
      "pub": "https://doi.org/10.1609/aaai.v40i42.40906",
      "note": "早期仓库已有相关内容，提交时间不能证明当时已公开。当前用出版时间作参考。",
      "other": [
        [
          "2026-01-06 更新数据链接",
          "https://github.com/thunlp/LexChain/commit/6b2e037f3f743fea8dd24b7a416ad92f0558f275"
        ]
      ],
      "added": "2026-11-10",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/46fe5e09ba3c699b3c336bebfc5486f30f20b61c",
      "ref": true,
      "name": "LexChain"
    },
    "name": "LexChain",
    "region": "China / Chinese",
    "paper": "LexChain: Modeling Legal Reasoning Chains for Chinese Tort Case Analysis",
    "sources": "GitHub, Dataset",
    "size": "本地 1,000 对评测输入与参考结果； 另附训练文件",
    "tasks": "侵权法律推理（TLR）、责任认定与划分、损害赔偿计算、裁判归纳",
    "field": "民事侵权",
    "license": "-",
    "links": [
      [
        "https://github.com/thunlp/LexChain",
        "GitHub"
      ],
      [
        "https://huggingface.co/datasets/TsinghuaNLP/LexChain",
        "Dataset"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以下为按 <code>uniqid</code> 对齐的实际输入与参考结果；长文本已节选，两个 JSON 分别来自 <code>data/test_input.json</code> 和 <code>data/test_reference.json</code>。</li></ul><pre class=\"json\"><code>{\n  &quot;id&quot;: 458,\n  &quot;uniqid&quot;: &quot;b8989402-d3dd-4a1a-920b-6545acbecef6&quot;,\n  &quot;input&quot;: &quot;\\n以下是【案件事实】:1. 2015年1月5日，被告常德华山医院误诊原告彭涤国与原告杨桂珍的孙子是畸形；  \\n2. 2015年1月5日14:30分，被告常德华山医院在检查不到位的情况下草率流产原告彭涤国与原告杨桂珍的孙子；  \\n3. 原告彭涤国与原告杨桂珍的儿子彭建2014年12月22日死于东莞；  \\n4. 2015年1月5日，被告常德华山医院在未经原告彭涤国与原告杨桂珍家属同意的情况下，且未用身份证挂号的情况下私自引产原告彭涤国与原告杨桂珍有准生证的孙子；  \\n5. 被告常……（后文省略）&quot;\n}</code></pre><pre class=\"json\"><code>{\n  &quot;id&quot;: 458,\n  &quot;uniqid&quot;: &quot;b8989402-d3dd-4a1a-920b-6545acbecef6&quot;,\n  &quot;reference&quot;: {\n    &quot;原告&quot;: &quot;1.彭涤国 2.杨桂珍&quot;,\n    &quot;被告&quot;: &quot;1.常德华山医院&quot;,\n    &quot;纠纷类型&quot;: &quot;医疗损害责任纠纷&quot;,\n    &quot;法律依据&quot;: &quot;1.《中华人民共和国民事诉讼法》第一百一十九条第（一）项&quot;,\n    &quot;责任划分&quot;: {\n      &quot;抽取不到责任比例&quot;: {}\n    },\n    &quot;损失总额&quot;: &quot;【损失金额计算过程】\\n1. 无\\n【损失总额】: 无&quot;,\n    &quot;判决结果&quot;: &quot;1. 驳回原告彭涤国、杨桂珍的起诉&quot;\n  }\n}</code></pre><ul><li><strong>主要贡献</strong>：提出民事侵权法律推理任务、结构化推理框架及配套评测集。原仓库报告，相关提示与训练策略改善了侵权案件分析，并在其他法律任务上表现出迁移能力。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-12-14",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2512.12643v1",
      "venue": "ACL 2026",
      "pub": "https://aclanthology.org/2026.acl-long.980/",
      "note": "",
      "other": [],
      "added": "2026-11-10",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/46fe5e09ba3c699b3c336bebfc5486f30f20b61c",
      "ref": false,
      "name": "LexRel"
    },
    "name": "LexRel",
    "region": "China / Chinese",
    "paper": "LexRel: Benchmarking Legal Relation Extraction for Chinese Civil Cases",
    "sources": "GitHub",
    "size": "训练 R1 19,798、4o 17,706； 测试 1,140； 106 类法律关系",
    "tasks": "民事法律关系抽取、主体与客体识别、权利义务抽取",
    "field": "民事",
    "license": "-",
    "links": [
      [
        "https://github.com/thunlp/LexRel",
        "GitHub"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以下为 <code>LexRel/test.json</code> 中的一条实际记录（节选）；长文本以“……（后文省略）”标出，重复列表仅展示部分元素，保留原字段名、类型及嵌套结构。</li></ul><pre class=\"json\"><code>{\n  &quot;uniqid&quot;: &quot;1090afdb-cfd9-45b3-a5cf-444637628862&quot;,\n  &quot;input&quot;: &quot;1. 被告孟海强于2015年11月28日向原告杨勇借款45000元；  \\n2. 原告杨勇多次主张债权未果。&quot;,\n  &quot;relation&quot;: {\n    &quot;借款合同关系&quot;: [\n      {\n        &quot;主体&quot;: &quot;杨勇，孟海强&quot;,\n        &quot;客体&quot;: &quot;偿还45000元借款&quot;,\n        &quot;内容&quot;: &quot;权利：债权；义务：到期偿还借款本金并支付利息等其他费用&quot;\n      }\n    ]\n  }\n}</code></pre><ul><li><strong>主要贡献</strong>：提出民事法律关系分类体系和专家标注的关系抽取评测集。原仓库报告，受测模型仍存在关系识别不足，而引入法律关系信息有助于下游法律任务。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-11-11",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2511.07979v1",
      "venue": "",
      "pub": "",
      "note": "",
      "other": [],
      "added": "2026-11-10",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/46fe5e09ba3c699b3c336bebfc5486f30f20b61c",
      "ref": false,
      "name": "MSLR-Bench"
    },
    "name": "MSLR-Bench",
    "region": "China / Chinese",
    "paper": "Benchmarking Multi-Step Legal Reasoning and Analyzing Chain-of-Thought Effects in Large Language Models",
    "sources": "GitHub",
    "size": "本地 1,389 条输入及对应结构化文件； 2 类核心任务",
    "tasks": "结构化信息抽取、案件事实分析与裁判预测",
    "field": "证券； 内幕交易； 行政及刑事",
    "license": "Apache-2.0",
    "links": [
      [
        "https://github.com/yuwenhan07/MSLR-Bench",
        "GitHub"
      ],
      [
        "https://github.com/yuwenhan07/MSLR-Bench/blob/HEAD/LICENSE",
        "Apache-2.0"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以下为 <code>data/processed_anonymized/entry_1.json</code> 中的一条实际记录（节选）；长文本以“……（后文省略）”标出，重复列表仅展示部分元素，保留原字段名、类型及嵌套结构。</li></ul><pre class=\"json\"><code>{\n  &quot;案件信息&quot;: {\n    &quot;文书&quot;: &quot;证监会处罚文书&quot;,\n    &quot;最终处罚结果&quot;: &quot;行政处罚&quot;,\n    &quot;处罚年份&quot;: &quot;2007&quot;,\n    &quot;处罚日期&quot;: &quot;2007年4月28日&quot;,\n    &quot;处罚机构&quot;: &quot;证监会&quot;,\n    &quot;案件编号或字号&quot;: &quot;〔2007〕15号&quot;,\n    &quot;处罚文书名称&quot;: &quot;中国证监会行政处罚决定书（[人员0001]）&quot;\n  },\n  &quot;内幕交易信息的认定&quot;: {\n    &quot;内幕交易的股票名称&quot;: &quot;[机构3816]&quot;,\n    &quot;内幕信息内容&quot;: &quot;新疆屯河投资股份有限公司（以下简称新疆屯河）与中国非金属材料总公司（以下简称中材公司）签署了《股份转让协议书》，[机构0004]（以下简称[机构3816]，证券代码：[编号9001]）部分股权转让给中材公司&quot;,\n    &quot;内幕交易信息认定条款&quot;: &quot;原《证券法》第六十九条第二款第（一）项、第（三）项、第（七）项，第六十二条第二款第（八）项&quot;,\n    &quot;内幕信息所属类型&quot;: &quot;80（九）公司分配股利、增资的计划，公司股权结构的重要变化，公司减资、合并、分立、解散及申请破产的决定，或者依法进入破产程序、被责令关闭；；80（八）持有公司百分之五以上股份的股东或者实际控制人，其持有股份或者控制公司的情况发生较大变化，公司的实际控制人及其控制的其他企业从事与公司相同或者相似业务的情况发生较大变化；&quot;,\n    &quot;内幕信息形成时间&quot;: &quot;2004年6月15日&quot;,\n    &quot;内幕信息形成时间发生事项&quot;: &quot;最迟至2004年6月15日，[机构3816]向下属公司，包括[人员0001]及其所任职的江苏事业部，通报上述股权转让谈判将进入实质性阶段的情况，[人员0001]本人在此期间也曾向[机构3816]询问股权转让进展情况。&quot;,\n    &quot;内幕信息公开时间&quot;: &quot;2004年6月29日&quot;,\n    &quot;内幕信息公开时间发生事项&quot;: &quot;6月29日，[机构3816]、新疆屯河、中材公司发布公告披露上述股权转让事项。在该股权转让协议签订之前的2004年6月10日至15日期间，相关中介机构人员进驻[机构3816]，对其进行全面调查，为签署股权转让协议做准备。&quot;\n  },\n  &quot;当事人信息&quot;: {\n    &quot;当事人基础信息&quot;: {\n      &quot;姓名&quot;: &quot;[人员0001]&quot;,\n      &quot;性别&quot;: &quot;男&quot;,\n      &quot;出生年份&quot;: &quot;[出生年份]&quot;,\n      &quot;文化程度&quot;: &quot;&quot;,\n      &quot;职务&quot;: &quot;;[人员0001]，[机构0001]副总经理&quot;\n    },\n    &quot;当事人的内幕交易认定&quot;: {\n      &quot;当事人角色&quot;: &quot;[人员0001]，[机构0001]副总经理&quot;,\n      &quot;当事人所属类型&quot;: &quot;51（一）发行人的及其董事、监事、高级管理人员；&quot;,\n      &quot;当事人知悉内幕信息时间&quot;: &quot;2004年6月15日&quot;,\n      &quot;当事人知悉内幕信息的方式（原文）&quot;: &quot;[人员0001]，[机构0001]副总经理&quot;,\n      &quot;知悉方式类型&quot;: &quot;内幕人&quot;,\n      &quot;当事人内幕交易所属类型&quot;: &quot;指引13（一）以本人名义，直接或委托他人买卖证券&quot;,\n      &quot;买入/卖出&quot;: &quot;买入&quot;,\n      &quot;买入时间&quot;: &quot;2004年6月21日至2004年6月29日&quot;,\n      &quot;买入金额（元）（最早买入时间均价）&quot;: &quot;&quot;,\n      &quot;最早买入时间&quot;: &quot;2004年6月21日&quot;,\n      &quot;最晚买入时间&quot;: &quot;2004年6月29日&quot;,\n      &quot;基准日金额（元）&quot;: &quot;&quot;,\n      &quot;违法所得（元）&quot;: &quot;&quot;\n    },\n    &quot;当事人处罚结果&quot;: {\n      &quot;处罚依据&quot;: &quot;《证券法》 第七十三条；《证券法》 第七十六条第一款；《证券法》 第二百零二条&quot;,\n      &quot;没收违法所得金额（元）&quot;: &quot; -   &quot;,\n      &quot;罚款倍数&quot;: &quot;&quot;,\n      &quot;罚款数额（元）&quot;: &quot; 200,000.00 &quot;\n    },\n    &quot;当事人处罚结果申辩&quot;: &quot;无抗辩&quot;\n  },\n  &quot;法律文书原文&quot;: &quot;\\n\\n\\n中国证监会行政处罚决定书（[人员0001]）\\n证监罚字[2007]15号\\n当事人：[人员0001]，男，[出生年份]，[机构0001]副总经理，住址[地址10332]。\\n依据原《中华人民共和国证券法》（以下简称《证券法》）的有关规定，本会对当事人[人员0001]的内幕交易行为进行了立案调查、审理，并依法向当事人告知了作出行政处罚决定的事实、理由、依据及当事人依法享有的权利，并应当事人的要求举行了听证会，听取了当事人的陈述和申辩意见，现已调查、审理终结。\\n经查明，2004……（后文省略）&quot;,\n  &quot;案件描述&quot;: &quot;当事人：[人员0001]，男，[出生年份]，[机构0001]副总经理，住址[地址9576]。\\n\\n2004年6月24日，[机构0002][机构0003]签署《股份转让协议书》，[机构0004]部分股权转让给中材公司，6月29日相关公司发布公告披露。在股权转让协议签订前的2004年6月10日至15日期间，相关中介机构人员进驻[机构3816]做准备，最迟至6月15日，[机构3816]向下属公司包括[人员0001]及其所任职的江苏事业部通报股权转让谈判将进入实质性阶段的情况，[人员0……（后文省略）&quot;,\n  &quot;案件分析&quot;: &quot;经查明，2004年6月24日，新疆屯河投资股份有限公司（以下简称新疆屯河）与中国非金属材料总公司（以下简称中材公司）签署了《股份转让协议书》，[机构0004]（以下简称[机构3816]，证券代码：[编号9001]）部分股权转让给中材公司， 6月29日，[机构3816]、新疆屯河、中材公司发布公告披露上述股权转让事项。在该股权转让协议签订之前的2004年6月10日至15日期间，相关中介机构人员进驻[机构3816]，对其进行全面调查，为签署股权转让协议做准备。最迟至2004年6月……（后文省略）&quot;,\n  &quot;最终判决&quot;: &quot;根据当事人违法行为的事实、性质、情节与社会危害程度，依据原《证券法》第一百八十三条的规定，我会决定对你罚款20万元。\\n当事人应自收到本处罚决定书之日起15日内，将罚款汇交中国证券监督管理委员会（开户银行：中信银行总行营业部、账号[编号9003]，由该行直接上缴国库），并将付款凭证的复印件送中国证券监督管理委员会行政处罚委员会办公室备案。当事人如对本处罚决定不服，可在收到本处罚决定之日起60日内向中国证券监督管理委员会提出行政复议；也可以在收到本处罚决定之日起3个月内直接向有管……（后文省略）&quot;\n}</code></pre><ul><li><strong>主要贡献</strong>：基于内幕交易案件构建结构化信息抽取与案件分析、裁判预测任务，并设计专家推理链及评价方法，研究推理链对法律推理表现的影响。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2026-06-08",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2606.09389v1",
      "venue": "EMNLP 2026",
      "pub": "https://aclanthology.org/2026.emnlp-main.792/",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "LexRubric"
    },
    "name": "LexRubric",
    "region": "China / Chinese",
    "paper": "LexRubric: A Rubric-Guided Diagnostic Benchmark for Open-Ended Legal Tasks",
    "sources": "GitHub, Paper",
    "size": "649 题；14 个场景；本地 12,335 条评分标准",
    "tasks": "法律咨询、司法考试",
    "field": "综合",
    "license": "MIT",
    "links": [
      [
        "https://github.com/foggpoy/LexRubric",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2026.emnlp-main.792/",
        "Paper"
      ],
      [
        "https://github.com/foggpoy/LexRubric/blob/HEAD/LICENSE",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：<code>falvzixun.json</code> 和 <code>sifakaoshi.json</code> 分别包含 473 道咨询题和 176 道考试题。逐题统计 <code>rubrics</code> 共 10,599 + 1,736 = 12,335 条，论文和上游 README 报告 12,337 条。以下节选自本地 <code>data/falvzixun.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;ID&quot;: 8881,\n  &quot;question&quot;: &quot;我想咨询：在司法实践中，如何依据《刑法》第一百四十四条及相关司法解释，认定是否构成生产、销售有毒、有害食品罪？请从客体、客观、主体、主观……&quot;,\n  &quot;answer&quot;: &quot;《中华人民共和国刑法（2023修正）》第一百四十四条【生产、销售有毒、有害食品罪】规定：在生产、销售的食品中掺入有毒、有害的非食品原料的……&quot;,\n  &quot;rubrics&quot;: [\n    {\n      &quot;criterion&quot;: &quot;引用《刑法》第一百四十四条的基本规定（在生产、销售的食品中掺入有毒、有害的非食品原料，或者销售明知掺有有毒、有害的非食品原料的食品的行为……&quot;,\n      &quot;point&quot;: 7,\n      &quot;dimension&quot;: &quot;法律准确性&quot;\n    }\n  ]\n}</code></pre><ul><li><strong>评价方式</strong>：按题目逐条判断回答满足哪些评分标准，再按六个维度分析遗漏，便于区分事实、法律适用和建议质量问题。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2026-01-30",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2601.22742v1",
      "venue": "EMNLP 2026",
      "pub": "https://aclanthology.org/2026.emnlp-main.1268/",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "AR-Bench"
    },
    "name": "AR-Bench",
    "region": "China / Chinese",
    "paper": "AR-Bench: Benchmarking Legal Reasoning with Judgment Error Detection, Classification and Correction for Chinese Criminal Cases",
    "sources": "GitHub, Paper, Dataset",
    "size": "8,700 份单被告裁判；3 项任务",
    "tasks": "裁判错误检测、错误分类、错误纠正",
    "field": "刑事",
    "license": "MIT",
    "links": [
      [
        "https://github.com/Yifei6672/AR-Bench",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2026.emnlp-main.1268/",
        "Paper"
      ],
      [
        "https://huggingface.co/datasets/Yifei6672/AR-Bench",
        "Dataset"
      ],
      [
        "https://github.com/Yifei6672/AR-Bench#readme",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：在 <a href=\"#judge\">JuDGE</a> 基础上构造正常及反事实错误样本，错误涉及罪名、刑期和罚金。数据分布不能用于估计真实改判率。以下节选自 <a href=\"https://huggingface.co/datasets/Yifei6672/AR-Bench\">AR-Bench</a> 的 <code>train</code> 划分，对照标准罪名和注入错误后的罪名。</li></ul><pre class=\"json\"><code>{\n  &quot;Index&quot;: 1007,\n  &quot;CaseId&quot;: &quot;（2017）津0106刑初154号&quot;,\n  &quot;Standard_Crime_Type&quot;: [\n    &quot;过失致人死亡罪&quot;\n  ],\n  &quot;Crime Type_error&quot;: [\n    &quot;故意伤害罪&quot;\n  ],\n  &quot;Iserror&quot;: true\n}</code></pre><ul><li><strong>评价方式</strong>：三项任务独立评测。检测判断是否有错，分类确定受影响的裁判要素，纠正要求给出准确的罪名或刑罚数值。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2026-07",
      "kind": "论文集出版月",
      "url": "https://aclanthology.org/2026.acl-long.1410/",
      "venue": "ACL 2026",
      "pub": "https://aclanthology.org/2026.acl-long.1410/",
      "note": "未查到更早的正式发布公告或 arXiv 首版。",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": true,
      "name": "FocalLaw"
    },
    "name": "FocalLaw",
    "region": "China / Chinese",
    "paper": "To Judge or Not to Judge: Can Large Language Models Leverage the Dispute Focus in Legal Judgment?",
    "sources": "GitHub, Paper",
    "size": "1,000 件民事案件",
    "tasks": "基于争议焦点的事实生成、裁判说理、裁判结果预测",
    "field": "民事",
    "license": "代码：MIT； 衍生数据：CC BY-NC 4.0",
    "links": [
      [
        "https://github.com/Si1entt/To-Judge-or-Not-to-Judge",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2026.acl-long.1410/",
        "Paper"
      ],
      [
        "https://github.com/Si1entt/To-Judge-or-Not-to-Judge/blob/HEAD/LICENSE",
        "代码：MIT"
      ],
      [
        "https://github.com/Si1entt/To-Judge-or-Not-to-Judge/blob/HEAD/LICENSE-DATA",
        "衍生数据：CC BY-NC 4.0"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以争议焦点连接庭审对话与判决文本。上游按 conversations 和 judgement_text 分目录存放，使用登记为自愿。以下节选自本地 <code>data/example_for_2.1/买卖合同纠纷/（2021）湘0903民初4259号.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;code&quot;: &quot;（2021）湘0903民初4259号&quot;,\n  &quot;dispute_focus&quot;: {\n    &quot;0&quot;: &quot;关于案涉货款的履行情况问题&quot;,\n    &quot;1&quot;: &quot;关于责任主体的问题&quot;,\n    &quot;2&quot;: &quot;关于逾期付款损失的确定问题&quot;\n  },\n  &quot;judgment_class&quot;: [\n    2\n  ]\n}</code></pre><ul><li><strong>评价方式</strong>：比较不同争议焦点信息下的模型表现，文本生成采用中文分词的 ROUGE-L 和 BERTScore，分类任务另计。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-05-20",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2505.14104v1",
      "venue": "EMNLP 2026",
      "pub": "https://aclanthology.org/2026.emnlp-main.963/",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "LRI"
    },
    "name": "LRI",
    "region": "China / Chinese",
    "paper": "Legal Rule Induction: Towards Generalizable Principle Discovery from Analogous Judicial Precedents",
    "sources": "GitHub, Paper",
    "size": "训练 5,121 组（38,088 案）；专家测试 216 组",
    "tasks": "法律规则归纳（Legal Rule Induction）",
    "field": "综合",
    "license": "-",
    "links": [
      [
        "https://github.com/HKUST-KnowComp/Legal-Rule-Induction",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2026.emnlp-main.963/",
        "Paper"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：一个样本由一组相似案件构成，训练和专家测试均按案件组计数。以下节选自本地 <code>data/gold.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;instruction&quot;: &quot;\\n请根据下列法律案例集抽取法律规则，并按照要求格式输出。\\n\\n【要素定义】\\n法律规则必须同时包含以下三个要件：\\n1. 假定条件：法律规则中……&quot;,\n  &quot;input&quot;: &quot;&quot;,\n  &quot;output&quot;: &quot;```json\\n{\\&quot;explicit_rules\\&quot;: [{\\&quot;类型\\&quot;: \\&quot;刑事\\&quot;, \\&quot;内容\\&quot;: {\\&quot;假定条件\\&quot;: \\&quot;具有完全刑事责任能力的……&quot;\n}</code></pre><ul><li><strong>主要贡献</strong>：要求模型提炼可迁移的裁判规则，重点检验规则是否保留适用条件，能否避免过度概括或引入案外事实。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2026-10",
      "kind": "论文集出版月",
      "url": "https://aclanthology.org/2026.findings-emnlp.1086/",
      "venue": "Findings of EMNLP 2026",
      "pub": "https://aclanthology.org/2026.findings-emnlp.1086/",
      "note": "未查到更早的正式发布公告或 arXiv 首版。",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": true,
      "name": "CMML"
    },
    "name": "CMML",
    "region": "China / Chinese",
    "paper": "Generating Complete Court Judgments with Large Language Models: A Study on CMML",
    "sources": "GitHub, Paper",
    "size": "单被告 133,050 件；多被告 33,600 件",
    "tasks": "单被告与多被告案件的多属性裁判预测（LJP-x）",
    "field": "刑事",
    "license": "MIT",
    "links": [
      [
        "https://github.com/magicalpig2003/CMML",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2026.findings-emnlp.1086/",
        "Paper"
      ],
      [
        "https://github.com/magicalpig2003/CMML/blob/HEAD/LICENSE",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：案件下按被告分别记录罪名、法条及刑罚属性。上游 README 提供外部数据下载入口。以下为<a href=\"https://drive.google.com/drive/folders/1Y8_NLYBVgw7pvGjJ4ZGZuCEG5H5Fr0nN\">作者网盘</a>中 `CMML_test.json` 的首案节选。每名被告的判决属性保存在 <code>verdicts</code> 数组中。</li></ul><pre class=\"json\"><code>{\n  &quot;defendants&quot;: [\n    &quot;杨某某&quot;\n  ],\n  &quot;fact&quot;: &quot;经审理查明：1、2018年12月3日至2018年12月23日，被告人杨某某在被害人张……&quot;,\n  &quot;verdicts&quot;: [\n    {\n      &quot;name&quot;: &quot;杨某某&quot;,\n      &quot;charges&quot;: [\n        &quot;盗窃&quot;,\n        &quot;诈骗&quot;,\n        &quot;危险驾驶&quot;\n      ],\n      &quot;articles&quot;: [\n        {\n          &quot;264&quot;: []\n        },\n        {\n          &quot;266&quot;: []\n        },\n        {\n          &quot;133.1&quot;: [\n            1\n          ]\n        }\n      ],\n      &quot;detention&quot;: 0,\n      &quot;surveillance&quot;: 0,\n      &quot;imprisonment&quot;: 84,\n      &quot;life_imprisonment&quot;: false,\n      &quot;death_penalty&quot;: false,\n      &quot;fine&quot;: 63000,\n      &quot;probation&quot;: 0,\n      &quot;term_of_penalty&quot;: 7\n    }\n  ],\n  &quot;multi_defendants_flag&quot;: false,\n  &quot;multi_charges_flag&quot;: true\n}</code></pre><ul><li><strong>主要贡献</strong>：在同一任务中处理单被告与多被告案件，区分不同被告的刑罚、罚金与缓刑等裁判内容。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2026-06-17",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2606.18699v1",
      "venue": "",
      "pub": "",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "TW-LegalBench"
    },
    "name": "TW-LegalBench",
    "region": "Taiwan / Traditional Chinese",
    "paper": "TW-LegalBench: Measuring Taiwanese Legal Understanding",
    "sources": "Paper, Dataset",
    "size": "选择题逾 16,000 道；申论 117 道；刑事判决 14,325 份",
    "tasks": "法律考试选择题与申论题、刑事裁判预测",
    "field": "综合；刑事",
    "license": "CC BY-SA 4.0",
    "links": [
      [
        "https://arxiv.org/abs/2606.18699",
        "Paper"
      ],
      [
        "https://huggingface.co/datasets/feiyuehchen/TW-LegalBench",
        "Dataset"
      ],
      [
        "https://huggingface.co/datasets/feiyuehchen/TW-LegalBench",
        "CC BY-SA 4.0"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：繁体中文。试题包含选择题和附评分标准的申论题，刑事判决分为训练 13,790 份、测试 535 份。访问数据需同意向发布者提供联系信息。以下按<a href=\"https://github.com/feiyuehchen/TW-LegalBench/blob/main/DATASET.md\">官方字段说明</a>展示三种格式，保留文档中的占位符，申论题省略两个数组字段。</li></ul><p>选择题（<code>mcq</code>）</p><pre class=\"json\"><code>{\n  &quot;question_id&quot;: &quot;a1-2020-q1&quot;,\n  &quot;year&quot;: 2020,\n  &quot;exam_id&quot;: &quot;a1&quot;,\n  &quot;exam_category&quot;: &quot;公務人員考試&quot;,\n  &quot;professional_level&quot;: &quot;初等&quot;,\n  &quot;profession&quot;: &quot;...&quot;,\n  &quot;subject&quot;: &quot;法學大意&quot;,\n  &quot;law_category&quot;: &quot;Administrative&quot;,\n  &quot;jurisdiction&quot;: &quot;domestic&quot;,\n  &quot;related_internal_law&quot;: &quot;公務員懲戒法&quot;,\n  &quot;related_international_law&quot;: &quot;&quot;,\n  &quot;question&quot;: &quot;...&quot;,\n  &quot;options&quot;: [\n    &quot;...&quot;,\n    &quot;...&quot;,\n    &quot;...&quot;,\n    &quot;...&quot;\n  ],\n  &quot;answer&quot;: &quot;D&quot;\n}</code></pre><p>申论题（<code>oeq</code>）</p><pre class=\"json\"><code>{\n  &quot;question_id&quot;: &quot;open-2020-commercial-q1&quot;,\n  &quot;year&quot;: 2020,\n  &quot;subject_code&quot;: &quot;commercial&quot;,\n  &quot;question_number&quot;: 1,\n  &quot;points&quot;: 50,\n  &quot;question_text&quot;: &quot;...&quot;,\n  &quot;scoring_points&quot;: [\n    {\n      &quot;criterion_number&quot;: 1,\n      &quot;content&quot;: &quot;...&quot;,\n      &quot;points&quot;: null\n    }\n  ]\n}</code></pre><p>裁判预测（<code>ljp</code>）</p><pre class=\"json\"><code>{\n  &quot;case_id&quot;: &quot;臺灣桃園地方法院108年度易字第878號刑事判決&quot;,\n  &quot;court&quot;: &quot;臺灣桃園地方法院&quot;,\n  &quot;case_date&quot;: 20200227,\n  &quot;year&quot;: 2020,\n  &quot;case_reason&quot;: &quot;侵占&quot;,\n  &quot;crime_type&quot;: &quot;侵占&quot;,\n  &quot;fact&quot;: &quot;...&quot;,\n  &quot;main_result&quot;: &quot;...&quot;,\n  &quot;reasoning&quot;: &quot;...&quot;\n}</code></pre><ul><li><strong>主要贡献</strong>：将客观题作答、开放式论证与裁判预测分开，保留申论题的官方评分标准。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-04-22",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2504.15524v1",
      "venue": "Findings of ACL 2026",
      "pub": "https://aclanthology.org/2026.findings-acl.1000/",
      "note": "作者同日发布代码。正式发表时使用了新标题。",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "IPBench"
    },
    "name": "IPBench",
    "region": "China, US / Chinese, English",
    "paper": "IPBench: Benchmarking the Knowledge of Large Language Models in Intellectual Property",
    "sources": "GitHub, Paper, Dataset",
    "size": "10,374 条；20 项任务（含英文）",
    "tasks": "知识产权选择题、专利分类、文本生成等",
    "field": "知识产权",
    "license": "数据：ODC-BY",
    "links": [
      [
        "https://github.com/IPBench/IPBench",
        "GitHub"
      ],
      [
        "https://arxiv.org/abs/2504.15524",
        "Paper"
      ],
      [
        "https://huggingface.co/datasets/IPBench/IPBench",
        "Dataset"
      ],
      [
        "https://huggingface.co/datasets/IPBench/IPBench",
        "数据：ODC-BY"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：数据卡列出 instruction、input、output、task 等字段。中英文任务分别涉及中国和美国知识产权制度。以下为 <a href=\"https://huggingface.co/datasets/IPBench/IPBench\">IPBench</a> 的中文选择题，选项包含在指令文本中。</li></ul><pre class=\"json\"><code>{\n  &quot;instruction&quot;: &quot;请从A, B, C, D四个选项中选出题目对应的答案。\\n\\n外观设计专利权的保护范围以什么为准？\\n\\nA. 权利要求书内容\\n\\nB. 说明书附图\\n\\nC. 图片或照片中的外观设计\\n\\nD. 专利标识文字&quot;,\n  &quot;input&quot;: &quot;&quot;,\n  &quot;output&quot;: &quot;C&quot;,\n  &quot;task&quot;: &quot;1-7&quot;,\n  &quot;language&quot;: &quot;CH&quot;\n}</code></pre><ul><li><strong>主要贡献</strong>：按任务选用对应评测脚本，区分法律规则适用和专利技术理解。总量包含两种语言。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-01",
      "kind": "论文集出版月",
      "url": "https://aclanthology.org/2025.coling-main.50/",
      "venue": "COLING 2025",
      "pub": "https://aclanthology.org/2025.coling-main.50/",
      "note": "未查到更早的正式发布公告或 arXiv 首版。",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": true,
      "name": "SLARD"
    },
    "name": "SLARD",
    "region": "China / Chinese",
    "paper": "SLARD: A Chinese Superior Legal Article Retrieval Dataset",
    "sources": "GitHub, Paper",
    "size": "2,627 条查询；9,184 条候选",
    "tasks": "上位法条检索",
    "field": "行政法规；规章",
    "license": "-",
    "links": [
      [
        "https://github.com/xiaobo-Chen/SLARD",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2025.coling-main.50/",
        "Paper"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：本地 <code>data/candidate_setting1.json</code> 有 9,184 条候选记录，与论文摘要一致，上游 README 标为 9,183 条。查询集分为训练 1,978 条和测试 649 条。以下节选自本地 <code>data/candidate_setting1.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;clause_id&quot;: 2948,\n  &quot;main_mean&quot;: &quot;森林火灾预防与扑救条例宗旨。&quot;,\n  &quot;clause_content&quot;: &quot;为了有效预防和扑救森林火灾，保障人民生命财产安全，保护森林资源，维护生态安全，根据《中华人民共和国森林法》，制定本条例。&quot;,\n  &quot;keywords&quot;: [\n    &quot;总则&quot;\n  ]\n}</code></pre><ul><li><strong>评价方式</strong>：从候选库检索下位条文所依据的上位法，按标注的相关条文评价检索排序。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-08-24",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2508.17234v1",
      "venue": "Findings of EMNLP 2025",
      "pub": "https://aclanthology.org/2025.findings-emnlp.658/",
      "note": "官方数据文件与论文首版在同一天上传。",
      "other": [
        [
          "数据发布记录",
          "https://huggingface.co/datasets/Josieeee/ClaimGen-CN/commits/main"
        ]
      ],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "ClaimGen-CN"
    },
    "name": "ClaimGen-CN",
    "region": "China / Chinese",
    "paper": "ClaimGen-CN: A Large-scale Chinese Dataset for Legal Claim Generation",
    "sources": "GitHub, Paper, Dataset",
    "size": "207,748 件；100 个案由",
    "tasks": "民事诉讼请求生成",
    "field": "民事",
    "license": "-",
    "links": [
      [
        "https://github.com/JosieZhou00/ClaimGen-CN",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2025.findings-emnlp.658/",
        "Paper"
      ],
      [
        "https://huggingface.co/datasets/Josieeee/ClaimGen-CN",
        "Dataset"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以原告陈述的事实与理由为输入，将诉讼请求按项列出。上游数据卡提供完整数据和测试划分。以下节选自 <a href=\"https://huggingface.co/datasets/Josieeee/ClaimGen-CN\">ClaimGen-CN</a> 测试集首条记录，缩写事实段并保留四项诉讼请求。</li></ul><pre class=\"json\"><code>{\n  &quot;id&quot;: 1,\n  &quot;cause&quot;: &quot;合同纠纷&quot;,\n  &quot;plaintiffFactSegment&quot;: &quot;事实和理由：两被告因资金周转……&quot;,\n  &quot;claims&quot;: [\n    &quot;1、两被告归还原告借款本金850,500元&quot;,\n    &quot;2、两被告支付逾期违约金(以850,500元为基数，从2018年10月3日起，按照月2%计算至实际清偿日)&quot;,\n    &quot;3、两被告承担原告律师费用13,000元&quot;,\n    &quot;4、诉讼费及保全费由被告负担。&quot;\n  ]\n}</code></pre><ul><li><strong>主要贡献</strong>：把诉讼请求生成置于起诉环节，便于分别考察请求事项、金额和当事人关系。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2024-09-11",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2409.07055v1",
      "venue": "EMNLP 2025",
      "pub": "https://aclanthology.org/2025.emnlp-main.322/",
      "note": "按同一 arXiv 论文的初版计时。初版标题和后续数据集版本存在区别。",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "LFPBench"
    },
    "name": "LFPBench",
    "region": "China / Chinese",
    "paper": "Legal Fact Prediction: The Missing Piece in Legal Judgment Prediction",
    "sources": "GitHub, Paper",
    "size": "657 件",
    "tasks": "基于证据的法律事实预测（LFP）",
    "field": "民事",
    "license": "-",
    "links": [
      [
        "https://github.com/HPRCEST/LFPBench",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2025.emnlp-main.322/",
        "Paper"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：把证据、认定事实和裁判结果关联到同一案件。上游分别提供证据与事实标注文件。以下节选自本地 <code>extraction_evidence_annoy.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>[\n  {\n    &quot;证据提交方&quot;: &quot;原告&quot;,\n    &quot;证据内容&quot;: &quot;原告身份证复印件、被告身份证复印件。证明原、被告主体适格。&quot;\n  }\n]</code></pre><ul><li><strong>主要贡献</strong>：在裁判结果预测之前检验模型从证据中认定事实的能力，区分证据采信与法律适用。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2024-12-19",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2412.14588v1",
      "venue": "Findings of EMNLP 2025",
      "pub": "https://aclanthology.org/2025.findings-emnlp.95/",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "LJPIV"
    },
    "name": "LJPIV",
    "region": "China / Chinese",
    "paper": "Beyond Guilt: Legal Judgment Prediction with Trichotomous Reasoning",
    "sources": "GitHub, Paper",
    "size": "CAIL 训练 1,120；测试 560；另有 500 和 80 条跨域测试",
    "tasks": "含无罪判决的裁判预测（LJPIV）",
    "field": "刑事",
    "license": "-",
    "links": [
      [
        "https://github.com/ke-01/NG",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2025.findings-emnlp.95/",
        "Paper"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：CAIL 划分用于训练及同域测试，ELAM 和 LeCaRD 分别提供 500 和 80 条域外样本。以下节选自本地 <code>datasets/ljpiv-cail-test.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;92&quot;: {\n    &quot;fact&quot;: {\n      &quot;0&quot;: &quot;上海市青浦区人民检察院指控：2015年8月21日上午11时许，被告人代某某在上海市青浦区某号上海某某实业有限公司内，因工作纠纷与被害人罗……&quot;,\n      &quot;1&quot;: &quot;经法医鉴定，被害人罗某某因外伤致右胸第2-4肋骨骨折，构成轻伤二级&quot;\n    },\n    &quot;charge&quot;: &quot;故意伤害罪&quot;,\n    &quot;crime_type&quot;: 2\n  }\n}</code></pre><ul><li><strong>主要贡献</strong>：在三阶层犯罪论框架下评估有罪与无罪判断，单独考察对无罪情形的识别能力。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-03-02",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2503.00841v1",
      "venue": "Findings of ACL 2025",
      "pub": "https://aclanthology.org/2025.findings-acl.887/",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "LawReasoningBenchmark"
    },
    "name": "LawReasoningBenchmark",
    "region": "China / Chinese",
    "paper": "A Law Reasoning Benchmark for LLM with Tree-Organized Structures including Factum Probandum, Evidence and Experiences",
    "sources": "GitHub, Paper",
    "size": "453 案；2,627 个待证事实",
    "tasks": "待证事实分解、证据组织、法律推理树生成",
    "field": "证据法",
    "license": "MIT",
    "links": [
      [
        "https://github.com/cocacola-lab/LawReasoningBenchmark",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2025.findings-acl.887/",
        "Paper"
      ],
      [
        "https://github.com/cocacola-lab/LawReasoningBenchmark/blob/HEAD/LICENSE",
        "MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：每案关联待证事实、证据与经验法则。论文统计包含 14,578 条证据与 16,414 条经验法则。以下节选自本地 <code>dataset/test/ALL/test_compre.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;id&quot;: 0,\n  &quot;node&quot;: [\n    {\n      &quot;node-id&quot;: &quot;FR001&quot;,\n      &quot;node-type&quot;: &quot;Final_result&quot;,\n      &quot;info&quot;: &quot;被告人李某1故意非法剥夺他人生命，致一人死亡，其行为构成故意杀人罪。依法应予惩处。晋城市人民检察院指控被告人李某1犯故意杀人罪事实清楚，……&quot;\n    }\n  ],\n  &quot;relation&quot;: [\n    {\n      &quot;relation-id&quot;: &quot;ZDS0&quot;,\n      &quot;from-id&quot;: &quot;Evi0&quot;,\n      &quot;to-id&quot;: &quot;Inter0&quot;\n    }\n  ]\n}</code></pre><ul><li><strong>主要贡献</strong>：将案情组织为层级推理结构，可以定位哪些证据通过何种经验法则支持某个待证事实。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-04-03",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2504.02590v1",
      "venue": "Findings of EMNLP 2025",
      "pub": "https://aclanthology.org/2025.findings-emnlp.84/",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "LexNum"
    },
    "name": "LexNum",
    "region": "China / Chinese",
    "paper": "Legal Mathematical Reasoning with LLMs: Procedural Alignment through Two-Stage Reinforcement Learning",
    "sources": "GitHub, Paper",
    "size": "本地训练 2,964 条；测试 743 条",
    "tasks": "经济补偿、交通事故赔偿、工伤赔偿计算",
    "field": "劳动；工伤；交通事故",
    "license": "-",
    "links": [
      [
        "https://github.com/ke-01/LexPam",
        "GitHub"
      ],
      [
        "https://arxiv.org/abs/2504.02590",
        "Paper"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：经济补偿、工伤赔偿、交通事故赔偿的训练与测试数量分别为 1,795/450、774/194、395/99。训练按两个阶段的文件合计，经济补偿比论文表中少 1 条。以下节选自本地 <code>LexNum/ec_test.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;question&quot;: &quot;叶某华在广西某某能源开发有限公司工作了11年4个月，2024年5月被告违法解除劳动合同，且未支付经济补偿。根据《劳动合同法》第四十六条和……&quot;,\n  &quot;answer&quot;: 28704.0\n}</code></pre><ul><li><strong>主要贡献</strong>：将补偿规则选择与数值计算结合，便于分析适用程序和计算结果之间的关系。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-02-25",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2502.17943v1",
      "venue": "",
      "pub": "",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "CaseGen"
    },
    "name": "CaseGen",
    "region": "China / Chinese",
    "paper": "CaseGen: A Benchmark for Multi-Stage Legal Case Documents Generation",
    "sources": "GitHub, Dataset, Paper",
    "size": "500 案；7 个文书部分",
    "tasks": "辩护意见撰写、审理查明事实撰写、裁判说理、裁判结果生成",
    "field": "民事",
    "license": "CC BY-NC-SA 4.0",
    "links": [
      [
        "https://github.com/CSHaitao/CaseGen",
        "GitHub"
      ],
      [
        "https://huggingface.co/datasets/CSHaitao/CaseGen",
        "Dataset"
      ],
      [
        "https://arxiv.org/abs/2502.17943",
        "Paper"
      ],
      [
        "https://github.com/CSHaitao/CaseGen#readme",
        "CC BY-NC-SA 4.0"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：本地 <code>data/CaseGen.json</code> 按行存储，每案含起诉状、答辩状、证据、事件、事实、说理与判决七部分。以下节选自本地 <code>data/CaseGen.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;id&quot;: 178,\n  &quot;title&quot;: &quot;原告李某甲与被告廖某甲、第三人廖某乙合同纠纷一案一审民事判决书&quot;,\n  &quot;fact&quot;: &quot;根据当事人的陈述，经审查确认的证据及审理查明的事实，本院认定事实如下：\\n1.原告李某甲与被告廖某甲、第三人廖某乙为姻亲关系，原告李某甲的……&quot;\n}</code></pre><ul><li><strong>评价方式</strong>：按文书阶段分别比较生成文本与参考文本，上游提供 BLEU、ROUGE、BERTScore 评测脚本。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2025-12",
      "kind": "官方初版发布月",
      "url": "https://github.com/patsnap/patent-bench/blob/main/CHANGELOG.md",
      "venue": "",
      "pub": "",
      "note": "以首个公开子集 design-fto-bench 为准。2025 年 8 月的查新方法论文未作为整个套件的发布日期。",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "PatSnap Patent Bench"
    },
    "name": "PatSnap Patent Bench",
    "region": "Multiple jurisdictions / Chinese, English",
    "paper": "-",
    "sources": "GitHub",
    "size": "翻译 881 条；查新 569 条；外观检索 91 条",
    "tasks": "中英专利翻译、专利查新检索、外观设计专利检索",
    "field": "知识产权",
    "license": "CC BY-NC 4.0",
    "links": [
      [
        "https://github.com/patsnap/patent-bench",
        "GitHub"
      ],
      [
        "https://github.com/patsnap/patent-bench/blob/HEAD/LICENSE",
        "CC BY-NC 4.0"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：翻译任务覆盖中英双向文本。查新检索和外观设计检索另有独立输入与参考结果，后两项数量为完整子集规模。以下节选自本地 <code>patent-translation/data/881_test.jsonl</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;pn&quot;: &quot;CN109602277A&quot;,\n  &quot;ipc&quot;: &quot;A&quot;,\n  &quot;content_cn&quot;: &quot;智能冲泡机的蒸汽冲泡方法及智能冲泡机的蒸汽冲泡装置&quot;,\n  &quot;content_en&quot;: &quot;Steam brewing method for intelligent brewing machine and steam brewi……&quot;\n}</code></pre><ul><li><strong>评价方式</strong>：检索任务提交候选专利排序，翻译任务关注术语、专利写作规范、幻觉和遗漏。各子任务分开报告。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2024-02-26",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2402.16389v1",
      "venue": "LREC-COLING 2024",
      "pub": "https://aclanthology.org/2024.lrec-main.1018/",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "MoZIP"
    },
    "name": "MoZIP",
    "region": "Multilingual / incl. Chinese",
    "paper": "MoZIP: A Multilingual Benchmark to Evaluate Large Language Models in Intellectual Property",
    "sources": "GitHub, Paper",
    "size": "选择题 2,021 道；问答 100 条；匹配 1,000 条",
    "tasks": "知识产权选择题（IPQuiz）、知识问答（IPQA）、专利匹配（PatentMatch）",
    "field": "知识产权",
    "license": "仓库：Apache-2.0",
    "links": [
      [
        "https://github.com/AI-for-Science/MoZi",
        "GitHub"
      ],
      [
        "https://aclanthology.org/2024.lrec-main.1018/",
        "Paper"
      ],
      [
        "https://github.com/AI-for-Science/MoZi/blob/HEAD/LICENSE",
        "仓库：Apache-2.0"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：<a href=\"https://huggingface.co/datasets/BNNT/IPQuiz\">IPQuiz</a> 提供选择题，<a href=\"https://huggingface.co/datasets/BNNT/IPQA\">IPQA</a> 提供问答，<a href=\"https://huggingface.co/datasets/BNNT/PatentMatch\">PatentMatch</a> 提供中英专利摘要匹配。以下依次为三个官方数据集的样本。</li></ul><p><strong>IPQuiz</strong> 的 <code>candidates</code> 是序列化后的 JSON 字符串。</p><pre class=\"json\"><code>{\n  &quot;language&quot;: &quot;zh&quot;,\n  &quot;candidates&quot;: &quot;{\\&quot;A\\&quot;: \\&quot;最先申请人\\&quot;, \\&quot;B\\&quot;: \\&quot;最先发明人\\&quot;, \\&quot;C\\&quot;: \\&quot;所有的申请人\\&quot;, \\&quot;D\\&quot;: \\&quot;所有的发明人\\&quot;}&quot;,\n  &quot;answer&quot;: &quot;A&quot;,\n  &quot;problem&quot;: &quot;两个以上的专利申请人分别就同样的发明创造在中国申请专利的，专利权授予（）&quot;\n}</code></pre><p><strong>IPQA</strong> 将问题放在 <code>instruction</code> 中。</p><pre class=\"json\"><code>{\n  &quot;instruction&quot;: &quot;专利申请过程中还需要收取其他什么费用吗？&quot;,\n  &quot;input&quot;: &quot;&quot;,\n  &quot;output&quot;: &quot;不需要，除非你要做主动变更和加快审查等涉及收费的手续。&quot;\n}</code></pre><p><strong>PatentMatch</strong> 在指令中给出专利摘要和候选项，以下省略长文本。</p><pre class=\"json\"><code>{\n  &quot;instruction&quot;: &quot;Please select the most similar patent number from A, B, C and D. Which number is?\\nA ……&quot;,\n  &quot;input&quot;: &quot;&quot;,\n  &quot;output&quot;: &quot;B&quot;\n}</code></pre><ul><li><strong>主要贡献</strong>：同时考察知识产权规则与跨语言专利理解。配套训练语料见 <a href=\"#mozi-ip-instructions\">MoZi IP Instructions</a>。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2024-10-15",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2410.11450v1",
      "venue": "",
      "pub": "",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "LawFactsQA-TW"
    },
    "name": "LawFactsQA-TW",
    "region": "Taiwan / Chinese, English",
    "paper": "A Cross-Lingual Statutory Article Retrieval Dataset for Taiwan Legal Studies",
    "sources": "GitHub, Paper",
    "size": "人工标注 92 条；合成 172 条；法条 22,728 条",
    "tasks": "跨语言法条检索",
    "field": "民事；刑事；行政",
    "license": "-",
    "links": [
      [
        "https://github.com/NCHU-NLP-Lab/LawFactsQA-TW",
        "GitHub"
      ],
      [
        "https://arxiv.org/abs/2410.11450",
        "Paper"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：同一咨询问题提供英文和中文表述、对应法规条文及参考答案。以下节选自本地 <code>data/LawFact_QA_HumanLabeled.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;query_en&quot;: &quot;Are foreign nationals who hold permanent residency or have naturaliz……&quot;,\n  &quot;query_tw&quot;: &quot;取得永久居留外國人或歸化取得我國國籍之外國人，是否不須申請工作許可？&quot;,\n  &quot;case_id&quot;: 0,\n  &quot;reference_law_id&quot;: [\n    &quot;1187#4&quot;\n  ]\n}</code></pre><ul><li><strong>评价方式</strong>：利用平行查询比较不同语言下能否检索到同一条法律依据。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2021-07-11",
      "kind": "出版社在线出版日",
      "url": "https://doi.org/10.1145/3404835.3463250",
      "venue": "SIGIR 2021",
      "pub": "https://doi.org/10.1145/3404835.3463250",
      "note": "",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": true,
      "name": "LeCaRD"
    },
    "name": "LeCaRD",
    "region": "China / Chinese",
    "paper": "LeCaRD: A Legal Case Retrieval Dataset for Chinese Law System",
    "sources": "GitHub, Paper",
    "size": "107 个查询；每题 100 篇候选",
    "tasks": "刑事类案检索",
    "field": "刑事",
    "license": "仓库：MIT",
    "links": [
      [
        "https://github.com/myx666/LeCaRD",
        "GitHub"
      ],
      [
        "https://ir.webis.de/anthology/publications/rec%2Bconf%2Bsigir%2BMaSW000M21",
        "Paper"
      ],
      [
        "https://github.com/myx666/LeCaRD/blob/HEAD/LICENSE",
        "仓库：MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：查询案件与候选裁判分开保存，标注文件通过文书编号关联两者。以下节选自本地 <code>data/query/query.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;path&quot;: &quot;15498bd4-2f34-47c2-b4e8-257e4e8822fb/06362ea027e4ca96b82e5aafed154be……&quot;,\n  &quot;ridx&quot;: 706,\n  &quot;q&quot;: &quot;2011年秋天至2012年10月份，被告人张某某、王某某、雷某某、周某某、龙某某、李某某、牛某某分别结伙驾车携带钢筋钳、砍刀、消防枪等工……&quot;,\n  &quot;crime&quot;: [\n    &quot;盗窃罪&quot;\n  ]\n}</code></pre><ul><li><strong>主要贡献</strong>：对候选案例进行相关性排序。扩展版本见 <a href=\"#lecardv2\">LeCaRDv2</a>，两个版本的候选池及标注口径需分开使用。</li></ul>"
  },
  {
    "category": 2,
    "history": {
      "date": "2018",
      "kind": "赛事启动年",
      "url": "https://data.court.gov.cn/pages/laicIntroduce.html",
      "venue": "",
      "pub": "",
      "note": "以赛事系列为单位，2018 年首届启动。各赛道单独发布，未用首篇论文日期代替开赛日期。",
      "other": [
        [
          "arXiv v1 提交 2018-07-04",
          "https://arxiv.org/abs/1807.02478v1"
        ]
      ],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "CAIL 系列"
    },
    "name": "CAIL 系列",
    "region": "China / Chinese",
    "paper": "CAIL2018: A Large-Scale Legal Dataset for Judgment Prediction",
    "sources": "GitHub, Paper, 历届赛事",
    "size": "CAIL2018 超过 260 万件；后续按赛道划分",
    "tasks": "裁判预测、法律阅读理解、法律计算、法律主观题等",
    "field": "综合",
    "license": "仓库：MIT",
    "links": [
      [
        "https://github.com/china-ai-law-challenge/CAIL2018",
        "GitHub"
      ],
      [
        "https://arxiv.org/abs/1807.02478",
        "Paper"
      ],
      [
        "https://github.com/china-ai-law-challenge",
        "历届赛事"
      ],
      [
        "https://github.com/china-ai-law-challenge/CAIL2018/blob/HEAD/LICENSE",
        "仓库：MIT"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：2018 年数据以案情和裁判标签为核心。2019 年 <a href=\"https://github.com/iFlytekJudiciary/CAIL2019_CJRC\">CJRC</a> 提供司法阅读理解。各届数据与评分程序见<a href=\"https://github.com/china-ai-law-challenge\">赛事组织</a>。以下节选自官方 <a href=\"https://huggingface.co/datasets/china-ai-law-challenge/cail2018\">CAIL2018</a> 的 <code>exercise_contest_test</code> 划分。这里的法条号和罪名与竞赛提交时使用的编号不同。</li></ul><pre class=\"json\"><code>{\n  &quot;fact&quot;: &quot;公诉机关指控：2016年3月28日20时许，被告人颜某在本市洪山区马湖新村足球场马路边捡拾到被害人谢某的VI……&quot;,\n  &quot;relevant_articles&quot;: [\n    264\n  ],\n  &quot;accusation&quot;: [\n    &quot;盗窃&quot;\n  ],\n  &quot;punish_of_money&quot;: 1000.0,\n  &quot;criminals&quot;: [\n    &quot;颜某&quot;\n  ],\n  &quot;death_penalty&quot;: false,\n  &quot;imprisonment&quot;: 4.0,\n  &quot;life_imprisonment&quot;: false\n}</code></pre><p>本地 <code>c++_sample/predictor/result.txt</code> 的第一项预测格式如下。两个数组按 <code>accu.txt</code> 和 <code>law.txt</code> 从 1 开始编号，示例与上面的案件无对应关系。</p><pre class=\"json\"><code>{\n  &quot;accusation&quot;: [\n    1,\n    2,\n    3\n  ],\n  &quot;imprisonment&quot;: 5,\n  &quot;articles&quot;: [\n    5,\n    7,\n    9\n  ]\n}</code></pre><ul><li><strong>评价方式</strong>：2025 年<a href=\"https://github.com/china-ai-law-challenge/CAIL2025/tree/main/flszjs\">法律数值计算</a>要求同时回答数值和法条，<a href=\"https://github.com/china-ai-law-challenge/CAIL2025/tree/main/sfzgtks\">司法主观题</a>提供参考答案及评分点。论文和本地子模块对应 2018 年，后续赛道独立发布。</li></ul>"
  },
  {
    "category": 3,
    "history": {
      "date": "2023-09-20",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2309.11325v1",
      "venue": "",
      "pub": "",
      "note": "",
      "other": [],
      "added": "2026-11-10",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/46fe5e09ba3c699b3c336bebfc5486f30f20b61c",
      "ref": false,
      "name": "DISC-LawLLM"
    },
    "name": "DISC-LawLLM",
    "region": "China / Chinese",
    "paper": "DISC-LawLLM: Fine-tuning Large Language Models for Intelligent Legal Services",
    "sources": "GitHub, Dataset",
    "size": "本地 4 个 SFT 文件，分别为 166,758 / 79,692 / 16,000 / 23,331 条； 另含评测集",
    "tasks": "DISC-Law-SFT 法律指令与问答数据（Pair、Triplet）",
    "field": "综合",
    "license": "代码：Apache-2.0； SFT 数据：Apache-2.0",
    "links": [
      [
        "https://github.com/FudanDISC/DISC-LawLLM",
        "GitHub"
      ],
      [
        "https://huggingface.co/datasets/ShengbinYue/DISC-Law-SFT",
        "Dataset"
      ],
      [
        "https://github.com/FudanDISC/DISC-LawLLM/blob/HEAD/LICENSE",
        "Apache-2.0"
      ],
      [
        "https://huggingface.co/datasets/ShengbinYue/DISC-Law-SFT/blob/main/README.md",
        "Apache-2.0"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以下为 <code>train_data/DISC-Law-SFT-Triplet-QA-released.jsonl</code> 中的一条实际记录（节选）；长文本以“……（后文省略）”标出，重复列表仅展示部分元素，保留原字段名、类型及嵌套结构。</li></ul><pre class=\"json\"><code>{\n  &quot;id&quot;: &quot;legal_question_answering_1&quot;,\n  &quot;reference&quot;: [\n    &quot;《民法典》第九百七十三条：合伙人对合伙债务承担连带责任。清偿合伙债务超过自己应当承担份额的合伙人，有权向其他合伙人追偿。&quot;,\n    &quot;《民法典》第九百七十四条：除合伙合同另有约定外，合伙人向合伙人以外的人转让其全部或者部分财产份额的，须经其他合伙人一致同意。&quot;,\n    &quot;《民法典》第九百七十五条：合伙人的债权人不得代位行使合伙人依照本章规定和合伙合同享有的权利，但是合伙人享有的利益分配请求权除外。&quot;,\n    &quot;《民法典》第九百七十六条：合伙人对合伙期限没有约定或者约定不明确，依据本法第五百一十条的规定仍不能确定的，视为不定期合伙。合伙期限届满，合伙人继续执行合伙事务，其他合伙人没有提出异议的，原合伙合同继续有效，但是合伙期限为不定期。合伙人可以随时解除不定期合伙合同，但是应当在合理期限之前通知其他合伙人。&quot;\n  ],\n  &quot;input&quot;: &quot;《民法典》第九百七十四条：除合伙合同另有约定外，合伙人向合伙人以外的人转让其全部或者部分财产份额的，须经其他合伙人一致同意。\\n《民法典》第九百七十五条：合伙人的债权人不得代位行使合伙人依照本章规定和合伙合同享有的权利，但是合伙人享有的利益分配请求权除外。\\n《民法典》第九百七十三条：合伙人对合伙债务承担连带责任。清偿合伙债务超过自己应当承担份额的合伙人，有权向其他合伙人追偿。\\n《民法典》第九百七十六条：合伙人对合伙期限没有约定或者约定不明确，依据本法第五百一十条的规定仍不能确定……（后文省略）&quot;,\n  &quot;output&quot;: &quot;根据《民法典》第九百七十三条规定，合伙人对合伙债务承担连带责任。当一个合伙人突然退出并清偿了其应当承担份额的合伙债务后，依法有权向其他合伙人追偿。&quot;\n}</code></pre><ul><li><strong>主要贡献</strong>：构建 DISC-Law-SFT 指令数据及法律模型，结合法律推理训练与检索增强，并提供涵盖客观题和主观题的 DISC-Law-Eval 评测框架。</li></ul>"
  },
  {
    "category": 3,
    "history": {
      "date": "2023-05-04",
      "kind": "作者版本记录",
      "url": "https://github.com/LiuHC0428/LAW-GPT#readme",
      "venue": "",
      "pub": "",
      "note": "README 标注 v1.1-alpha。4 月已有 1.0-alpha 介绍，具体首次对外开放日未证实。",
      "other": [
        [
          "2023-04-09 项目介绍",
          "https://github.com/LiuHC0428/LAW-GPT/commit/2f83e9793e4d3942817cbcb0131cfbdf8f4033be"
        ]
      ],
      "added": "2026-11-10",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/46fe5e09ba3c699b3c336bebfc5486f30f20b61c",
      "ref": true,
      "name": "LAW-GPT"
    },
    "name": "LAW-GPT",
    "region": "China / Chinese",
    "paper": "-",
    "sources": "GitHub",
    "size": "本地清洗问答 51,585 条； 带法律依据问答 92,373 条",
    "tasks": "法律问答、附法律依据的问答数据",
    "field": "综合",
    "license": "-",
    "links": [
      [
        "https://github.com/LiuHC0428/LAW-GPT",
        "GitHub"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：以下为 <code>data/train_data/训练数据_带法律依据_92k.json</code> 中的一条实际记录（节选）；长文本以“……（后文省略）”标出，重复列表仅展示部分元素，保留原字段名、类型及嵌套结构。</li></ul><pre class=\"json\"><code>{\n  &quot;reference&quot;: [\n    &quot;诉讼与非诉讼程序法-刑事诉讼法2018-10-26:    \\&quot;第二百九十四条 人民法院应当将判决书送达被告人及其近亲属、辩护人。被告人或者其近亲属不服判决的，有权向上一级人民法院上诉。辩护人经被告人或者其近亲属同意，可以提出上诉。\\&quot;,\\n&quot;,\n    &quot;诉讼与非诉讼程序法-刑事诉讼法2018-10-26:    \\&quot;人民检察院认为人民法院的判决确有错误的，应当向上一级人民法院提出抗诉。\\&quot;,\\n&quot;,\n    &quot;诉讼与非诉讼程序法-刑事诉讼法2018-10-26:    \\&quot;第二百九十五条 在审理过程中，被告人自动投案或者被抓获的，人民法院应当重新审理。\\&quot;,\\n&quot;,\n    &quot;诉讼与非诉讼程序法-刑事诉讼法2018-10-26:    \\&quot;罪犯在判决、裁定发生法律效力后到案的，人民法院应当将罪犯交付执行刑罚。交付执行刑罚前，人民法院应当告知罪犯有权对判决、裁定提出异议。罪犯对判决、裁定提出异议的，人民法院应当重新审理。\\&quot;,\\n&quot;,\n    &quot;诉讼与非诉讼程序法-刑事诉讼法2018-10-26:    \\&quot;依照生效判决、裁定对罪犯的财产进行的处理确有错误的，应当予以返还、赔偿。\\&quot;,\\n&quot;\n  ],\n  &quot;question&quot;: &quot;如果被告人不服判决，有什么权利？&quot;,\n  &quot;answer&quot;: &quot;根据《刑事诉讼法》第294条，被告人或其近亲属不服判决的，有权向上一级人民法院上诉。辩护人经被告人或者其近亲属同意，也可以提出上诉。因此，被告人可以通过上诉的方式表达其对判决的不满。&quot;\n}</code></pre><ul><li><strong>主要贡献</strong>：基于 ChatGLM-6B 进行 LoRA 指令微调，发布清洗后的法律问答及带法条依据的情景问答数据，并提供检索增强问答实现。</li></ul>"
  },
  {
    "category": 3,
    "history": {
      "date": "2024-04-02",
      "kind": "arXiv v1 提交",
      "url": "https://arxiv.org/abs/2404.02127v1",
      "venue": "Findings of NAACL 2025",
      "pub": "https://aclanthology.org/2025.findings-naacl.7/",
      "note": "",
      "other": [],
      "added": "2026-11-10",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/46fe5e09ba3c699b3c336bebfc5486f30f20b61c",
      "ref": false,
      "name": "LawInstruct"
    },
    "name": "LawInstruct",
    "region": "Multiple jurisdictions / Multilingual",
    "paper": "FLawN-T5: An Empirical Examination of Effective Instruction-Tuning Data Mixtures for Legal Reasoning",
    "sources": "GitHub, Data setup（原始数据入口当前返回 401）",
    "size": "本地为数据构建代码与指令模板； 未核实完整生成数据规模",
    "tasks": "多语言法律指令数据，涵盖问答、分类、摘要等任务",
    "field": "多法域； 综合",
    "license": "-",
    "links": [
      [
        "https://github.com/JoelNiklaus/LawInstruct",
        "GitHub"
      ],
      [
        "https://github.com/JoelNiklaus/LawInstruct#setup",
        "Data setup"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：本地子模块提供构建代码。以下节选自官方 <a href=\"https://huggingface.co/datasets/lawinstruct/lawinstruct/blob/main/data/CAIL2022-cail_2022_mc-train-0.jsonl.xz\">CAIL2022 选择题分片</a> 首条记录，省略部分元数据和题面。指令语言与题目、答案语言分别标注。</li></ul><pre class=\"json\"><code>{\n  &quot;dataset_name&quot;: &quot;CAIL2022&quot;,\n  &quot;subset_name&quot;: &quot;cail_2022_mc&quot;,\n  &quot;instruction_language&quot;: &quot;pt&quot;,\n  &quot;prompt_language&quot;: &quot;zh&quot;,\n  &quot;answer_language&quot;: &quot;zh&quot;,\n  &quot;jurisdiction&quot;: &quot;CHINA&quot;,\n  &quot;task_type&quot;: &quot;MULTIPLE_CHOICE&quot;,\n  &quot;instruction&quot;: &quot;Use a lei chinesa para responder a essas perguntas de múltipla escolha. Escolha o melhor contra-argumento para o argumento do requerente.&quot;,\n  &quot;prompt&quot;: &quot;Plaintiff&#39;s Argument:现要求追究被告人刑事责任的同时，由其赔偿我医疗费185823元、住院期间误工费50616元（63天×832元……&quot;,\n  &quot;answer&quot;: &quot;Best counter-argument: (d)&quot;\n}</code></pre><ul><li><strong>主要贡献</strong>：提供多语言、多法域法律指令数据的构建流程，将不同来源的法律任务转换为统一的指令—输入—回答格式，并保留任务类型、语言和法域信息。</li></ul>"
  },
  {
    "category": 3,
    "history": {
      "date": "2023-06-06",
      "kind": "官方数据上传",
      "url": "https://huggingface.co/datasets/BNNT/mozi_IP_instructions/commit/bd44559f563fc7b43e2cf869b71f3162a47c08b5",
      "venue": "",
      "pub": "",
      "note": "首批 4 个文件，晚于该日新增的文件不回溯计入。上传日不证明当时的访问权限。",
      "other": [],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": true,
      "name": "MoZi IP Instructions"
    },
    "name": "MoZi IP Instructions",
    "region": "Multilingual / incl. Chinese",
    "paper": "-",
    "sources": "GitHub, Dataset",
    "size": "5 个 JSON 文件",
    "tasks": "知识产权指令微调数据、多轮对话",
    "field": "知识产权",
    "license": "数据：Apache-2.0",
    "links": [
      [
        "https://github.com/AI-for-Science/MoZi",
        "GitHub"
      ],
      [
        "https://huggingface.co/datasets/BNNT/mozi_IP_instructions",
        "Dataset"
      ],
      [
        "https://huggingface.co/datasets/BNNT/mozi_IP_instructions",
        "数据：Apache-2.0"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：数据卡按多语言指令、中文指令、中文改写、中文法条、多轮对话分为五个文件。以下节选自 <a href=\"https://huggingface.co/datasets/BNNT/mozi_IP_instructions\">MoZi IP Instructions</a> 的单轮指令样本，回答已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;instruction&quot;: &quot;如何向欧洲专利局缴纳专利费用？&quot;,\n  &quot;input&quot;: &quot;&quot;,\n  &quot;output&quot;: &quot;根据《欧洲专利公约》《欧洲专利公约实施细则》及欧洲专利局《关于费用的细则》等的规定，欧洲专利在授权前的程序大致可以分……&quot;\n}</code></pre><ul><li><strong>主要贡献</strong>：与 <a href=\"#mozip\">MoZIP</a> 共用 <a href=\"https://github.com/mjyanna/legal-ai-data/tree/main/legal_benchmarks/MoZi/\">MoZi 子模块</a>。训练指令和评测集分别发布，使用时应检查样本重合。</li></ul>"
  },
  {
    "category": 3,
    "history": {
      "date": "2023-04-13",
      "kind": "作者宣布开放指令数据",
      "url": "https://github.com/AndrewZhe/lawyer-llama#readme",
      "venue": "",
      "pub": "",
      "note": "法考和咨询指令早于技术报告。后续的 v2 数据另行发布。",
      "other": [
        [
          "arXiv v1 提交 2023-05-24",
          "https://arxiv.org/abs/2305.15062v1"
        ]
      ],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "Lawyer LLaMA"
    },
    "name": "Lawyer LLaMA",
    "region": "China / Chinese",
    "paper": "Lawyer LLaMA Technical Report",
    "sources": "GitHub, Paper",
    "size": "8 个文件；含 476 条法条多轮咨询样本",
    "tasks": "法考问答、法律咨询、附法条依据的多轮咨询",
    "field": "综合",
    "license": "仓库：Apache-2.0",
    "links": [
      [
        "https://github.com/AndrewZhe/lawyer-llama",
        "GitHub"
      ],
      [
        "https://arxiv.org/abs/2305.15062",
        "Paper"
      ],
      [
        "https://github.com/AndrewZhe/lawyer-llama/blob/HEAD/LICENSE",
        "仓库：Apache-2.0"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：上游按法考、法律咨询及是否附带法条区分训练文件。476 条仅指 legal_counsel_multi_turn_with_article_v2.json。以下节选自本地 <code>data/legal_counsel_multi_turn_with_article_v2.json</code>，仅展示部分字段，长文本及列表已截断。</li></ul><pre class=\"json\"><code>{\n  &quot;query&quot;: &quot;如果夫妻一方因为赌博而离婚，可否让其净身出户&quot;,\n  &quot;laws&quot;: [\n    &quot;《民法典》第一千零九十二条：夫妻一方隐藏、转移、变卖、毁损、挥霍夫妻共同财产，或者伪造夫妻共同债务企图侵占另一方财产的，在离婚分割夫妻共……&quot;\n  ],\n  &quot;history&quot;: [\n    &quot;[客户] 如果夫妻一方因为赌博而离婚，可否让其净身出户&quot;\n  ]\n}</code></pre><ul><li><strong>主要贡献</strong>：提供以法条为依据的多轮咨询示例，并展示不同版本的指令构建方式。技术报告介绍模型，具体数据以仓库版本为准。</li></ul>"
  },
  {
    "category": 4,
    "history": {
      "date": "2022-12-02",
      "kind": "GitHub v1.0.0 发布",
      "url": "https://github.com/LawRefBook/Laws/releases/tag/v1.0.0",
      "venue": "",
      "pub": "",
      "note": "2022 年 3 月已有提交。以可核实的正式版本为准，不能排除更早开放。",
      "other": [
        [
          "2022-03-21 早期提交",
          "https://github.com/LawRefBook/Laws/commit/3305c96becda40d0253cc6b9facb33573bddcc56"
        ]
      ],
      "added": "2026-11-10",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/46fe5e09ba3c699b3c336bebfc5486f30f20b61c",
      "ref": true,
      "name": "Laws"
    },
    "name": "Laws",
    "region": "China / Chinese",
    "paper": "-",
    "sources": "GitHub",
    "size": "法律知识语料与处理脚本",
    "tasks": "法律法规、部门规章、司法解释、案例、法条分章处理脚本",
    "field": "综合",
    "license": "-",
    "links": [
      [
        "https://github.com/LawRefBook/Laws",
        "GitHub"
      ]
    ],
    "body": "<p>收集法律法规、部门规章、案例等法律材料，并提供章节处理及数据整理脚本。详见<a href=\"https://github.com/LawRefBook/Laws#readme\">上游项目说明</a>。</p><ul><li><strong>数据结构</strong>：以下节选自本地 <code>民法典/合同编.md</code>，保留原有标题层级、日期及正文分隔标记。</li></ul><pre class=\"markdown\"><code> # 中华人民共和国民法典\n\n # 合同编\n\n2020年5月28日 第十三届全国人民代表大会第三次会议通过\n\n2021年1月1日 施行\n\n&lt;!-- INFO END --&gt;\n\n ## 第一分编 通则\n\n ### 第一章 一般规定\n\n第四百六十三条 本编调整因合同产生的民事关系。</code></pre>"
  },
  {
    "category": 4,
    "history": {
      "date": "2026-06-07",
      "kind": "GitHub v1.0.0 发布",
      "url": "https://github.com/THUYRan/Legal-Skills-Chinese/releases/tag/v1.0.0",
      "venue": "",
      "pub": "",
      "note": "此前已有项目提交，无法从提交时间判定当时的可见性。",
      "other": [
        [
          "2026-05-19 早期提交",
          "https://github.com/THUYRan/Legal-Skills-Chinese/commit/017c18981e913426f47b0c71c441287a0e24987d"
        ]
      ],
      "added": "2026-08-11",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/1979579fe2bb2bd2fba236d8046e2aae4df4935d",
      "ref": true,
      "name": "Legal-Skills-Chinese"
    },
    "name": "Legal-Skills-Chinese",
    "region": "China / Chinese",
    "paper": "-",
    "sources": "GitHub",
    "size": "Agent Skills",
    "tasks": "法律检索、事实处理、法律解释、推理与论证、风险评估、文书管理等技能",
    "field": "综合",
    "license": "CC BY-NC-ND 4.0",
    "links": [
      [
        "https://github.com/THUYRan/Legal-Skills-Chinese",
        "GitHub"
      ],
      [
        "https://github.com/THUYRan/Legal-Skills-Chinese/blob/HEAD/README.md",
        "CC BY-NC-ND 4.0"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：本地每个技能目录以 <code>SKILL.md</code> 描述触发条件和执行流程。以下是 <code>skills/legal-article-retrieval/SKILL.md</code> 的文件头。</li></ul><pre class=\"yaml\"><code>---\nname: legal-article-retrieval\ndescription: 生成标准化法律检索报告，适用于案例检索、法条检索、类案分析等法律研究场景。当用户需要进行行业或专业分析、预测裁判结果、复核法律依据的有效性、确认请求、抗辩主张的法律依据、分析司法实践倾向等任务时使用。支持诉讼方案评估、庭审准备、合规审查、法律培训等各类法律实务场景。\n---</code></pre><p>以下 JSON 汇总技能分类和示例章节。</p><pre class=\"json\"><code>{\n  &quot;library&quot;: &quot;Legal-Skills-Chinese&quot;,\n  &quot;jurisdiction&quot;: &quot;中国大陆成文法体系&quot;,\n  &quot;num_skills&quot;: 38,\n  &quot;taxonomy&quot;: [\n    {\n      &quot;category&quot;: &quot;01 · 信息检索&quot;,\n      &quot;count&quot;: 5,\n      &quot;skills&quot;: [&quot;case-retrieval&quot;, &quot;legal-article-retrieval&quot;, &quot;other-legal-retrieval&quot;, &quot;legal-norm-validity-check&quot;, &quot;legal-concept-comprehension&quot;]\n    },\n    {\n      &quot;category&quot;: &quot;02 · 事实与要素处理&quot;,\n      &quot;count&quot;: 4,\n      &quot;skills&quot;: [&quot;legal-element-extraction&quot;, &quot;structured-element-extraction&quot;, &quot;dispute-issue-identification&quot;, &quot;evidence-evaluation&quot;]\n    },\n    {\n      &quot;category&quot;: &quot;03 · 法律解释&quot;,\n      &quot;count&quot;: 4,\n      &quot;skills&quot;: [&quot;legal-interpretation-argument&quot;, &quot;systematic-interpretation&quot;, &quot;teleological-interpretation&quot;, &quot;normative-meaning-argumentation&quot;]\n    },\n    {\n      &quot;category&quot;: &quot;04 · 法律推理&quot;,\n      &quot;count&quot;: 7,\n      &quot;skills&quot;: [&quot;deductive-reasoning&quot;, &quot;inductive-reasoning&quot;, &quot;analogical-reasoning&quot;, &quot;legal-abductive-reasoning&quot;, &quot;counterfactual-reasoning&quot;, &quot;formal-legal-consequence&quot;, &quot;conflict-resolution&quot;]\n    },\n    {\n      &quot;category&quot;: &quot;05 · 论证组织与评估&quot;,\n      &quot;count&quot;: 4,\n      &quot;skills&quot;: [&quot;argument-chain-construction&quot;, &quot;argument-strength-evaluation&quot;, &quot;evidence-argument-chain&quot;, &quot;strategic-risk-prioritization&quot;]\n    },\n    {\n      &quot;category&quot;: &quot;06 · 风险评估与价值判断&quot;,\n      &quot;count&quot;: 6,\n      &quot;skills&quot;: [&quot;dispute-and-performance-risk&quot;, &quot;internal-compliance-risk-identification&quot;, &quot;legal-risk-assessment&quot;, &quot;judicial-value-judgment&quot;, &quot;administrative-value-judgment&quot;, &quot;legal-judgment-prediction&quot;]\n    },\n    {\n      &quot;category&quot;: &quot;07 · 文书与事务管理&quot;,\n      &quot;count&quot;: 8,\n      &quot;skills&quot;: [&quot;legal-document-formatting&quot;, &quot;judgment-document-generation&quot;, &quot;legal-document-summarization&quot;, &quot;multi-document-summarization&quot;, &quot;legal-terminology&quot;, &quot;case-lifecycle-planning&quot;, &quot;trial-scheduling-and-deadline-monitoring&quot;, &quot;billing-and-litigation-budget&quot;]\n    }\n  ],\n  &quot;skill_file_example&quot;: {\n    &quot;path&quot;: &quot;skills/legal-article-retrieval/SKILL.md&quot;,\n    &quot;front_matter&quot;: {\n      &quot;name&quot;: &quot;legal-article-retrieval&quot;,\n      &quot;description&quot;: &quot;生成标准化法律检索报告，适用于案例检索、法条检索、类案分析等法律研究场景。&quot;\n    },\n    &quot;sections&quot;: [&quot;检索流程总图&quot;, &quot;检索准备与信息确认&quot;, &quot;检索工具配置与数据库选择&quot;, &quot;检索思维与方法论框架&quot;, &quot;检索执行方法与技术&quot;, &quot;检索成果呈现与报告撰写&quot;]\n  }\n}</code></pre><ul><li><strong>主要贡献</strong>：提供 38 个由法律专业人员编写和验证的中文法律技能，覆盖检索、事实处理、解释、推理、论证、风险评估及文书事务。</li></ul>"
  },
  {
    "category": 4,
    "history": {
      "date": "",
      "kind": "政府数据目录元数据",
      "url": "https://data.gov.hk/en-data/api/3/action/package_show?id=hk-doj-hkel-list-of-legislation-current",
      "venue": "",
      "pub": "",
      "status": "持续更新",
      "note": "香港律政司公布的更新频率为每周一次。2024-04-30 是政府数据目录的记录创建日期，无法据此确定首发年份。",
      "other": [
        [
          "现行法例更新频率",
          "https://data.gov.hk/en-data/dataset/hk-doj-hkel-list-of-legislation-current"
        ],
        [
          "过往法例更新频率",
          "https://data.gov.hk/en-data/dataset/hk-doj-hkel-list-of-legislation-past"
        ],
        [
          "过往版本元数据",
          "https://data.gov.hk/en-data/api/3/action/package_show?id=hk-doj-hkel-list-of-legislation-past"
        ]
      ],
      "added": "2026-12-23",
      "commit": "https://github.com/mjyanna/legal-ai-data/commit/6f785b98c5f4647c3d6eb009ab0ccff5d90c965f",
      "ref": false,
      "name": "香港法例目录"
    },
    "name": "香港法例目录",
    "region": "China (Hong Kong) / 繁中、英文",
    "paper": "-",
    "sources": "现行, 历史",
    "size": "官方法例索引",
    "tasks": "香港现行及过往版本法例清单（繁体中文、英文）",
    "field": "综合",
    "license": "-",
    "links": [
      [
        "https://data.gov.hk/en-data/dataset/hk-doj-hkel-list-of-legislation-current",
        "现行"
      ],
      [
        "https://data.gov.hk/en-data/dataset/hk-doj-hkel-list-of-legislation-past",
        "历史"
      ]
    ],
    "body": "<ul><li><strong>数据结构</strong>：香港律政司分别发布现行及过往版本法例清单，提供繁体中文和英文入口。以下节选自<a href=\"https://resource.data.one.gov.hk/doj/data/hkel_list_c_all_zh-Hant.json\">现行法例繁体中文 JSON</a>，仅保留首章及其一个版本的部分字段。</li></ul><pre class=\"json\"><code>{\n  &quot;lang&quot;: &quot;zh-Hant&quot;,\n  &quot;pointOfTime&quot;: &quot;c&quot;,\n  &quot;Chapter&quot;: [\n    {\n      &quot;CapNo&quot;: &quot;1&quot;,\n      &quot;CapNoDisplay&quot;: &quot;第1章&quot;,\n      &quot;ChapterTitleTraditionalChinese&quot;: &quot;《釋義及通則條例》&quot;,\n      &quot;Version&quot;: [\n        {\n          &quot;VersionDate&quot;: {\n            &quot;isCurrentVersion&quot;: true,\n            &quot;isPencilMarked&quot;: false,\n            &quot;statusCategory&quot;: &quot;InEffect&quot;,\n            &quot;statusCode&quot;: &quot;1&quot;,\n            &quot;value&quot;: &quot;2026-07-31T00:00:00&quot;\n          },\n          &quot;FileName&quot;: &quot;cap_1_20260731000000_zh-Hant_c.xml&quot;\n        }\n      ]\n    }\n  ]\n}</code></pre><ul><li><strong>主要贡献</strong>：可按版本定位法例，适合核对检索语料的时间范围。目录本身不包含全部法例正文。</li></ul>\n"
  }
];
