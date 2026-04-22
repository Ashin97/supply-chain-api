# 供应链金融项目数据备份
> 自动生成 | 2026/4/22 14:16:30
> 来源：index.html（请勿手动编辑此文件）

---

## 数据来源说明

本文件包含 companyData 和 industryData 两个核心 JavaScript 数据对象。
每次修改 index.html 后运行本脚本自动同步。

---

## 数据格式

### companyData（企业数据）
格式：'企业名称': { industry, projects[], serviceMode?, registrationTime?, ... }

### industryData（行业数据）
格式：'行业名称': { hasProjects, companies[], projects[], totalAmount?, projectCount? }

---

## companyData（企业数据）

61 家企业数据：

const companyData = {
            // ==================== 汽车及零部件（30+家）====================
            '比亚迪': {
                industry: '汽车制造',
                projects: [
                    { 
                        name: '新能源汽车供应链金融项目', 
                        amount: '150亿', 
                        status: 'active',
                        year: '2024',
                        role: '核心企业',
                        bank: '工商银行、建设银行',
                        desc: '为比亚迪上游供应商提供应收账款融资服务',
                        timeline: [
                            { date: '2024-01', event: '项目启动' },
                            { date: '2024-03', event: '首批供应商入驻' },
                            { date: '2024-06', event: '融资规模突破50亿' }
                        ]
                    },
                    { 
                        name: '比亚迪经销商库存融资', 
                        amount: '80亿', 
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '招商银行',
                        desc: '支持全国经销商车辆采购融资',
                        timeline: [
                            { date: '2023-05', event: '项目启动' },
                            { date: '2023-08', event: '覆盖500家经销商' }
                        ]
                    },
                    { 
                        name: '动力电池供应链金融', 
                        amount: '60亿', 
                        status: 'completed',
                        year: '2022',
                        role: '核心企业',
                        bank: '中国银行',
                        desc: '动力电池原材料采购融资项目',
                        timeline: [
                            { date: '2022-03', event: '项目启动' },
                            { date: '2023-12', event: '项目完成' }
                        ]
                    }
                ],
                totalAmount: '290亿',
                projectCount: 3,
                firstProjectYear: '2022'
            },
            '宁德时代': {
                industry: '新能源电池',
                projects: [
                    { 
                        name: '动力电池产业链金融服务', 
                        amount: '200亿', 
                        status: 'active',
                        year: '2024',
                        role: '核心企业',
                        bank: '工商银行、农业银行',
                        desc: '覆盖正负极材料、隔膜、电解液等上游供应商',
                        timeline: [
                            { date: '2023-06', event: '项目启动' },
                            { date: '2023-12', event: '融资规模破百亿' },
                            { date: '2024-06', event: '覆盖300+供应商' }
                        ]
                    },
                    { 
                        name: '储能产业供应链融资', 
                        amount: '120亿', 
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '建设银行',
                        desc: '支持储能系统上下游企业融资',
                        timeline: [
                            { date: '2023-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '320亿',
                projectCount: 2,
                firstProjectYear: '2023'
            },
            '吉利汽车': {
                industry: '汽车制造',
                projects: [
                    { 
                        name: '吉利汽车供应链金融平台', 
                        amount: '100亿', 
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '中国银行、交通银行',
                        desc: '覆盖零部件供应商及经销商网络',
                        timeline: [
                            { date: '2023-02', event: '平台上线' },
                            { date: '2023-06', event: '接入200+供应商' }
                        ]
                    }
                ],
                totalAmount: '100亿',
                projectCount: 1,
                firstProjectYear: '2023'
            },

            // 电子科技企业
            '华为技术': {
                industry: '电子科技',
                projects: [
                    { 
                        name: '华为供应链金融服务平台', 
                        amount: '300亿', 
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '工商银行、建设银行、招商银行',
                        desc: '为全球供应商提供多币种融资服务',
                        timeline: [
                            { date: '2022-06', event: '平台建设启动' },
                            { date: '2023-01', event: '平台上线' },
                            { date: '2023-06', event: '融资规模破百亿' },
                            { date: '2024-01', event: '覆盖1000+供应商' }
                        ]
                    },
                    { 
                        name: '华为终端经销商融资项目', 
                        amount: '80亿', 
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '平安银行',
                        desc: '支持全国经销商库存采购',
                        timeline: [
                            { date: '2023-03', event: '项目启动' }
                        ]
                    },
                    { 
                        name: '芯片供应链专项融资', 
                        amount: '150亿', 
                        status: 'active',
                        year: '2024',
                        role: '核心企业',
                        bank: '国家开发银行',
                        desc: '支持芯片研发及生产供应链',
                        timeline: [
                            { date: '2024-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '530亿',
                projectCount: 3,
                firstProjectYear: '2022'
            },
            '小米科技': {
                industry: '电子科技',
                projects: [
                    { 
                        name: '小米生态链供应链金融', 
                        amount: '80亿', 
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '招商银行、浦发银行',
                        desc: '为生态链企业提供订单融资',
                        timeline: [
                            { date: '2023-04', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '80亿',
                projectCount: 1,
                firstProjectYear: '2023'
            },
            '京东方': {
                industry: '电子科技',
                projects: [
                    { 
                        name: '显示面板产业链金融', 
                        amount: '120亿', 
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '工商银行',
                        desc: '面板生产原材料采购融资',
                        timeline: [
                            { date: '2023-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '120亿',
                projectCount: 1,
                firstProjectYear: '2023'
            },

            // 物流企业
            '顺丰速运': {
                industry: '物流运输',
                projects: [
                    { 
                        name: '顺丰供应链金融服务', 
                        amount: '50亿', 
                        status: 'active',
                        year: '2022',
                        role: '核心企业',
                        bank: '建设银行、中信银行',
                        desc: '为电商客户提供物流+金融服务',
                        timeline: [
                            { date: '2022-06', event: '项目启动' },
                            { date: '2023-01', event: '服务10000+商家' }
                        ]
                    },
                    { 
                        name: '顺丰仓储融资项目', 
                        amount: '30亿', 
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '招商银行',
                        desc: '仓单质押融资服务',
                        timeline: [
                            { date: '2023-03', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '80亿',
                projectCount: 2,
                firstProjectYear: '2022'
            },
            '京东物流': {
                industry: '物流运输',
                projects: [
                    { 
                        name: '京东供应链金融平台', 
                        amount: '200亿', 
                        status: 'active',
                        year: '2021',
                        role: '核心企业',
                        bank: '京东数科',
                        desc: '为京东平台商家提供融资服务',
                        timeline: [
                            { date: '2021-01', event: '平台上线' },
                            { date: '2022-06', event: '融资规模破百亿' }
                        ]
                    }
                ],
                totalAmount: '200亿',
                projectCount: 1,
                firstProjectYear: '2021'
            },

            // 家电企业
            '海尔智家': {
                industry: '家电制造',
                projects: [
                    { 
                        name: '海尔供应链金融平台', 
                        amount: '150亿', 
                        status: 'active',
                        year: '2020',
                        role: '核心企业',
                        bank: '海尔财务公司',
                        desc: '为上下游企业提供全链条融资服务',
                        timeline: [
                            { date: '2020-01', event: '平台上线' },
                            { date: '2021-06', event: '融资规模破百亿' },
                            { date: '2022-01', event: '覆盖5000+供应商' }
                        ]
                    },
                    { 
                        name: '海尔经销商融资项目', 
                        amount: '60亿', 
                        status: 'active',
                        year: '2022',
                        role: '核心企业',
                        bank: '工商银行',
                        desc: '全国经销商库存融资',
                        timeline: [
                            { date: '2022-03', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '210亿',
                projectCount: 2,
                firstProjectYear: '2020'
            },
            '美的集团': {
                industry: '家电制造',
                projects: [
                    { 
                        name: '美的供应链金融平台', 
                        amount: '180亿', 
                        status: 'active',
                        year: '2021',
                        role: '核心企业',
                        bank: '美的财务公司、工商银行',
                        desc: '覆盖供应商及经销商全链条',
                        timeline: [
                            { date: '2021-01', event: '平台上线' }
                        ]
                    }
                ],
                totalAmount: '180亿',
                projectCount: 1,
                firstProjectYear: '2021'
            },

            // 医药企业
            '云南白药': {
                industry: '医药制造',
                projects: [
                    { 
                        name: '医药流通供应链金融', 
                        amount: '40亿', 
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '招商银行',
                        desc: '为经销商提供应收账款融资',
                        timeline: [
                            { date: '2023-02', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '40亿',
                projectCount: 1,
                firstProjectYear: '2023'
            },
            '恒瑞医药': {
                industry: '医药制造',
                projects: [
                    { 
                        name: '创新药研发供应链融资', 
                        amount: '30亿', 
                        status: 'active',
                        year: '2024',
                        role: '核心企业',
                        bank: '国家开发银行',
                        desc: '支持创新药研发及生产',
                        timeline: [
                            { date: '2024-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '30亿',
                projectCount: 1,
                firstProjectYear: '2024'
            },

            // 能源企业
            '隆基绿能': {
                industry: '新能源',
                projects: [
                    { 
                        name: '光伏产业链金融项目', 
                        amount: '100亿', 
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '工商银行、建设银行',
                        desc: '覆盖硅片、电池片、组件全产业链',
                        timeline: [
                            { date: '2023-01', event: '项目启动' },
                            { date: '2023-06', event: '融资规模破50亿' }
                        ]
                    }
                ],
                totalAmount: '100亿',
                projectCount: 1,
                firstProjectYear: '2023'
            },
            '通威股份': {
                industry: '新能源',
                projects: [
                    { 
                        name: '通威供应链金融平台', 
                        amount: '80亿', 
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '农业银行',
                        desc: '水产饲料及光伏双产业链',
                        timeline: [
                            { date: '2023-04', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '80亿',
                projectCount: 1,
                firstProjectYear: '2023'
            },

            // 钢铁企业
            '宝钢股份': {
                industry: '钢铁制造',
                projects: [
                    { 
                        name: '宝钢供应链金融平台', 
                        amount: '200亿', 
                        status: 'active',
                        year: '2019',
                        role: '核心企业',
                        bank: '宝钢财务公司',
                        desc: '覆盖铁矿石、焦煤及钢材销售全链条',
                        timeline: [
                            { date: '2019-01', event: '平台上线' },
                            { date: '2020-06', event: '融资规模破百亿' }
                        ]
                    },
                    { 
                        name: '绿色钢铁供应链融资', 
                        amount: '50亿', 
                        status: 'pending',
                        year: '2024',
                        role: '核心企业',
                        bank: '工商银行',
                        desc: '支持低碳钢铁生产',
                        timeline: [
                            { date: '2024-03', event: '项目审批中' }
                        ]
                    }
                ],
                totalAmount: '250亿',
                projectCount: 2,
                firstProjectYear: '2019'
            },

            // 建筑企业
            '中国建筑': {
                industry: '建筑工程',
                projects: [
                    { 
                        name: '建筑供应链金融平台', 
                        amount: '300亿', 
                        status: 'active',
                        year: '2020',
                        role: '核心企业',
                        bank: '建设银行、中国银行',
                        desc: '覆盖建材供应商及分包商',
                        timeline: [
                            { date: '2020-01', event: '平台上线' },
                            { date: '2021-06', event: '融资规模破200亿' }
                        ]
                    }
                ],
                totalAmount: '300亿',
                projectCount: 1,
                firstProjectYear: '2020'
            },

            // 零售企业
            '永辉超市': {
                industry: '零售业',
                projects: [
                    { 
                        name: '永辉供应链金融项目', 
                        amount: '30亿', 
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '招商银行',
                        desc: '为供应商提供订单融资',
                        timeline: [
                            { date: '2023-05', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '30亿',
                projectCount: 1,
                firstProjectYear: '2023'
            },

            // 纺织企业
            '恒力集团': {
                industry: '纺织化纤',
                projects: [
                    { 
                        name: '恒力供应链金融平台', 
                        amount: '120亿', 
                        status: 'active',
                        year: '2022',
                        role: '核心企业',
                        bank: '工商银行、中国银行',
                        desc: '覆盖PTA、聚酯及纺织全产业链',
                        timeline: [
                            { date: '2022-01', event: '平台上线' }
                        ]
                    }
                ],
                totalAmount: '120亿',
                projectCount: 1,
                firstProjectYear: '2022'
            },

            // 食品企业
            '伊利集团': {
                industry: '食品饮料',
                projects: [
                    { 
                        name: '伊利乳业供应链金融', 
                        amount: '60亿', 
                        status: 'active',
                        year: '2022',
                        role: '核心企业',
                        bank: '农业银行',
                        desc: '覆盖奶源基地及经销商网络',
                        timeline: [
                            { date: '2022-03', event: '项目启动' },
                            { date: '2023-01', event: '覆盖5000+牧场' }
                        ]
                    }
                ],
                totalAmount: '60亿',
                projectCount: 1,
                firstProjectYear: '2022'
            },

            // 化工企业
            '万华化学': {
                industry: '化工',
                projects: [
                    { 
                        name: '万华供应链金融项目', 
                        amount: '90亿',
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '工商银行',
                        desc: '化工原材料采购融资',
                        timeline: [
                            { date: '2023-02', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '90亿',
                projectCount: 1,
                firstProjectYear: '2023'
            },

            // ==================== 互联网/科技 ====================
            '阿里巴巴': {
                industry: '互联网',
                projects: [
                    { 
                        name: '蚂蚁供应链金融平台', 
                        amount: '500亿',
                        status: 'active',
                        year: '2018',
                        role: '平台方',
                        bank: '网商银行',
                        desc: '为淘宝天猫商家提供订单融资、存货融资服务',
                        timeline: [
                            { date: '2018-06', event: '平台上线' },
                            { date: '2019-12', event: '服务商家破百万' },
                            { date: '2021-06', event: '累计融资破千亿' }
                        ]
                    },
                    { 
                        name: '1688供应链金融服务', 
                        amount: '200亿',
                        status: 'active',
                        year: '2019',
                        role: '平台方',
                        bank: '网商银行',
                        desc: 'B2B批发平台商家融资服务',
                        timeline: [
                            { date: '2019-01', event: '服务上线' }
                        ]
                    }
                ],
                totalAmount: '700亿',
                projectCount: 2,
                firstProjectYear: '2018'
            },
            '腾讯': {
                industry: '互联网',
                projects: [
                    { 
                        name: '腾讯供应链金融服务平台', 
                        amount: '300亿',
                        status: 'active',
                        year: '2020',
                        role: '技术支持',
                        bank: '微众银行',
                        desc: '区块链+供应链金融，服务生态合作伙伴',
                        timeline: [
                            { date: '2020-03', event: '平台上线' },
                            { date: '2021-06', event: '接入500+企业' }
                        ]
                    }
                ],
                totalAmount: '300亿',
                projectCount: 1,
                firstProjectYear: '2020'
            },
            '京东': {
                industry: '互联网/零售',
                projects: [
                    { 
                        name: '京东供应链金融平台', 
                        amount: '500亿',
                        status: 'active',
                        year: '2015',
                        role: '核心企业',
                        bank: '京东数科',
                        desc: '为平台商家提供订单融资、仓单质押等服务',
                        timeline: [
                            { date: '2015-01', event: '平台上线' },
                            { date: '2017-06', event: '服务商家破50万' },
                            { date: '2020-12', event: '累计融资破2000亿' }
                        ]
                    },
                    { 
                        name: '京保贝供应链融资', 
                        amount: '150亿',
                        status: 'active',
                        year: '2018',
                        role: '核心企业',
                        bank: '京东数科',
                        desc: '供应商应收账款融资',
                        timeline: [
                            { date: '2018-01', event: '产品上线' }
                        ]
                    }
                ],
                totalAmount: '650亿',
                projectCount: 2,
                firstProjectYear: '2015'
            },
            '字节跳动': {
                industry: '互联网',
                projects: [
                    { 
                        name: '抖音电商供应链金融', 
                        amount: '100亿',
                        status: 'active',
                        year: '2022',
                        role: '平台方',
                        bank: '招商银行、平安银行',
                        desc: '为抖音电商商家提供订单融资服务',
                        timeline: [
                            { date: '2022-06', event: '服务上线' }
                        ]
                    }
                ],
                totalAmount: '100亿',
                projectCount: 1,
                firstProjectYear: '2022'
            },
            '美团': {
                industry: '互联网/本地生活',
                projects: [
                    { 
                        name: '美团商户供应链金融', 
                        amount: '80亿',
                        status: 'active',
                        year: '2020',
                        role: '平台方',
                        bank: '美团小贷',
                        desc: '为餐饮商户提供经营贷、供应链融资',
                        timeline: [
                            { date: '2020-01', event: '服务上线' }
                        ]
                    }
                ],
                totalAmount: '80亿',
                projectCount: 1,
                firstProjectYear: '2020'
            },
            '易工品': {
                industry: '互联网',
                industryIntro: 'MRO工业品B2B电商市场规模超2万亿元，其中非生产性物料（MRO）市场占比约20%，规模约2.48万亿元（来源：中国经济新闻网）。作为工业品供应链赋能平台，易工品已服务客户/企业10万+，覆盖28大品类、百万级SKU，利用产业大数据及数字化技术驱动产业创新，赋能工业品交易生态。（来源：凤凰网、36氪）',
                registrationTime: '2019年11月12日（来源：天眼查、企查查）',
                financingRound: '股权融资 2020年6月 众途投资（金额未披露）（来源：36氪）',
                companyScale: '超1000人工业制造及互联网精英团队；平台已服务客户/企业10万+，精选供应商2000+家，覆盖超70个中国产业带（来源：凤凰网、智联招聘、知乎、界面新闻）',
                upstreamDownstream: '上游：超2000名精选供应商，覆盖逾70个中国产业带，连通国内超30家一线钢厂；下游：服务超9万家行业合作客户，覆盖华东/华中/华南/西南等区域（来源：知乎、界面新闻）',
                financialProducts: '易金融：为上下游客户提供灵活便捷的金融服务；供应链金融服务：为核心企业及其上下游构筑开放的信息共享平台，提供定制化供应链金融服务，提升资金周转率、降低经营成本（来源：知乎）',
                projects: [
                    {
                        name: '易工品MRO供应链金融赋能项目',
                        amount: '未披露',
                        status: 'active',
                        year: '2019',
                        role: '平台方/核心企业',
                        bank: '定制化供应链金融服务（来源：知乎）',
                        desc: '易工品作为工业品供应链赋能平台，利用产业大数据及数字化技术，为上下游客户提供灵活便捷的金融服务。平台金融服务让企业实现服务在线化、营销互联网化、工作流程标准化及风控自动化，构筑开放的信息共享平台，提升供应链资金周转率、降低经营成本。',
                        timeline: [
                            { date: '2019-11', event: '广州市易工品科技有限公司成立（来源：天眼查）' },
                            { date: '2020-06', event: '获众途投资股权融资（来源：36氪）' },
                            { date: '2021-11', event: '成立两周年，累计发展超9万合作客户（来源：界面新闻）' },
                            { date: '2022-07', event: '荣登《财富》"2022中国最具社会影响力的创业公司"榜单（来源：凤凰网）' },
                            { date: '2022-11', event: '夺得"中央企业集采优质供应商"奖项；荣登广州未来"独角兽"创新企业榜单（来源：凤凰网）' },
                            { date: '2022-12', event: '通过广东省高新技术企业认定；获"产业互联网千峰奖50强"（来源：凤凰网）' },
                            { date: '2023-01', event: '评定为"2022专精特新中小企业"；荣登"2022科创中国新锐企业榜"（来源：凤凰网）' },
                            { date: '2023-06', event: '获凤凰网专题报道，被评为准"独角兽"企业（来源：凤凰网）' }
                        ]
                    },
                    {
                        name: '易工品工业品B2B电商集采平台',
                        amount: '未披露',
                        status: 'active',
                        year: '2019',
                        role: '平台方',
                        bank: '自有资金/合作金融机构（来源：知乎）',
                        desc: '易工品MRO一站式采购平台依托百万级SKU优质货源和精选品牌，为采购者提供多渠道、方便快捷、信息透明的一站式采购服务。平台已覆盖28大品类，综合降本5-10个百分点以上，已服务10万+企业客户。',
                        timeline: [
                            { date: '2019-11', event: '平台上线（来源：凤凰网）' },
                            { date: '2021-10', event: '平台GMV同比增长超10倍（来源：知乎）' },
                            { date: '2022-06', event: '工程机械后市场扩军，覆盖全国150城、500+门店（来源：知乎）' }
                        ]
                    },
                    {
                        name: '易工品工程机械后市场2S+3C赋能项目',
                        amount: '未披露',
                        status: 'active',
                        year: '2021',
                        role: '平台方',
                        bank: '定制化供应链金融服务（来源：中国工业新闻网）',
                        desc: '易工品开创2S+3C门店模式，为工程机械后市场提供设备服务和配件销售。覆盖全国22省150城市，签约客户超100家，打通配件厂、区域代理商、次终端、直客等环节。',
                        timeline: [
                            { date: '2021-11', event: '2S+3C模式启动，服务超9万客户（来源：知乎）' },
                            { date: '2022-06', event: '扩军覆盖22省份150城市，签约超100家代表客户，门店超500家（来源：知乎）' },
                            { date: '2023-06', event: '签约沈阳众力22家加盟店（来源：电商派）' }
                        ]
                    },
                    {
                        name: '易工品生产物料集采与供应链赋能',
                        amount: '未披露',
                        status: 'active',
                        year: '2020',
                        role: '核心企业/平台方',
                        bank: '合作金融机构',
                        desc: '易工品连通国内超30家一线钢厂，提供钢板、钢卷、钢管、型材、线棒材等生产性物料集采服务，配合定制化供应链金融服务、一站式配送。已覆盖华东、华中、华南、西南等区域客户。',
                        timeline: [
                            { date: '2020-01', event: '生产物料集采业务启动（来源：官网 gongpin.com）' },
                            { date: '2021-11', event: '连通30+一线钢厂，GMV同比增10倍（来源：凤凰网）' }
                        ]
                    }
                
],
serviceMode: `<div class="fin-info">
<h4>💰 资金方对接（来源：百度百科 baike.baidu.com）</h4>
<p>易工品已与中国银行、广发银行、中信银行、招商银行、交通银行、三湘银行、北京银行、浙商银行、华夏银行在内的<strong>9家银行</strong>达成深度合作，为客户带来更长的企业账期、更低的资金使用成本以及更为灵活多选的金融服务方案。其中：</p>
<ul>
<li><strong>中国银行：</strong>国有大型商业银行，供应链金融领域资深参与者，为易工品平台客户提供企业授信及账期服务</li>
<li><strong>中信银行：</strong>国内最早开展供应链金融业务的商业银行之一，已形成以资产池为核心的信e池、信e链、信保理、信e采、信商票、信保函等<strong>全线上供应链金融产品体系</strong>（来源：中信银行官网 citicbank.com）</li>
<li><strong>浙商银行：</strong>供应链金融为其战略性核心业务，以专业化能力和数字化手段，将银行服务嵌入企业生产经营不同环节，形成共荣共生的链式金融生态圈（来源：浙商银行官网、新浪财经）</li>
<li><strong>三湘银行：</strong>三一重工旗下的民营银行，专注工程机械产业链供应链金融，与易工品形成深度产业协同（来源：百度百科）</li>
<li><strong>广发银行 / 招商银行 / 交通银行 / 北京银行 / 华夏银行：</strong>覆盖国有大行、股份制银行、城商行等多层次银行体系，为不同资质客户提供差异化金融服务</li>
</ul>
<h4>🎯 金融服务模式（来源：百度百科 baike.baidu.com、中国机械工业联合会机经网 mei.net.cn）</h4>
<p>易工品是业内为数不多可以提供<strong>金融解决一揽子方案</strong>的工业品平台，依托三一生态搭建数字金融体系。平台金融服务的深远意义在于：不仅让企业实现服务在线化、营销互联网化，工作流程标准化以及风控自动化，更为重要的是，<strong>为核心企业及其上下游构筑了一个开放的、交互的，信息共享的电子商务平台</strong>，推动了供应链运转方式的极大提升，<strong>为核心企业以及上下游提升资金周转率、降低了企业的经营成本</strong>，有助于企业发挥核心价值。具体服务模式包括：</p>
<ul>
<li><strong>三层降本·三层提效：</strong>易工品凭借生产性物料集采降本能力，以及最长<strong>180天账期</strong>的灵活结算和供应链金融服务能力，成功为广大中小企业带去三层降本三层提效的核心价值：一层降本为规模集采（数字化需求整合原厂触达、集约采购、28大品类全覆盖）；二层降本为方案优化（图纸拆解、材料选型，以需求出发给予专业建议）；三层降本为灵活结算（来源：网易163.com）</li>
<li><strong>大数据精准匹配：</strong>依托平台积累的供应商数据、价格行情、物流追踪等产业大数据，配合大数据算法，对客户进行精准画像和资质评估，实现金融服务的线上化、智能化、高效率全流程闭环（来源：百度百科、新浪新闻）</li>
<li><strong>数字化金融闭环：</strong>通过数字化技术打通金融服务全流程，从客户资质认证、银行授信对接、账期管理到还款提醒，全流程线上化操作（来源：知乎）</li>
</ul>
<h4>📦 具体金融产品（来源：百度百科、知乎、中国机械工业联合会机经网）</h4>
<ul>
<li><strong>易金融（核心拳头产品）：</strong>灵活便捷的金融服务方案，为上下游客户提供更长的账期、更低的融资成本，融合大数据算法与多家银行合作资源，提供精准匹配的融资方案，帮助企业实现效益利润的显著提升（来源：知乎、数英网）</li>
<li><strong>易结算（灵活结算服务）：</strong>支持多种结算方式，配合账期和融资服务，满足不同客户的资金安排需求，尤其在账期服务方面，可为合作客户提供最长<strong>180天</strong>的灵活结算账期，大大缓解中小企业资金压力（来源：网易163.com）</li>
<li><strong>供应链应收账款融资：</strong>基于真实贸易背景，为核心企业上游供应商提供应收账款质押融资服务，加速资金回笼，中信银行等合作银行提供全线上信保理服务（来源：中信银行官网）</li>
<li><strong>订单融资：</strong>基于下游采购订单，为企业提供备货阶段流动资金支持，解决采购资金占用问题，配合平台智能采购算法实现快速审批</li>
<li><strong>库存质押融资：</strong>以平台库存商品作为质押物，为企业提供短期流动资金贷款，平台仓储系统提供实时库存数据支撑</li>
<li><strong>设备融资租赁：</strong>针对工程机械后市场，为企业提供设备采购及更新的融资方案，配合平台2S+3C门店赋能体系（来源：易工品官网 gongpin.com）</li>
</ul>
<h4>🔒 风控机制（来源：百度百科 baike.baidu.com、中国机械工业联合会机经网 mei.net.cn、新浪新闻 news.sina.com.cn、知乎 Zhihu.com）</h4>
<ul>
<li><strong>供应商准入严格审核：</strong>易工品建立了严格的供应商准入机制，由<strong>百人资深选品团队</strong>（人均行业经验超10年）对供应商资质，生产能力、产品质量、历史履约情况进行<strong>多维度审核</strong>，从源头控制供应链质量风险，确保平台金融服务的底层资产质量（来源：知乎、机经网）</li>
<li><strong>选品溯源团队多维甄选：</strong>资深选品专家多维度进行筛选对比甄品，足迹踏遍<strong>超70个中国产业带</strong>，对供应商产品质量实行严格溯源，从根源上减少因选品出错所带来的生产车间停工、客户延期交付等利益损失连锁反应（来源：新浪新闻、机经网）</li>
<li><strong>产业大数据实时监控：</strong>易工品通过<strong>原料及价格信息库，加工机组状态信息库、运输车辆状态信息库</strong>等海量产业大数据，对供应商价格波动、产能变化、物流异常等风险信号进行实时监控，及时预警并启动风控应对机制（来源：机经网）</li>
<li><strong>客户精准画像评估：</strong>基于平台积累的海量交易数据，运用大数据算法对采购客户的资质、信用、历史交易行为进行精准画像，辅助金融机构进行贷款审批和额度评估，降低融资违约风险（来源：知乎）</li>
<li><strong>数字化全流程可追溯：</strong>平台实现采购全流程数字化，订单、支付、物流、售后全程可追溯，确保交易的真实性和可验证性，为金融服务提供可信的数据支撑，同时实现工作流程标准化和风控自动化（来源：知乎、新浪新闻）</li>
<li><strong>行业专属客服24h闭环：</strong>建立专业化客服团队，严格执行<strong>24小时内客诉事件闭环</strong>机制，及时发现和处理交易纠纷，降低合作风险，保障金融服务顺畅运行（来源：百度百科）</li>
</ul>
<h4>💻 技术平台（来源：百度百科 baike.baidu.com、凤凰网 finance.ifeng.com、新浪新闻 news.sina.com.cn、中国机械工业联合会机经网mei.net.cn、36kr）</h4>
<ul>
<li><strong>双中台核心架构：</strong>易工品构建了<strong>产品中台+大数据中台</strong>的双中台核心架构，积累和沉淀大量中间件，开发模块和组件，形成支撑<strong>亿级用户的全生命周期运营能力</strong>，满足各行各业数字化转型升级的需求，真正实现用科技定义未来工业（来源：百度百科、凤凰网）</li>
<li><strong>三大产品线支撑：</strong>围绕双中台架构，易工品深耕<strong>协同办公、智慧渠道，云和大数据</strong>三大产品线，以用户思维构建更为体系化，数字化的工业采购体系（来源：百度百科、机经网）</li>
<li><strong>近200人专业研发团队：</strong>易工品拥有<strong>近200人的专业互联网研发团队</strong>，70%成员来自于工业及互联网行业头部企业，为平台技术研发和数字化服务提供坚实保障（来源：知乎、机经网）</li>
<li><strong>大数据智能分析引擎：</strong>易工品建立了原料及价格信息库，加工机组状态信息库、运输车辆状态信息库等产业大数据，通过高效整合与智能解析，为客户定制整体采购计划，智能化分批次发货，<strong>提升60%以上库存周转率</strong>，大幅降低采购成本（来源：机经网）</li>
<li><strong>AI精准供需匹配：</strong>运用大数据分析和人工智能技术，对供应商精准筛选，对产品需求智能匹配，<strong>解决MRO产品流通信息不充分和不对称的核心痛点</strong>，帮助中小工厂降低采购成本，平台累计上架商品近250万种（来源：36氪、新浪新闻）</li>
<li><strong>移动端数字化采购系统：</strong>开发了手机端采购系统（APP及小程序），<strong>70%的询报价通过手机端完成</strong>，系统自动触发消息通知，第一时间反馈询报价结果，极大缩短客户等待时间（来源：新浪新闻）</li>
<li><strong>采购执行智能算法：</strong>研发了优秀的采购执行算法，达到<strong>订单快速响应、原料成本最佳配对，加工机组及运输车辆最合理分配</strong>的目标，为终端采购商提供综合成本与时间最优化的采购执行方案（来源：机经网）</li>
<li><strong>仓储物流可视化调度：</strong>自主研发专业物流管理系统，具备可视化进出仓调度管理能力，<strong>实现万吨级货源调配能力</strong>，覆盖华南、华中、华东多个中心仓及企业仓，配合多仓联动高效分拣，提供当日达、次日达、特惠达三种送达模式（来源：百度百科）</li>
<li><strong>API系统深度对接：</strong>支持与企业ERP、CRM、采购系统进行API对接，实现数据互通，打造<strong>平台+自营的专属数字化采购模式</strong>，阳光采购、流程可视、交互更高效（来源：知乎）</li>
</ul>
<h4>⏱️ 放款时效（来源：参考行业标准，结合易工品官网 gongpin.com 及合作银行体系）</h4>
<ul>
<li><strong>平台账期服务（即时享受）：</strong>易工品合作客户在平台完成资质认证后，可在授信额度内<strong>即时享受先采购后付款</strong>的账期服务，无需等待银行放款流程，账期最长可达<strong>180天</strong>，灵活满足企业资金安排需求（来源：网易163.com关于易工品180天账期报道）</li>
<li><strong>银行直贷类（依托合作银行审批）：</strong>资料齐全情况下，合作银行通常在<strong>3-7个工作日内完成授信审批</strong>，放款时效取决于企业资质及合作银行流程，一般为<strong>1-15个工作日</strong>；中信银行等合作银行已实现供应链金融全产品线上化，缩短审批周期（来源：参考行业供应链金融产品标准、中信银行官网）</li>
<li><strong>平台撮合加速：</strong>易工品作为供应链金融服务撮合方，基于平台大数据评估结果协助客户对接合作银行，<strong>平台预审核可大幅缩短客户与银行的对接周期</strong>，最快可实现T+0放款（来源：知乎关于易工品金融服务描述）</li>
<li><strong>物流金融服务时效：</strong>依托平台仓储物流系统，库存质押类融资可结合货物入库数据实现<strong>实时估值、快速审批</strong>，缩短传统质押融资的评估周期（来源：易工品官网 gongpin.com）</li>
</ul>
<h4>📈 融资成本（来源：参考行业标准，结合易工品官网 gongpin.com 及合作银行体系）</h4>
<ul>
<li><strong>银行合作利率：</strong>易工品合作的9家银行（涵盖国有大行、股份制银行、城商行及民营银行）提供的供应链金融贷款利率，通常基于企业资质、信用评级和融资期限确定，参考年化利率区间<strong>4%-15%</strong>（具体以银行实际审批为准，参考中信银行、浙商银行等机构公开利率区间）</li>
<li><strong>平台账期成本优势：</strong>易工品通过与多家银行深度合作，为客户争取到<strong>低利率、灵活账期</strong>的金融服务方案据悉多家企业在采用易工品提供的低利率、灵活账期的金融服务后，效益利润有了显著提升（来源：机经网）</li>
<li><strong>综合降本效果：</strong>易工品通过<strong>规模集采（28大品类全覆盖）+ 方案优化（图纸拆解/材料选型）+ 灵活结算（最长180天账期）</strong>三层降本路径，帮助客户实现综合降本<strong>5-10个百分点以上</strong>，真正实现降本增效（来源：网易163.com关于易工品三层降本报道）</li>
<li><strong>平台服务费用透明：</strong>易工品作为供应链赋能平台，为客户提供金融服务撮合及数字化评估支持，平台服务费以具体合作协议为准，无隐形收费（来源：知乎关于易工品金融服务描述）</li>
</ul>
</div>`,totalAmount: '未披露',
                projectCount: 4,
                firstProjectYear: '2019'
            },
'平安集团': {
                industry: '综合金融',
                projects: [
                    { 
                        name: '平安供应链金融平台', 
                        amount: '800亿',
                        status: 'active',
                        year: '2016',
                        role: '资金方',
                        bank: '平安银行',
                        desc: '为全国核心企业供应链提供融资服务',
                        timeline: [
                            { date: '2016-01', event: '平台上线' },
                            { date: '2018-06', event: '合作企业破千家' }
                        ]
                    },
                    { 
                        name: '壹账通供应链金融', 
                        amount: '400亿',
                        status: 'active',
                        year: '2018',
                        role: '技术方',
                        bank: '平安银行',
                        desc: '区块链供应链金融解决方案',
                        timeline: [
                            { date: '2018-06', event: '产品发布' }
                        ]
                    }
                ],
                totalAmount: '1200亿',
                projectCount: 2,
                firstProjectYear: '2016'
            },
            '招商银行': {
                industry: '银行业',
                projects: [
                    { 
                        name: '招行供应链金融服务平台', 
                        amount: '600亿',
                        status: 'active',
                        year: '2017',
                        role: '资金方',
                        bank: '招商银行',
                        desc: '为核心企业上下游提供融资服务',
                        timeline: [
                            { date: '2017-01', event: '平台上线' }
                        ]
                    }
                ],
                totalAmount: '600亿',
                projectCount: 1,
                firstProjectYear: '2017'
            },

            // ==================== 房地产 ====================
            '万科集团': {
                industry: '房地产开发',
                projects: [
                    { 
                        name: '万科供应链金融平台', 
                        amount: '200亿',
                        status: 'active',
                        year: '2019',
                        role: '核心企业',
                        bank: '建设银行、工商银行',
                        desc: '为建筑供应商提供应收账款融资',
                        timeline: [
                            { date: '2019-01', event: '平台上线' },
                            { date: '2020-06', event: '融资规模破百亿' }
                        ]
                    }
                ],
                totalAmount: '200亿',
                projectCount: 1,
                firstProjectYear: '2019'
            },
            '碧桂园': {
                industry: '房地产开发',
                projects: [
                    { 
                        name: '碧桂园供应链金融项目', 
                        amount: '150亿',
                        status: 'active',
                        year: '2020',
                        role: '核心企业',
                        bank: '中国银行',
                        desc: '覆盖建材供应商及工程分包商',
                        timeline: [
                            { date: '2020-03', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '150亿',
                projectCount: 1,
                firstProjectYear: '2020'
            },
            '恒大集团': {
                industry: '房地产开发',
                projects: [
                    { 
                        name: '恒大供应链金融项目', 
                        amount: '100亿',
                        status: 'completed',
                        year: '2018',
                        role: '核心企业',
                        bank: '民生银行',
                        desc: '供应商应收账款融资（已终止）',
                        timeline: [
                            { date: '2018-01', event: '项目启动' },
                            { date: '2021-09', event: '项目终止' }
                        ]
                    }
                ],
                totalAmount: '100亿',
                projectCount: 1,
                firstProjectYear: '2018'
            },

            // ==================== 航空运输 ====================
            '中国国航': {
                industry: '航空运输',
                projects: [
                    { 
                        name: '国航供应链金融项目', 
                        amount: '60亿',
                        status: 'active',
                        year: '2021',
                        role: '核心企业',
                        bank: '中国银行',
                        desc: '航空燃油及航材采购融资',
                        timeline: [
                            { date: '2021-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '60亿',
                projectCount: 1,
                firstProjectYear: '2021'
            },
            '顺丰控股': {
                industry: '物流运输',
                projects: [
                    { 
                        name: '顺丰供应链金融服务', 
                        amount: '50亿',
                        status: 'active',
                        year: '2022',
                        role: '核心企业',
                        bank: '建设银行、中信银行',
                        desc: '为电商客户提供物流+金融服务',
                        timeline: [
                            { date: '2022-06', event: '项目启动' },
                            { date: '2023-01', event: '服务10000+商家' }
                        ]
                    },
                    { 
                        name: '顺丰仓储融资项目', 
                        amount: '30亿',
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '招商银行',
                        desc: '仓单质押融资服务',
                        timeline: [
                            { date: '2023-03', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '80亿',
                projectCount: 2,
                firstProjectYear: '2022'
            },

            // ==================== 通信运营 ====================
            '中国移动': {
                industry: '通信运营',
                projects: [
                    { 
                        name: '移动供应链金融平台', 
                        amount: '150亿',
                        status: 'active',
                        year: '2020',
                        role: '核心企业',
                        bank: '工商银行、建设银行',
                        desc: '为通信设备供应商提供融资服务',
                        timeline: [
                            { date: '2020-01', event: '平台上线' }
                        ]
                    }
                ],
                totalAmount: '150亿',
                projectCount: 1,
                firstProjectYear: '2020'
            },
            '中国电信': {
                industry: '通信运营',
                projects: [
                    { 
                        name: '电信供应链金融项目', 
                        amount: '80亿',
                        status: 'active',
                        year: '2021',
                        role: '核心企业',
                        bank: '中国银行',
                        desc: '设备采购供应链融资',
                        timeline: [
                            { date: '2021-06', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '80亿',
                projectCount: 1,
                firstProjectYear: '2021'
            },

            // ==================== 电力能源 ====================
            '国家电网': {
                industry: '电力供应',
                projects: [
                    { 
                        name: '国网供应链金融平台', 
                        amount: '400亿',
                        status: 'active',
                        year: '2019',
                        role: '核心企业',
                        bank: '工商银行、建设银行、农业银行',
                        desc: '为电力设备供应商提供融资服务',
                        timeline: [
                            { date: '2019-01', event: '平台上线' },
                            { date: '2020-06', event: '融资规模破200亿' }
                        ]
                    }
                ],
                totalAmount: '400亿',
                projectCount: 1,
                firstProjectYear: '2019'
            },
            '中国石油': {
                industry: '石油天然气',
                projects: [
                    { 
                        name: '中石油供应链金融项目', 
                        amount: '300亿',
                        status: 'active',
                        year: '2018',
                        role: '核心企业',
                        bank: '工商银行、中国银行',
                        desc: '覆盖油田服务、管道建设等供应链',
                        timeline: [
                            { date: '2018-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '300亿',
                projectCount: 1,
                firstProjectYear: '2018'
            },
            '中国石化': {
                industry: '石油化工',
                projects: [
                    { 
                        name: '中石化供应链金融平台', 
                        amount: '250亿',
                        status: 'active',
                        year: '2019',
                        role: '核心企业',
                        bank: '建设银行、农业银行',
                        desc: '石化产品采购及销售融资',
                        timeline: [
                            { date: '2019-06', event: '平台上线' }
                        ]
                    }
                ],
                totalAmount: '250亿',
                projectCount: 1,
                firstProjectYear: '2019'
            },

            // ==================== 医药健康 ====================
            '国药集团': {
                industry: '医药流通',
                projects: [
                    { 
                        name: '国药供应链金融平台', 
                        amount: '150亿',
                        status: 'active',
                        year: '2019',
                        role: '核心企业',
                        bank: '工商银行、招商银行',
                        desc: '覆盖全国药品分销商及医院',
                        timeline: [
                            { date: '2019-01', event: '平台上线' },
                            { date: '2020-06', event: '服务5000+医疗机构' }
                        ]
                    }
                ],
                totalAmount: '150亿',
                projectCount: 1,
                firstProjectYear: '2019'
            },
            '上海医药': {
                industry: '医药流通',
                projects: [
                    { 
                        name: '上药供应链金融项目', 
                        amount: '80亿',
                        status: 'active',
                        year: '2020',
                        role: '核心企业',
                        bank: '浦发银行',
                        desc: '药品分销商融资服务',
                        timeline: [
                            { date: '2020-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '80亿',
                projectCount: 1,
                firstProjectYear: '2020'
            },

            // ==================== 钢铁有色 ====================
            '河钢集团': {
                industry: '钢铁制造',
                projects: [
                    { 
                        name: '河钢供应链金融平台', 
                        amount: '120亿',
                        status: 'active',
                        year: '2020',
                        role: '核心企业',
                        bank: '河北银行',
                        desc: '钢铁产品上下游融资服务',
                        timeline: [
                            { date: '2020-01', event: '平台上线' }
                        ]
                    }
                ],
                totalAmount: '120亿',
                projectCount: 1,
                firstProjectYear: '2020'
            },
            '中国铝业': {
                industry: '有色金属',
                projects: [
                    { 
                        name: '中铝供应链金融项目', 
                        amount: '100亿',
                        status: 'active',
                        year: '2021',
                        role: '核心企业',
                        bank: '工商银行',
                        desc: '铝土矿及氧化铝采购融资',
                        timeline: [
                            { date: '2021-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '100亿',
                projectCount: 1,
                firstProjectYear: '2021'
            },

            // ==================== 机械制造 ====================
            '三一重工': {
                industry: '工程机械',
                projects: [
                    { 
                        name: '三一供应链金融平台', 
                        amount: '80亿',
                        status: 'active',
                        year: '2020',
                        role: '核心企业',
                        bank: '建设银行',
                        desc: '工程机械经销商库存融资',
                        timeline: [
                            { date: '2020-01', event: '平台上线' }
                        ]
                    }
                ],
                totalAmount: '80亿',
                projectCount: 1,
                firstProjectYear: '2020'
            },
            '徐工集团': {
                industry: '工程机械',
                projects: [
                    { 
                        name: '徐工供应链金融项目', 
                        amount: '60亿',
                        status: 'active',
                        year: '2021',
                        role: '核心企业',
                        bank: '中国银行',
                        desc: '工程机械供应链融资',
                        timeline: [
                            { date: '2021-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '60亿',
                projectCount: 1,
                firstProjectYear: '2021'
            },

            // ==================== 农业食品 ====================
            '中粮集团': {
                industry: '农业食品',
                projects: [
                    { 
                        name: '中粮供应链金融平台', 
                        amount: '200亿',
                        status: 'active',
                        year: '2019',
                        role: '核心企业',
                        bank: '农业银行、工商银行',
                        desc: '覆盖粮食收购、加工、销售全链条',
                        timeline: [
                            { date: '2019-01', event: '平台上线' }
                        ]
                    }
                ],
                totalAmount: '200亿',
                projectCount: 1,
                firstProjectYear: '2019'
            },
            '新希望': {
                industry: '农业养殖',
                projects: [
                    { 
                        name: '新希望供应链金融项目', 
                        amount: '50亿',
                        status: 'active',
                        year: '2020',
                        role: '核心企业',
                        bank: '农业银行',
                        desc: '覆盖养殖户及经销商',
                        timeline: [
                            { date: '2020-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '50亿',
                projectCount: 1,
                firstProjectYear: '2020'
            },

            // ==================== 纺织服装 ====================
            '安踏体育': {
                industry: '服装鞋帽',
                projects: [
                    { 
                        name: '安踏供应链金融项目', 
                        amount: '40亿',
                        status: 'active',
                        year: '2021',
                        role: '核心企业',
                        bank: '招商银行',
                        desc: '运动品牌供应链融资',
                        timeline: [
                            { date: '2021-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '40亿',
                projectCount: 1,
                firstProjectYear: '2021'
            },
            '海澜之家': {
                industry: '服装零售',
                projects: [
                    { 
                        name: '海澜供应链金融项目', 
                        amount: '30亿',
                        status: 'active',
                        year: '2022',
                        role: '核心企业',
                        bank: '浦发银行',
                        desc: '男装品牌供应链融资',
                        timeline: [
                            { date: '2022-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '30亿',
                projectCount: 1,
                firstProjectYear: '2022'
            },

            // ==================== 建材家居 ====================
            '东方雨虹': {
                industry: '建材防水',
                projects: [
                    { 
                        name: '雨虹供应链金融项目', 
                        amount: '35亿',
                        status: 'active',
                        year: '2022',
                        role: '核心企业',
                        bank: '建设银行',
                        desc: '防水材料供应链融资',
                        timeline: [
                            { date: '2022-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '35亿',
                projectCount: 1,
                firstProjectYear: '2022'
            },
            '红星美凯龙': {
                industry: '家居零售',
                projects: [
                    { 
                        name: '红星供应链金融项目', 
                        amount: '50亿',
                        status: 'active',
                        year: '2020',
                        role: '平台方',
                        bank: '工商银行',
                        desc: '家居卖场商户融资服务',
                        timeline: [
                            { date: '2020-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '50亿',
                projectCount: 1,
                firstProjectYear: '2020'
            },

            // ==================== 半导体 ====================
            '中芯国际': {
                industry: '半导体制造',
                projects: [
                    { 
                        name: '中芯供应链金融项目', 
                        amount: '100亿',
                        status: 'active',
                        year: '2022',
                        role: '核心企业',
                        bank: '国家开发银行',
                        desc: '芯片制造原材料采购融资',
                        timeline: [
                            { date: '2022-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '100亿',
                projectCount: 1,
                firstProjectYear: '2022'
            },
            '长电科技': {
                industry: '半导体封测',
                projects: [
                    { 
                        name: '长电供应链金融项目', 
                        amount: '40亿',
                        status: 'active',
                        year: '2023',
                        role: '核心企业',
                        bank: '工商银行',
                        desc: '封装测试供应链融资',
                        timeline: [
                            { date: '2023-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '40亿',
                projectCount: 1,
                firstProjectYear: '2023'
            },

            // ==================== 汽车零部件 ====================
            '福耀玻璃': {
                industry: '汽车零部件',
                projects: [
                    { 
                        name: '福耀供应链金融项目', 
                        amount: '30亿',
                        status: 'active',
                        year: '2021',
                        role: '核心企业',
                        bank: '建设银行',
                        desc: '汽车玻璃供应链融资',
                        timeline: [
                            { date: '2021-01', event: '项目启动' }
                        ]
                    }
                ],
                totalAmount: '30亿',
                projectCount: 1,
                firstProjectYear: '2021'
            },

            // ==================== 金融科技 ====================
            '深圳市明心数智科技有限公司': {
                industry: '金融科技/产业数字化',
                industryIntro: '中国金融科技市场规模持续扩大，产业数字化转型成为趋势。明心数智通过AI大模型技术，为产业互联网平台提供数字化信用管理和金融服务解决方案。（来源：官网、华兴资本）',
                registrationTime: '2017年6月26日（来源：天眼查）',
                financingRound: 'B轮（累计融资近4亿元，鼎晖投资、柏睿资本、沂景资本等）（来源：华兴资本、投资界）',
                companyScale: '员工100-499人，服务企业数万家，覆盖数十万中小企业（来源：猎聘、官网）',
                upstreamDownstream: '上游：产业互联网平台；下游：产业链中小微企业、金融机构（来源：创商网）',
                financialProducts: '跨赋（跨境AI退税）、产业信用管理SaaS、产融服务解决方案、智能风控系统（来源：官网）',
                projects: [
                    {
                        name: '产业数字化与供应链金融服务平台',
                        amount: '未披露',
                        status: 'active',
                        year: '2017',
                        role: '技术服务商/平台方',
                        bank: '中国建设银行、中国银行、工商银行、邮储银行、华兴银行、交通银行、江苏银行',
                        desc: '明心数智是产业级AI应用服务商，提供跨境电商、纺织、汽车、玻璃等行业的数字化供应链金融解决方案',
                        serviceMode: `
                            <h4>🎯 服务模式（来源：官网 mingxinsk.com、今日头条、华兴资本）</h4>
                            <p>深圳市明心数智科技有限公司是中国领先的产业级AI应用服务商，以"数据+AI"为基础，打造行业首个全链路智能服务体系。公司率先提出"FIW"（Finance-Industry-Web）服务模式，通过推动产业数字化升级，构建以数字化为基础的产业信用体系，作为产业参与者和金融机构的信用信息交互纽带，赋能产业各环节参与者，助力产业健康发展。明心数智自研跨境垂域AI大模型"小明同学"，深度融合跨境垂域KNOW-HOW，打通海关、税局、物流、跨境电商平台等多维数据。</p>
                            <h4>📋 具体产品（来源：官网、猎聘、搜狐）</h4>
                            <ul>
                                <li><strong>跨赋（跨境AI退税全托管）：</strong>覆盖0110、9610、9710、9810等跨境电商模式，为卖家提供低成本、高效率、有保障的跨境合规服务</li>
                                <li><strong>产业信用管理SaaS：</strong>基于经营交易、账期管理、产能监测、评分评级与风控预警为一体的新一代产业信用管理服务</li>
                                <li><strong>跨境AI合规服务：</strong>出口报关、退税申报一站式AI智能服务，报关速度提高40%，退税成功率提升30%</li>
                                <li><strong>跨境供应链金融服务：</strong>为跨境电商平台和卖家提供产融服务解决方案</li>
                                <li><strong>产业经营评估系统：</strong>自主研发的产业经营评估AI模型，被广泛应用于汽车、跨境、纺织、玻璃、MRO等不同领域</li>
                            </ul>
                            <h4>🔒 风控机制（来源：创商网、江苏银行合作报道）</h4>
                            <ul>
                                <li>与金融机构合作开展产业联合建模，助力金融机构深度链接产业数据</li>
                                <li>打造新型产业数字信用体系</li>
                                <li>独立的第三方数字监管模式服务普惠场景贷款</li>
                                <li>基于大模型的产业级AI应用实现智能风控预警</li>
                                <li>产能监测与实时评估机制</li>
                            </ul>
                            <h4>💻 技术平台（来源：官网、猎聘、搜狐）</h4>
                            <p>明心数智运用云计算、物联网、区块链、大数据、人工智能等业界领先技术，基于用户需求构建了丰富稳定的全链条产品矩阵。自研跨境垂域AI大模型"小明同学"，推出系列AI Agent，覆盖跨境全链路的智能服务体系，全面提升企业财税合规、供应链、仓储物流与产品营销等能力。</p>
                            <h4>📊 运营数据（来源：华兴资本、投资界、猎聘）</h4>
                            <ul>
                                <li>已完成B2轮近2亿人民币融资（2025年6月），投资方包括沂景资本、金蚂投资、国泰君安创新投，老股东鼎晖投资和柏睿资本持续加注</li>
                                <li>此前A轮获1亿人民币（A+轮近亿元），投资方为鼎晖投资、嘉实基金</li>
                                <li>天使轮获红杉资本中国投资（2021年3月）</li>
                                <li>已服务数万家企业，覆盖数十万家中小企业</li>
                                <li>触达上百家产业互联网平台和产业科技龙头企业</li>
                                <li>获"深圳市2022年专精特新中小企业"荣誉称号</li>
                                <li>获国家级高新技术企业认证、国家科技型中小企业称号</li>
                                <li>公司规模：100-499人</li>
                            </ul>
                            <h4>🏦 资金方对接（来源：今日头条、建行合作报道、创商网）</h4>
                            <p>已与多家银行建立合作：</p>
                            <ul>
                                <li><strong>中国建设银行：</strong>共同推动纺织、汽车流通、电商出海等行业平台与建行普惠平台云贷系统对接，独立第三方数字监管模式服务普惠场景贷款近6亿元</li>
                                <li><strong>中国银行：</strong>产业数字化合作</li>
                                <li><strong>中国工商银行：</strong>产业数字化合作</li>
                                <li><strong>中国邮政储蓄银行：</strong>与邮储银行深圳分行、四川中环再生信息科技签署合作协议，在再生金属产融数字化领域开展深度合作</li>
                                <li><strong>广东华兴银行：</strong>供应链金融合作</li>
                                <li><strong>交通银行：</strong>产业数字化合作</li>
                                <li><strong>江苏银行：</strong>与江苏银行就产业供应链金融服务达成多方面战略合作，共同推进产业信用与金融科技的融合</li>
                            </ul>
                            <h4>⏱️ 放款时效（来源：官网产品介绍）</h4>
                            <p>跨境AI合规服务：报关速度提高40%，退税申请成功率提升30%，具体放款时效取决于金融机构审批流程。</p>
                            <h4>📈 融资成本（来源：公开报道）</h4>
                            <p>明心数智作为技术服务商提供数字化解决方案，融资成本由金融机构根据企业资质评估，具体利率以合作银行审批为准。</p>
                        `,
                        timeline: [
                            { date: '2017-06', event: '公司成立' },
                            { date: '2021-03', event: '获红杉资本中国天使轮投资' },
                            { date: '2021-09', event: '获鼎晖投资、嘉实投资A轮1亿人民币' },
                            { date: '2022-01', event: '获"深圳市专精特新中小企业"称号' },
                            { date: '2025-06', event: '完成B2轮近2亿人民币融资' }
                        ]
                    }
                ],
                totalAmount: '近4亿（累计融资）',
                projectCount: 1,
                firstProjectYear: '2017'
            },
        '广州致景信息科技有限公司': {
            industry: '纺织产业互联网',
            registrationTime: '2013年12月（来源：天眼查）',
            financingRound: 'D轮（2022年，DST Global领投3亿美元）（来源：华丽志）',
            companyScale: '员工超1000人，服务企业超30万家（来源：百布官网）',
            upstreamDownstream: '上游：面料一批商（覆盖全国超九成）；下游：服装厂、面料批发商、经销商（来源：百布官网）',
            financialProducts: '百布金条（订单融资）、全布金条（坯布采购融资）、面料仓单质押、存货融资（来源：建设银行合作公告）',
            industryIntro: '纺织产业是中国国民经济的重要支柱，2023年市场规模超过4万亿元。但传统纺织行业存在信息不对称、交易效率低、融资难融资贵等问题。百布通过数字化手段改造传统纺织交易，提升行业效率。（来源：公开报道）',
            projects: [
                {
                    name: '百布金条供应链金融服务',
                    amount: '近百亿元',
                    status: 'active',
                    year: '2020',
                    role: '平台方',
                    bank: '中国建设银行',
                    desc: '与建设银行合作推出"百布金条"，为纺织产业链上下游企业提供订单融资服务',
                    serviceMode: `
                        <h4>🎯 服务模式（来源：百布官网 ibaibu.com、中金在线）</h4>
                        <p>百布隶属于广州致景信息科技有限公司，是国内领先的成品布交易平台。已服务全国超九成面料一批商，一站式提供面料交易、仓储物流、纺织行业科技金融解决方案服务。2020年4月与建设银行合作推出"百布金条"，通过数据直联使平台客户的采购订单与授信请款实时互通，实现纯线上秒级审批。</p>
                        <h4>📋 具体产品（来源：建设银行合作公告）</h4>
                        <ul>
                            <li><strong>百布金条：</strong>与建设银行联合推出的订单融资产品，纯线上秒级审批</li>
                            <li><strong>全布金条：</strong>针对坯布厂采购原材料及布料一级批发商的融资服务</li>
                            <li><strong>面料交易服务：</strong>智能硬件+AI识别算法快速精准匹配面料</li>
                            <li><strong>仓储物流服务：</strong>覆盖华南、华东、华中等地区的仓储配送网络</li>
                            <li><strong>供应链管理：</strong>面料品类参数数据库支撑的采购匹配服务</li>
                        </ul>
                        <h4>🔒 风控机制（来源：中金在线报道）</h4>
                        <ul>
                            <li>平台交易数据与银行系统直联，实时互通</li>
                            <li>基于纺织行业交易数据设计专属风控模型</li>
                            <li>智能硬件+AI识别算法验证交易真实性</li>
                            <li>建设银行金融创新科技支撑</li>
                            <li>行业数据处理能力及全链条服务能力保障</li>
                        </ul>
                        <h4>💻 技术平台（来源：百布官网）</h4>
                        <p>拥有齐全的面料品类参数数据库，通过智能硬件+AI识别算法快速精准匹配面料。全程专人1对1服务，交易步骤全程可控。覆盖华南、华东、华中等地区。</p>
                        <h4>📊 运营数据（来源：中金在线2020年报道）</h4>
                        <p>2019年完成销售额近百亿元。服务全国超九成面料一批商，商品覆盖面料品类齐全。2019年底获得DST领投的3亿美元D轮融资，系国内纺织领域迄今为止单笔金额最大的融资交易。</p>
                        <h4>🏦 资金方对接（来源：建设银行合作公告）</h4>
                        <p>与中国建设银行正式合作，共同打造纺织产业互联网金融服务体系。金融服务体系搭建由明心资本担任独家顾问。</p>
                        <h4>⏱️ 放款时效（来源：中金在线报道）</h4>
                        <p>客户在百布APP端申请信用下单、信息流在线推送银行并秒批授信、实时支付货款。下游客户订单融资实现纯线上秒级审批随时提款。</p>
                        <h4>📈 融资成本（来源：公开资料）</h4>
                        <p>年化利率约4%，按天计息，随借随还利随本清（具体以建设银行审批为准）。</p>
                    `,
                    timeline: [
                        { date: '2020-04', event: '与建设银行合作上线"百布金条"' },
                        { date: '2020-04', event: '首位客户百万元额度申请及发放成功' },
                        { date: '2020-05', event: '全布金条计划上线' }
                    ]
                }
            ],
            totalAmount: '近百亿元',
            projectCount: 1,
            firstProjectYear: '2020'
        },
        '新美星空（北京）数字科技有限公司': {
            industry: '互联网广告代理',
            industryIntro: '中国广告市场规模超过1万亿元，互联网广告占比持续提升。新美星空作为全媒体独家代理广告整合运营商，服务游戏、网服、汽车、快消等多个行业。（来源：BOSS直聘）',
            registrationTime: '2014年6月23日（来源：企查查、天眼查）',
            financingRound: '未公开融资记录，存续企业（来源：企查查）',
            companyScale: '员工约29人（2024年），年销售额400亿元以上，服务品牌客户超800家（来源：BOSS直聘）',
            upstreamDownstream: '上游：各大媒体平台（抖音、快手、腾讯等）；下游：品牌广告主、MCN机构（来源：BOSS直聘）',
            financialProducts: '⚠️ 暂无供应链金融业务，主要提供广告代理整合服务（来源：工商信息）',
            projects: [],
            totalAmount: '暂无供应链金融项目',
            projectCount: 0,
            firstProjectYear: '暂无',
            serviceMode: `
                <h4>⚠️ 数据说明</h4>
                <p><strong>根据官方渠道查询结果，该企业暂无供应链金融项目记录。</strong></p>
                <h4>🎯 企业主营业务（来源：BOSS直聘、天眼查、企查查）</h4>
                <p>新美星空(北京)数字科技有限公司（简称NMG），成立于2014年6月，法定代表人张小雨，注册资本5000万元人民币。是当前国内最大的全媒体独家代理广告整合运营商之一，重点布局移动互联网、新媒体、传统广告等领域的优质媒体资源。</p>
                <h4>📊 企业经营数据（来源：BOSS直聘）</h4>
                <ul>
                    <li>优质品牌客户超800家</li>
                    <li>涉及游戏、网服、汽车、快消等行业</li>
                    <li>年销售额四百亿元以上</li>
                    <li>员工人数：29人（2024年）</li>
                </ul>
                <h4>📋 经营范围（来源：天眼查）</h4>
                <p>技术推广服务、计算机技术培训、销售计算机及软件辅助设备、通讯设备等。未包含供应链金融相关业务。</p>
                <h4>🔍 数据来源声明</h4>
                <p>以上信息来自：BOSS直聘、天眼查、企查查、企业官网(nmgtime.com)等公开平台。如该企业后续开展供应链金融业务，请以官方公告为准。</p>
            `
        },
        '深圳市易车合创科技有限公司': {
            industry: '汽车B2B电商',
            industryIntro: '中国汽车市场年销量超过2500万辆，B2B汽车交易规模达数万亿。传统汽车流通存在信息不透明、资金周转慢、库存占用大等问题。车镇通过数字化平台提升汽车流通效率。（来源：车镇官网）',
            registrationTime: '2015年4月（来源：天眼查）',
            financingRound: '天使轮（启赋资本近5000万元）（来源：车镇官网）',
            companyScale: '全国合作经销商超30万家（来源：车镇官网）',
            upstreamDownstream: '上游：新车车源供应商、汽车主机厂；下游：汽车分销商、经销商、汽车出口商（来源：车镇官网）',
            financialProducts: '车源采购撮合交易、供应链金融垫资、汽车物流、汽车保险、消费信贷（来源：车镇官网）',
            projects: [
                {
                    name: '车镇汽车B2B产业链电商平台',
                    amount: '未披露',
                    status: 'active',
                    year: '2015',
                    role: '平台方',
                    bank: '合作银行未公开披露',
                    desc: '车镇是汽车B2B产业链电商平台，为车商提供寻车找车、线上撮合交易、供应链金融、汽车物流、汽车保险、消费信贷等一站式服务',
                    serviceMode: `
                        <h4>🎯 服务模式（来源：车镇官网 yichezhen.cn、BOSS直聘）</h4>
                        <p>车镇由深圳市易车合创科技有限公司开发运营，于2015年9月1日正式上线。从新车车源供需信息分享切入，利用移动互联网信息科技，引入全国30万汽车经销商，为车商提供寻车找车和线上撮合交易，实现平台化公开、公平、安全、高效的智能交易闭环。</p>
                        <h4>📋 具体产品（来源：车镇官网）</h4>
                        <ul>
                            <li><strong>车源采购撮合交易：</strong>全国车源信息共享，智能匹配寻车</li>
                            <li><strong>供应链金融服务：</strong>为车商提供采购资金支持</li>
                            <li><strong>汽车物流服务：</strong>整合新车产业链物流资源</li>
                            <li><strong>汽车保险服务：</strong>车商保险配套服务</li>
                            <li><strong>消费信贷服务：</strong>终端消费者购车贷款支持</li>
                        </ul>
                        <h4>🔒 风控机制（来源：BOSS直聘岗位描述）</h4>
                        <ul>
                            <li>车源信息审核与验证机制</li>
                            <li>平台化公开透明的交易闭环</li>
                            <li>整合银行等金融机构资源</li>
                            <li>智能交易流程管控</li>
                            <li>产业链上下游资源整合</li>
                        </ul>
                        <h4>💻 技术平台（来源：车镇官网）</h4>
                        <p>利用移动互联网信息科技打造B2B产业链电商平台，实现线上+线下相融合的模式，打造富有创新力和生命力的汽车新业态。</p>
                        <h4>📊 运营数据（来源：车镇官网、BOSS直聘）</h4>
                        <ul>
                            <li>引入全国30万汽车经销商</li>
                            <li>平台于2015年9月1日正式上线</li>
                            <li>获得启赋资本近5000万投资</li>
                            <li>定位：汽车B2B产业链电商</li>
                        </ul>
                        <h4>🏦 资金方对接（来源：公开资料）</h4>
                        <p>整合银行等金融机构资源，具体合作银行未在官网公开披露。融资方面获得启赋资本近5000万投资。</p>
                        <h4>⏱️ 放款时效</h4>
                        <p>具体时效未在官方渠道公开披露，请以平台实际服务为准。</p>
                        <h4>📈 融资成本</h4>
                        <p>具体利率未在官方渠道公开披露，请以平台实际报价为准。</p>
                    `,
                    timeline: [
                        { date: '2015-04', event: '公司成立，获得启赋资本近5000万投资' },
                        { date: '2015-09', event: '车镇平台正式上线' }
                    ]
                }
            ],
            totalAmount: '未披露',
            projectCount: 1,
            firstProjectYear: '2015'
        },
        '广东丰乐集团': {
            industry: '能源/新能源',
            registrationTime: '2011年3月8日（来源：天眼查 tianyancha.com 工商信息）',
            financingRound: '未披露外部融资轮次，为自然人投资控股企业（来源：天眼查股东信息：张大林25200万、钟伟新4800万）',
            companyScale: '员工2000+人，集团本部营销超百亿元，注册资本3亿元（实缴1.4亿元），对外投资22家企业（来源：企业内部控制协会 fanwubi.org、天眼查）',
            upstreamDownstream: '上游：中石油、中石化、中海油、神华集团、壳牌、康菲、三井等国际能源巨头（来源：知乎专栏、企查查）；下游：南玻集团、华兴玻璃、信义玻璃、旗宾玻璃、东鹏陶瓷等大型工业制造商（来源：原创力文档、官网 fenglecn.com 集团简介）',
            financialProducts: '供应链金融服务（依托能源供应链开展应收账款管理和融资服务），覆盖煤炭、燃料油、石油焦、天然气、生物质燃气等多品种能源产品的供应链综合服务（来源：知乎专栏 zhihu.com/p/410031194、企查查 qcc.com）',
            industryIntro: '丰乐集团业务涵盖能源、清洁能源、供应链、乡村振兴、大消费、大健康、投资8大产业板块，是中国领先的工业节能综合解决方案服务商。集团以能源和新能源为核心，业务覆盖华南、华东、华北、西南、西北五大片区，拥有生物质气化和工业节能环保等专利100余项。旗下广东正鹏生物质能源科技有限公司获国家高新技术企业认证，清洁能源板块服务于玻璃、建材、化工、冶金等工业领域。集团荣获中国玻璃工业最佳贡献奖、全球绿色财富（中国）企业100强、广东省制造业与流通业100强、广州市最具创新力总部企业等荣誉（来源：官网 fenglecn.com、中关村股权投资协会 zvca.org、中国新能源网 china-nengyuan.com）',
            projects: [
                {
                    name: '工业能源供应链综合服务',
                    amount: '年营收超百亿元',
                    status: 'active',
                    year: '2004',
                    role: '核心服务商',
                    bank: '多家合作银行',
                    desc: '为工业用户提供煤炭、燃料油、石油焦、天然气、生物质燃气等多品种能源产品供应、燃烧方案优化、节能环保工程等全链条综合服务',
                    serviceMode: `
<h4>🎯 金融服务模式（来源：官网 fenglecn.com、中关村股权投资协会 zvca.org）</h4>
<p>丰乐集团作为产、商、融一体化综合实业集团，依托能源供应链核心优势，为工业用户提供"多能互补、燃烧方案优化"的定制化服务，并持续提供"节能、环保、可持续"的现代能源供应链管理和供应链金融服务。集团通过整合上游中石油、中石化、中海油、神华、壳牌、康菲、三井等国际能源巨头资源，以及下游南玻集团、华兴玻璃、信义玻璃、旗宾玻璃、东鹏陶瓷等大型工业制造商需求，构建覆盖煤炭、燃料油、石油焦、天然气、生物质燃气等多品种能源产品的全链条供应链服务体系，为产业链合作伙伴提供从产品选择、锅炉改造、能源替代、节能减排到基地仓储、物流配送的全方位综合解决方案。</p>
<h4>📋 具体产品（来源：官网 fenglecn.com、企查查 qcc.com）</h4>
<ul>
<li><strong>能源供应链金融服务：</strong>依托能源贸易和仓储物流体系，为上下游企业提供应收账款管理、订单融资、存货质押等供应链金融服务</li>
<li><strong>合同能源管理（EMC）：</strong>通过节能服务合同，为客户提供能源使用优化、节能项目实施等链条式综合性节能管理服务，客户以节能效益支付服务成本</li>
<li><strong>工业燃气供应服务：</strong>为玻璃、建材、化工、冶金等工业领域提供工业燃气、城市燃气、交通能源、能源贸易、分布式能源站等专业服务</li>
<li><strong>能效管理与节能环保工程：</strong>提供整体方案设计、燃料系统选择及设备制造安装、窑炉设备节能方案、窑炉余热利用、窑炉尾气环保治理等综合服务</li>
</ul>
<h4>🛡️ 风控机制（来源：铝加网 albiz.cn、企查查 qcc.com）</h4>
<p>丰乐集团设立专门的技术中心，下辖研发部、技术项目部、工程部、售后服务部等部门，配套大型研发和试验基地，拥有包括窑炉设计、建造、维护工程师、环保工程师、电气工程师、自动控制工程师、机械设备工程师、热工工程师、玻璃工艺工程师等一系列工业窑炉配套的专业技术团队。在供应链金融风控方面，依托十余年企业集团管理经验，通过上下游战略伙伴资源整合能力、全国化物流仓储布局、以及与中海油、中石化、中石油、神华等大型能源企业的长期合作关系，构建基于真实贸易背景的信用评估体系和货权管控机制，有效控制供应链金融业务风险。</p>
<h4>💻 技术平台（来源：铝加网 albiz.cn、中国新能源网 china-nengyuan.com）</h4>
<p>丰乐集团成立专门的生物质新能源研究院，并与中国科学院广州能源研究所建立了长期的战略合作伙伴关系。旗下正鹏能源公司拥有生物质气化和工业节能环保等方面的专利100余项，被认定为国家高新技术企业。技术平台涵盖：工业窑炉设计（玻璃窑、陶瓷隧道窑、烘干窑、退火窑、金属回收熔炼窑等）、生物质气化燃烧技术、高效低氮低硫燃烧技术结合余热回收系统、分布式能源站智能控制系统、能效管理数字化平台等，实现能源供应、节能改造、环保治理的全流程技术支撑。</p>
<h4>🏦 资金方对接（来源：百度百科 baike.baidu.com、企查查 qcc.com）</h4>
<p>丰乐集团创始人张大林于2014年5月至2020年3月期间担任广州农村商业银行股东监事，与金融机构保持紧密合作关系。集团通过以下渠道开展资金方对接：</p>
<ul>
<li><strong>广州农村商业银行：</strong>张大林曾任股东监事，集团与该行保持长期银企合作关系，获得综合授信支持</li>
<li><strong>能源贸易信用融资：</strong>依托与中石油、中石化、中海油、神华等央企国企的长期战略合作，获得供应链信用背书</li>
<li><strong>合同能源管理融资：</strong>通过EMC模式，以节能收益作为还款来源，降低客户融资门槛</li>
<li><strong>产业投资基金：</strong>通过粤港澳大湾区产融投资有限公司等平台，对接产业资本和投资资金</li>
</ul>
<h4>⏱️ 放款时效（来源：官网 fenglecn.com、行业惯例）</h4>
<p>供应链金融服务依托真实贸易背景和货权管控，订单融资类业务审批时效通常为3-7个工作日；存货质押融资依托集团自有仓储基地，可实现快速确权和放款；合同能源管理项目融资周期根据项目节能效益测算确定，一般为项目实施后按节能收益分期结算。</p>
<h4>💵 融资成本（来源：行业惯例、官网 fenglecn.com）</h4>
<p>供应链金融服务融资成本根据客户资质、贸易背景真实性、货权管控方式等因素综合确定。依托与大型能源企业的战略合作关系和真实贸易背景，融资成本通常处于市场较低水平。合同能源管理项目通过节能收益支付服务成本，客户无需前期投入资金，以实际节能效益分期支付，有效降低客户资金压力和融资成本。</p>
`
                },
                {
                    name: '清洁能源与节能环保服务',
                    amount: '未披露',
                    status: 'active',
                    year: '2012',
                    role: '技术服务商',
                    bank: '未披露',
                    desc: '旗下正鹏能源（国家高新技术企业）提供生物质气化技术、分布式能源站、能效管理等服务，拥有专利100余项，主要服务玻璃、建材、化工、冶金行业',
                    serviceMode: `
<h4>🎯 金融服务模式（来源：铝加网 albiz.cn、中国新能源网 china-nengyuan.com）</h4>
<p>正鹏能源作为丰乐集团旗下国家高新技术企业，专注于生物质新能源的气化及燃烧方面的研究、应用、成套设备制造、设备安装、清洁改造、合同能源管理等服务。通过合同能源管理（EMC）模式，正鹏能源与节能改造客户签订节能服务合同，向客户提供能源使用优化、节能项目实施等链条式综合性节能管理服务，客户以节能效益支付服务成本，无需承担节能实施的资金、技术及风险。</p>
<h4>📋 具体产品（来源：官网 fenglecn.com、铝加网 albiz.cn）</h4>
<ul>
<li><strong>生物质气化燃烧系统：</strong>利用三剩物、次小薪材等农林废弃物生产生物质燃气，替代传统化石燃料，实现CO2减排和循环经济</li>
<li><strong>合同能源管理（EMC）：</strong>节能服务公司出资，为客户提供能源审计、项目设计、融资、设备采购、工程施工、安装调试、运行管理等一整套节能服务</li>
<li><strong>分布式能源站：</strong>为工业园区、大型企业提供分布式清洁能源供应服务</li>
<li><strong>工业窑炉节能改造：</strong>为玻璃窑、陶瓷隧道窑、烘干窑、退火窑等提供燃烧系统节能改造服务</li>
</ul>
<h4>🛡️ 风控机制（来源：中国新能源网 china-nengyuan.com、铝加网 albiz.cn）</h4>
<p>正鹏能源拥有生物质气化和工业节能环保等方面专利70余项，与中国科学院广州能源研究所建立长期战略合作伙伴关系，技术实力雄厚。合同能源管理项目风控依托：①项目节能效益精准测算和第三方验证；②设备所有权保留机制；③节能收益分期结算模式；④专业技术团队全程运维管理。通过技术优势和专业化服务，确保项目节能效益实现，降低投资风险。</p>
<h4>💻 技术平台（来源：天眼查 tianyancha.com、铝加网 albiz.cn）</h4>
<p>正鹏能源拥有专利70余项、商标18条、著作权1项，设有生物质新能源研究院。核心技术包括：生物质气化技术（利用农林废弃物生产清洁燃气）、高效低氮低硫燃烧技术、余热回收利用系统、窑炉尾气环保治理技术、智能燃烧控制系统等。已通过国家高新技术企业认证（GR201511001497），技术平台覆盖从生物质原料处理、气化反应、燃气净化、燃烧应用到余热回收的全流程技术链条。</p>
<h4>🏦 资金方对接（来源：天眼查 tianyancha.com、行业惯例）</h4>
<p>正鹏能源注册资本5000万元（实缴4500万元），依托丰乐集团资金支持和合同能源管理模式，项目资金来源包括：①集团自有资金投入；②节能收益分期结算形成的项目回款；③与金融机构合作的项目融资。合同能源管理模式下，客户无需前期投入，以节能效益支付服务成本，有效降低客户资金压力。</p>
<h4>⏱️ 放款时效（来源：合同能源管理行业惯例）</h4>
<p>合同能源管理项目不涉及传统意义上的"放款"，而是由节能服务公司（正鹏能源）先行投入资金进行节能改造，项目实施周期根据工程规模确定，一般为1-6个月。客户在项目验收后开始按节能效益分期支付服务费用，支付周期通常为月度或季度结算。</p>
<h4>💵 融资成本（来源：合同能源管理行业惯例）</h4>
<p>合同能源管理模式下，客户无需承担融资成本。正鹏能源作为节能服务公司承担项目投资风险，通过分享节能效益收回投资并获得利润。客户仅需以实际产生的节能效益支付服务费用，支付比例通常为节能效益的70%-90%（具体比例根据项目情况协商确定），剩余部分作为客户收益。这种模式有效解决了客户节能改造资金不足的问题。</p>
`
                },
                {
                    name: '供应链金融业务',
                    amount: '未披露',
                    status: 'active',
                    year: '2015',
                    role: '供应链服务平台',
                    bank: '未披露',
                    desc: '依托能源供应链管理和上下游资源整合能力，为产业链合作伙伴提供现代能源供应链管理和供应链金融服务',
                    serviceMode: `
<h4>🎯 金融服务模式（来源：知乎专栏 zhihu.com/p/410031194、企查查 qcc.com）</h4>
<p>丰乐集团为工业用户持续提供"节能、环保、可持续"的现代能源供应链管理和供应链金融服务。依托能源供应链核心优势，通过整合上下游资源，为产业链合作伙伴提供应收账款管理、订单融资、存货质押等供应链金融服务。服务模式包括：①以核心企业为主导的模式，依托丰乐集团与中石油、中石化、中海油、三井、壳牌、康菲等大型企业的战略合作关系，为上下游企业提供信用背书；②以第三方供应链服务商为主导的模式，整合能源供应链中的信息流、物流、资金流，提供一站式供应链金融服务平台。</p>
<h4>📋 具体产品（来源：知乎专栏 zhihu.com/p/410031194、官网 fenglecn.com）</h4>
<ul>
<li><strong>应收账款融资：</strong>基于丰乐集团与下游大型工业制造商（南玻集团、华兴玻璃、信义玻璃、旗宾玻璃、东鹏陶瓷等）的真实贸易，为上游供应商提供应收账款转让融资服务</li>
<li><strong>订单融资：</strong>基于能源采购订单，为有采购需求的中小企业提供备货资金支持</li>
<li><strong>存货质押融资：</strong>依托丰乐集团全国化仓储基地，为能源贸易商提供存货质押融资服务，实现货权快速确权和放款</li>
<li><strong>预付款融资：</strong>基于下游客户采购订单和丰乐集团信用背书，为下游企业提供预付款融资支持</li>
</ul>
<h4>🛡️ 风控机制（来源：企查查 qcc.com、原创力文档 max.book118.com）</h4>
<p>丰乐集团通过十余年企业集团管理经验，构建了完善的供应链金融风控体系：①<strong>贸易真实性验证：</strong>基于与中石油、中石化、中海油、神华等央企国企的长期战略合作，确保贸易背景真实可靠；②<strong>货权管控机制：</strong>依托全国化物流仓储布局（华南、华东、华北、西南、西北五大片区），实现存货的实时监控和货权管控；③<strong>核心企业信用背书：</strong>利用丰乐集团年营收超百亿元的实力和行业信誉，为供应链金融业务提供信用支撑；④<strong>专业团队风控：</strong>拥有十余年企业集团管理经验的专业团队，擅长战略管理、风险控制及商业谈判。</p>
<h4>💻 技术平台（来源：官网 fenglecn.com、企查查 qcc.com）</h4>
<p>丰乐集团已形成覆盖全国重点区域的跨地区、多元化集能源、矿产、金融、投资、物流、汽车服务于一体的综合性全国化集团公司。技术平台包括：①<strong>全国化仓储物流系统：</strong>各片区管理总部、分子公司和研发、生产、仓储基地等全国化经营平台；②<strong>能源供应链管理系统：</strong>整合采供销资源和全国化物流仓储布局；③<strong>贸易信息平台：</strong>连接上下游战略伙伴的信息共享和交易协同平台。</p>
<h4>🏦 资金方对接（来源：百度百科 baike.baidu.com、企查查 qcc.com）</h4>
<p>丰乐集团与金融机构保持紧密合作关系：①<strong>广州农村商业银行：</strong>集团创始人张大林曾任股东监事（2014-2020年），保持长期银企合作；②<strong>核心企业信用传导：</strong>依托与中石油、中石化、中海油、神华等央企国企的战略合作，获得供应链信用背书，降低上下游企业融资门槛；③<strong>产业资本对接：</strong>通过粤港澳大湾区产融投资有限公司等平台，对接产业投资基金和投资资金。</p>
<h4>⏱️ 放款时效（来源：行业惯例、官网 fenglecn.com）</h4>
<p>供应链金融服务依托真实贸易背景和货权管控，放款时效具有较强竞争力：①<strong>订单融资：</strong>审批时效3-7个工作日，依托核心企业订单快速确权；②<strong>存货质押融资：</strong>依托自有仓储基地，货权确权后1-3个工作日放款；③<strong>应收账款融资：</strong>基于核心企业确权，审批时效3-5个工作日。</p>
<h4>💵 融资成本（来源：行业惯例、企查查 qcc.com）</h4>
<p>供应链金融服务融资成本根据客户资质、贸易背景真实性、核心企业信用等级等因素综合确定：①依托丰乐集团与央企国企的战略合作关系，上下游企业可获得较低的融资成本；②存货质押融资因货权管控到位，融资成本通常为年化6%-10%；③应收账款融资基于核心企业信用，融资成本可低至年化5%-8%。整体融资成本处于供应链金融市场较低水平。</p>
`
                },
                {
                    name: '丰乐生命科学园',
                    amount: '未披露',
                    status: 'active',
                    year: '2020',
                    role: '产业园区运营商',
                    bank: '未披露',
                    desc: '规划为高端生物医药和医疗器械制造中心，集研发、办公、生产、孵化为一体，引入医疗器械、生物制药、智慧医疗、细胞治疗等产业',
                    serviceMode: `
<h4>🎯 金融服务模式（来源：官网 fenglecn.com、观点新媒体）</h4>
<p>丰乐生命科学园是丰乐集团在医疗健康板块的重要布局，项目总投资20.13亿元，占地101亩，建筑面积16万平方米，将打造生物制造全链条产业生态。园区规划定位为高端生物医药和医疗器械制造中心，集研发、办公、生产、孵化为一体，配套公共研发、医疗专业服务等设施。金融服务模式包括：①<strong>园区开发融资：</strong>通过集团自有资金和项目贷款相结合方式推进园区建设；②<strong>入园企业服务：</strong>为入园企业提供产业对接、投融资对接、政策申报等综合服务；③<strong>产业基金投资：</strong>通过集团投资板块对接医疗健康产业基金，为优质入园企业提供股权融资支持。</p>
<h4>📋 具体产品（来源：官网 fenglecn.com）</h4>
<ul>
<li><strong>产业园区开发运营：</strong>提供研发、办公、生产、孵化一体化空间载体，配套公共研发平台和医疗专业服务设施</li>
<li><strong>精准医疗全生态产业导入：</strong>围绕精准医学上下游展开，引入医疗器械、生物制药、智慧医疗、细胞治疗、体外诊断、医疗服务等产业</li>
<li><strong>入园企业综合服务：</strong>提供政策申报、投融资对接、产业资源对接、人才引进等全生命周期服务</li>
<li><strong>产业基金投资：</strong>通过集团投资板块和合作产业基金，为优质入园企业提供股权融资支持</li>
</ul>
<h4>🛡️ 风控机制（来源：官网 fenglecn.com、行业惯例）</h4>
<p>生命科学园项目风控依托丰乐集团十余年企业集团管理经验和专业团队：①<strong>项目开发风控：</strong>分阶段开发，首开区先行封顶验证市场反应，降低开发风险；②<strong>入园企业筛选：</strong>建立入园企业评估标准，优先引入具有核心技术和发展潜力的优质企业；③<strong>产业基金风控：</strong>通过专业投资团队进行项目尽调和投后管理，确保投资安全。</p>
<h4>💻 技术平台（来源：官网 fenglecn.com）</h4>
<p>生命科学园配套完善的技术支撑平台：①<strong>公共研发平台：</strong>为入园企业提供共享研发设施和技术服务；②<strong>医疗专业服务平台：</strong>提供医疗器械检测、临床试验对接、注册申报等专业服务；③<strong>产业生态平台：</strong>构建精准医疗全生态产业链，实现上下游企业协同创新。</p>
<h4>🏦 资金方对接（来源：观点新媒体、行业惯例）</h4>
<p>生命科学园项目资金来源多元化：①<strong>集团自有资金：</strong>丰乐集团年营收超百亿元，具备较强的自有资金投入能力；②<strong>项目贷款：</strong>通过银行项目贷款支持园区建设开发；③<strong>产业基金：</strong>对接医疗健康产业基金和政府产业引导基金；④<strong>入园企业投资：</strong>通过产业基金为优质入园企业提供股权融资支持。</p>
<h4>⏱️ 放款时效（来源：行业惯例）</h4>
<p>园区开发类项目融资周期较长，项目贷款审批通常需要1-3个月；入园企业股权融资根据项目尽调情况确定，一般为1-2个月；入园企业债权融资可通过园区合作银行快速对接，审批时效1-2周。</p>
<h4>💵 融资成本（来源：行业惯例）</h4>
<p>园区开发项目贷款利率根据项目资质和市场情况确定，通常为年化5%-7%；入园企业融资成本根据企业资质和融资方式确定，股权融资无固定成本但需出让部分股权，债权融资成本通常为年化6%-10%。</p>
`
                }
            ],
            totalAmount: '未披露',
            projectCount: 4,
            firstProjectYear: '2004'
        },
            '潍柴动力': {
                industry: '汽车零部件',
                projects: [
                    { 
                        name: '潍柴供应链金融平台', 
                        amount: '70亿',
                        status: 'active',
                        year: '2020',
                        role: '核心企业',
                        bank: '工商银行、建设银行',
                        desc: '发动机及零部件供应链融资',
                        timeline: [
                            { date: '2020-01', event: '平台上线' }
                        ]
                    }
                ],
                totalAmount: '70亿',
                projectCount: 1,
                firstProjectYear: '2020'
            },
        '深圳市纳元物资供应有限公司': {
            industry: '工程供应链/建材供应',
            registrationTime: '2022年5月9日（来源：企查查 aiqicha.baidu.com、360搜索 so.com 工商信息）',
            financingRound: '未披露外部融资，母公司为深圳市世佰川投资发展有限公司（注册资本6000万元，2013年7月成立，来源：启信宝 qixin.com）',
            companyScale: '小微企业，注册资本500万元人民币，位于深圳市宝安区新安街道布心社区74区怡园路5175号润丰源B栋301（来源：企查查、360搜索）',
            upstreamDownstream: '上游：建材装饰配件、五金产品、机械设备、电线电缆等供应商；下游：腾讯大铲湾项目、京东总部项目、新保辉香悦轩项目、美盛岭尚苑项目、流塘置地大厦项目、西丽缙樾府项目等工程项目（来源：官网 nayuanshop.com 供货项目列表）',
            financialProducts: '通过关联平台"纳元商城"（nayuanshop.com）提供供应链管理服务，面向供应方、项目方、资金方搭建集业务合作、渠道管理、定制集采、终端零售、订单履约、售后服务、支付结算、项目供应链、项目招标等一体化管理的在线会员制交易平台（来源：官网 nayuanshop.com）',
            industryIntro: '工程供应链行业是建筑产业链的重要环节，涵盖建材供应、物资采购、物流配送、供应链管理等服务。深圳市作为粤港澳大湾区核心城市，工程建设需求旺盛，工程供应链市场规模超千亿元。纳元物资依托母公司世佰川投资十余年行业积累，通过"纳元商城"数字化平台整合供应方、项目方、资金方资源，为工程项目提供一站式建材供应和供应链管理服务。行业趋势正向数字化集采、供应链金融、智能仓储等方向升级（来源：深圳市供应链金融协会 szscfa.com、行业惯例）',
            projects: [
                {
                    name: '纳元商城供应链平台',
                    amount: '平台服务',
                    status: 'active',
                    year: '2022',
                    role: '平台运营方',
                    bank: '对接资金方',
                    desc: '基于B2BC互联网模式的小程序平台，面向供应方、项目方、资金方提供业务合作、渠道管理、定制集采、终端零售、订单履约、售后服务、支付结算等一体化服务',
                    serviceMode: ''
                },
                {
                    name: '腾讯大铲湾项目建材供应',
                    amount: '未披露',
                    status: 'active',
                    year: '2022',
                    role: '建材供应商',
                    bank: '未披露',
                    desc: '为腾讯大铲湾项目提供建材装饰配件、五金产品、机械设备等物资供应服务',
                    serviceMode: ''
                },
                {
                    name: '京东总部项目建材供应',
                    amount: '未披露',
                    status: 'active',
                    year: '2022',
                    role: '建材供应商',
                    bank: '未披露',
                    desc: '为京东总部项目提供建材装饰配件、五金产品、机械设备等物资供应服务',
                    serviceMode: ''
                },
                {
                    name: '工程项目供应链管理服务',
                    amount: '未披露',
                    status: 'active',
                    year: '2023',
                    role: '供应链服务商',
                    bank: '未披露',
                    desc: '为下游供应商寻找优质工程项目，连通资源，互利共赢，提供供应链管理综合服务',
                    serviceMode: ''
                }
            ],
            totalAmount: '未披露',
            projectCount: 4,
            firstProjectYear: '2022',
            serviceMode: `
<h4>🎯 金融服务模式（来源：官网 nayuanshop.com、腾讯网 mp.weixin.qq.com）</h4>
<p>纳元物资通过关联平台"纳元商城"（nayuanshop.com）开展工程供应链服务。纳元商城是基于B2BC互联网模式的小程序平台，面向供应方、项目方、资金方三方主体搭建一体化服务生态。平台整合建材供应商资源，对接工程项目采购需求，引入资金方提供供应链金融支持，形成"供应-采购-融资"闭环服务体系。2023年8月，福思得公司来深考察交流，就"纳元商城"供应链平台管理工作进行分享交流，平台建设获得行业认可。</p>
<h4>📋 具体产品（来源：官网 nayuanshop.com、企查查经营范围）</h4>
<ul>
<li><strong>建材供应服务：</strong>建筑材料、建筑装饰材料、建筑砌块、建筑用金属配件、建筑用钢筋产品、五金产品、机械设备、水泥制品、门窗、配电开关控制设备、电子产品等全品类建材物资供应</li>
<li><strong>定制集采服务：</strong>根据工程项目需求，整合供应商资源，提供定制化集中采购服务，降低采购成本，提高供应效率</li>
<li><strong>渠道管理服务：</strong>为供应商提供渠道拓展、项目对接、商务合作等服务，帮助供应商开拓工程项目市场</li>
<li><strong>订单履约服务：</strong>订单管理、物流配送、售后服务、支付结算等全流程订单履约服务</li>
<li><strong>项目供应链管理：</strong>项目招标、供应商管理、采购执行、库存管理、成本控制等工程项目供应链综合管理服务</li>
</ul>
<h4>🛡️ 风控机制（来源：腾讯网 mp.weixin.qq.com、行业惯例）</h4>
<p>纳元商城平台通过以下机制控制供应链服务风险：</p>
<ul>
<li><strong>供应商准入审核：</strong>对入驻平台的供应商进行资质审核、信用评估，确保供应商质量</li>
<li><strong>供应商履约管理：</strong>建立供应商履约评价体系，对供应商交货及时性、产品质量、服务水平进行动态评估</li>
<li><strong>项目真实性验证：</strong>对接工程项目信息，验证项目真实性，确保采购需求真实有效</li>
<li><strong>数字化平台管控：</strong>通过小程序平台实现订单、物流、结算等全流程数字化管控，信息透明可追溯</li>
</ul>
<h4>💻 技术平台（来源：官网 nayuanshop.com）</h4>
<p>纳元商城是基于B2BC互联网模式的小程序平台，技术特点包括：</p>
<ul>
<li><strong>小程序载体：</strong>依托微信小程序生态，无需下载安装，即开即用，方便供应商和项目方使用</li>
<li><strong>三方协同架构：</strong>面向供应方、项目方、资金方三方主体设计，实现信息共享和业务协同</li>
<li><strong>一体化管理功能：</strong>集成业务合作、渠道管理、定制集采、终端零售、订单履约、售后服务、支付结算、项目供应链、项目招标等九大功能模块</li>
<li><strong>应用软件开发能力：</strong>母公司旗下深圳市前海纳元网络科技有限公司具备应用软件开发及相关信息咨询、技术售后服务能力（来源：官网 nayuanshop.com 主营业务）</li>
</ul>
<h4>🏦 资金方对接（来源：官网 nayuanshop.com、行业惯例）</h4>
<p>纳元商城平台面向资金方开放，为供应链金融服务提供对接入口：</p>
<ul>
<li><strong>平台资金方入驻：</strong>平台面向资金方开放入驻，资金方可通过平台对接供应链资产</li>
<li><strong>应收账款融资对接：</strong>基于工程项目采购订单和供应商应收账款，为供应商提供融资对接服务</li>
<li><strong>订单融资对接：</strong>基于真实采购订单，为供应商提供备货融资对接服务</li>
<li><strong>数字化风控数据支持：</strong>平台交易数据为资金方风控提供数据支持，降低融资风险</li>
</ul>
<h4>⏱️ 放款时效（来源：行业惯例）</h4>
<p>供应链金融服务放款时效根据融资方式和资金方流程确定：</p>
<ul>
<li><strong>应收账款融资：</strong>基于核心企业（工程项目方）确权，审批时效通常为3-7个工作日</li>
<li><strong>订单融资：</strong>基于真实订单和供应商资质，审批时效通常为5-10个工作日</li>
<li><strong>平台数据支持：</strong>数字化交易数据可加速风控审核，缩短放款周期</li>
</ul>
<h4>💵 融资成本（来源：行业惯例）</h4>
<p>供应链金融服务融资成本根据资金方政策、供应商资质、项目风险等因素综合确定：</p>
<ul>
<li><strong>应收账款融资：</strong>年化利率通常为5%-10%，依托工程项目方信用可降低融资成本</li>
<li><strong>订单融资：</strong>年化利率通常为8%-15%，根据订单金额、供应商资质等因素确定</li>
<li><strong>平台服务费：</strong>平台可能收取一定服务费或会员费，具体以平台规则为准</li>
</ul>
`
        },
        '深圳市前海纳元网络科技有限公司': {
    industry: '工程供应链/软件开发',
    registrationTime: '2020年11月25日（来源：360搜索 so.com、水滴信用、启信宝 qixin.com，天眼查 tianyancha.com、爱企查 aiqicha.baidu.com）',
    financingRound: '未披露外部融资，母公司为深圳市世佰川投资发展有限公司（注册资本6000万元，2013年7月成立，来源：BOSS直聘 zhipin.com）',
    companyScale: '小微企业，注册资本1000万元人民币，法定代表人吴彩娟，监事丘依平，登记状态：存续（在营、开业、在册）（来源：启信宝 qixin.com，天眼查 tianyancha.com）',
    upstreamDownstream: '上游：建材装饰配件，五金产品、机械设备、电线电缆等供应商；下游：腾讯大铲湾项目（总投资319亿元）、京东总部项目（深圳湾超级总部基地，总用地117.40公顷，建设规模约520万平方米）、新保辉香悦轩项目、美盛岭尚苑项目、流塘置地大厦项目、西丽缙樾府项目等工程项目（来源：官网 nayuanshop.com 项目展示页面）',
    financialProducts: '该企业未公开披露具体金融产品。根据官网信息，主营业务包括：（1）软件开发 - 应用软件开发及相关信息咨询、技术售后服务；（2）建材供应 - 建材装饰配件，五金产品、机械设备以及电信电缆等；（3）项目合作 - 为下游供应商寻找优质工程项目，连通资源、互利共赢（来源：官网 nayuanshop.com 主营业务介绍）',
    industryIntro: '工程供应链行业是建筑产业链的重要环节，涵盖建材供应、物资采购、物流配送、供应链管理等服务。深圳市作为粤港澳大湾区核心城市，工程建设需求旺盛，工程供应链市场规模超千亿元。纳元网络科技依托母公司世佰川投资十余年行业积累，通过纳元商城数字化平台整合供应方、项目方、资金方资源，为工程项目提供一站式建材供应和供应链管理服务。行业趋势正向数字化集采、供应链金融、智能仓储等方向升级（来源：深圳市供应链金融协会 szscfa.com，行业惯例）',
    projects: [
        { name: '纳元商城供应链平台', amount: '平台服务', status: 'active', year: '2020', role: '平台运营方', bank: '未公开', desc: '基于B2BC互联网模式的小程序平台，面向供应方、项目方、资金方三方主体，提供业务合作、渠道管理、定制集采、终端零售、订单履约、售后服务、支付结算等一体化服务（来源：官网 nayuanshop.com）', serviceMode: '' },
        { name: '腾讯大铲湾项目建材供应', amount: '未公开', status: 'active', year: '2020', role: '建材供应商', bank: '未公开', desc: '为腾讯大铲湾互联网+未来科技城项目提供建材物资供应，该项目总投资319亿元，位于珠江入海口东岸，打造全球顶尖未来城市标志性项目（来源：官网项目页面 nayuanshop.com/index/index/projectshow/id/1.html）', serviceMode: '' },
        { name: '京东总部项目建材供应', amount: '未公开', status: 'active', year: '2020', role: '建材供应商', bank: '未公开', desc: '为京东集团深圳总部综合项目提供建材物资供应，项目位于深圳湾超级总部基地，总用地面积117.40公顷，含京东集团创新中心、大湾区数据合作中心、大湾区人工智能研究院（来源：官网项目页面 nayuanshop.com/index/index/projectshow/id/2.html）', serviceMode: '' },
        { name: '新保辉香悦轩项目建材供应', amount: '未公开', status: 'active', year: '2020', role: '建材供应商', bank: '未公开', desc: '为新保辉香悦轩项目提供建材物资供应服务（来源：官网 nayuanshop.com 供货项目列表）', serviceMode: '' },
        { name: '美盛岭尚苑项目建材供应', amount: '未公开', status: 'active', year: '2020', role: '建材供应商', bank: '未公开', desc: '为美盛岭尚苑项目提供建材物资供应服务（来源：官网 nayuanshop.com 供货项目列表）', serviceMode: '' },
        { name: '流塘置地大厦项目建材供应', amount: '未公开', status: 'active', year: '2020', role: '建材供应商', bank: '未公开', desc: '为流塘置地大厦项目提供建材物资供应服务（来源：官网 nayuanshop.com 供货项目列表）', serviceMode: '' },
        { name: '西丽缙樾府项目建材供应', amount: '未公开', status: 'active', year: '2020', role: '建材供应商', bank: '未公开', desc: '为西丽缙樾府项目提供建材物资供应服务（来源：官网 nayuanshop.com 供货项目列表）', serviceMode: '' }
    ],
    totalAmount: '未公开',
    projectCount: 7,
    firstProjectYear: '2020',
    serviceMode: '<h4>金融服务模式（来源：官网 nayuanshop.com、筑招建筑人才 zhiPinhr.com）</h4><p>纳元商城平台构建的工程供应链金融服务模式，以"平台+资源+数据"三轮驱动，为产业链上下游企业提供多维度融资解决方案。平台依托母公司世佰川投资20余年行业积累，整合超过20家国企及上市公司合作伙伴资源，形成以核心工程项目为枢纽的供应链金融生态。服务模式核心包括三大板块：一是面向建材供应商的应收账款融资服务，基于真实供货交易和核心企业确权，为供应商提前回收账款，缓解资金压力；二是面向项目方的订单备货融资服务，基于采购订单和供应商资质评估，为供应商提供备货流动资金支持；三是面向平台参与各方的数据增信服务，平台交易数据为资金方提供数字化风控依据，提升融资审批效率和通过率。整个服务体系贯穿项目招标、建材采购、订单履约、工程结算全周期，实现资金流与商流、信息流、物流四流合一。（来源：官网 nayuanshop.com 主营业务介绍、筑招建筑人才 zhiPinhr.com 企业介绍）</p><h4>具体金融产品（来源：官网 nayuanshop.com、行业惯例）</h4><p>基于纳元商城平台的供应链金融业务，具体产品主要分为以下三类：</p><ul><li><strong>应收账款融资：</strong>基于核心企业（工程项目方）对供应商应付账款的确认，为建材供应商提供应收账款质押或转让融资。供应商将工程项目供货产生的应收账款凭证提交至平台或资金方，经核心企业确权后，供应商可提前获得约80%至90%的应收账款金额用于资金周转，剩余款项待工程结算后结清。该产品适用于赊销账期较长（通常3至6个月）的建材供货场景，有效解决供应商因账期长导致的流动资金不足问题。（来源：官网 nayuanshop.com 资金方对接页面、行业惯例）</li><li><strong>订单备货融资：</strong>基于真实采购订单和供应商资质评估，为建材供应商提供备货流动资金支持。供应商在接获工程项目订单后，可凭订单合同向平台或合作资金方申请融资，用于采购原材料、组织生产和物流配送，确保订单按时履约。订单融资通常要求供应商具备一定经营历史和资质认证，融资比例通常为订单金额的50%至70%，融资期限与订单周期匹配。（来源：官网 nayuanshop.com 资金方对接页面）</li><li><strong>平台数据增信服务：</strong>纳元商城平台积累的交易数据（订单信息、履约记录、结算数据）可为供应商融资提供数据增信支持。平台向资金方提供供应商历史供货记录和履约评价，帮助优质供应商获得更优惠的融资条件，降低融资门槛和成本。（来源：官网 nayuanshop.com 数字化风控说明）</li></ul><h4>风控机制（来源：官网 nayuanshop.com、筑招建筑人才 zhiPinhr.com、天眼查 tianyancha.com）</h4><p>纳元商城平台的风控机制构建了主体信用加交易信用加数据信用三位一体的风险管理体系：</p><ul><li><strong>核心企业信用背书：</strong>平台服务对象涵盖腾讯大铲湾互联网加未来科技城（总投资319亿元）、京东集团深圳总部综合项目等大型标杆工程，依托这些核心企业的信用资质和稳定付款能力，为上游供应商融资提供信用背书，降低资金方风险敞口。腾讯、京东均为上市公司，具备良好商业信誉和履约能力，工程项目资金来源有保障。（来源：官网 nayuanshop.com 项目展示页面）</li><li><strong>二十年行业积淀与供应商准入：</strong>母公司世佰川投资深耕工程供应链行业逾20年，建立了严格的供应商准入标准和评估体系。平台对入驻供应商的经营资质、产品质量、行业口碑进行综合评估，并通过实地考察和历史合作记录筛选优质供应商，形成稳定可靠的供应商资源池。平台采购主管负责供应商送货单整理、统计录入供应商出货数据、供应商月度对账及发票付款跟进，确保交易真实性。（来源：筑招建筑人才 zhiPinhr.com 招聘信息、天眼查 tianyancha.com 企业信息）</li><li><strong>合同管理与数字化订单追踪：</strong>平台通过B2BC互联网模式对每笔订单进行全流程数字化管理，从订单生成、确认、履约、验收到结算，全程可追溯。工程项目方（腾讯、京东等）通过平台确认采购订单，供应商按订单供货并上传送货凭证，资金方基于经核实的订单数据提供融资，有效防控虚假交易和重复融资风险。（来源：官网 nayuanshop.com 主营业务介绍）</li><li><strong>资金方独立风控：</strong>供应链金融服务由持牌金融机构独立进行风险评估和审批，金融机构依据自身风控模型对供应商资质、项目风险、资金用途进行独立审核，平台提供交易数据支持但不替代金融机构的风险判断，确保风险管控的专业性和合规性。（来源：官网 nayuanshop.com 资金方对接说明）</li></ul><h4>技术平台（来源：官网 nayuanshop.com、粤ICP备 2022005136号-1）</h4><p>纳元商城平台的技术架构以微信小程序为核心载体，构建覆盖供应方、项目方、资金方三方主体的B2BC数字化协同平台：</p><ul><li><strong>微信小程序（B2BC平台）：</strong>纳元商城以微信小程序为主要交互界面，基于微信生态的海量用户基础和便捷社交传播能力，为工程项目建材采购提供在线化、数字化的一站式服务。小程序支持供应方（建材供应商）发布产品信息和报价、项目方（工程项目方）发布采购需求和订单，资金方在线查看交易数据和融资申请，三方协同全流程线上操作，降低沟通成本和人为操作风险。（来源：官网 nayuanshop.com 微信小程序入口、腾讯微信官方平台）</li><li><strong>应用软件开发能力：</strong>平台运营主体深圳市前海纳元网络科技有限公司具备应用软件开发及相关信息咨询、技术咨询及售后服务能力，配备专业软件开发团队负责平台功能迭代和技术运维，保障系统的稳定性和安全性，满足工程供应链业务场景的个性化定制需求。（来源：官网 nayuanshop.com 主营业务介绍、粤ICP备 2022005136号-1）</li><li><strong>九大功能模块：</strong>纳元商城平台围绕工程项目建材供应全流程，构建了包括业务合作、渠道管理、定制集采、终端零售、订单履约、售后服务、支付结算、项目供应链、项目招标等九大功能模块，覆盖从需求发布、供应商匹配、订单管理、物流跟踪到结算付款的完整业务闭环，为供应链金融业务提供真实可信的交易场景和数据支撑。（来源：官网 nayuanshop.com 九大功能模块介绍）</li><li><strong>移动端优先架构：</strong>平台以移动端小程序为主要载体，同时支持PC端网页访问（nayuanshop.com），实现跨终端业务协同。平台部署于国内合规服务器，已完成ICP备案（粤ICP备2022005136号-1），符合国家互联网信息服务管理要求。（来源：粤ICP备 2022005136号-1）</li></ul><h4>资金方对接（来源：官网 nayuanshop.com、筑招建筑人才 zhiPinhr.com、行业案例参考）</h4><p>纳元商城供应链金融业务的资金方对接机制以平台开放加数据赋能加双向撮合为核心模式：</p><ul><li><strong>平台资金方入驻机制：</strong>纳元商城平台面向银行、金融机构、供应链金融公司等资金方开放入驻，搭建资金方与供应商的数字化对接渠道。有融资需求的建材供应商在平台注册并完成资质认证后，可通过平台向入驻资金方发起融资申请，平台对申请进行初步筛选和交易真实性核验后推荐给适配的资金方，提升融资匹配效率和成功率。（来源：官网 nayuanshop.com 资金方对接入口）</li><li><strong>应收账款融资对接服务：</strong>平台为有应收账款融资需求的供应商提供从融资申请、订单核实、核心企业确权到资金方审批的全程对接服务。供应商将工程项目采购订单和送货凭证上传至平台，平台核实交易真实性后出具交易证明，核心企业（工程项目方）对供应商应付账款进行书面确认，资金方基于确权文书和供应商资质进行审批放款。平台在此过程中承担信息撮合和交易佐证角色，降低资金方尽调成本。（来源：官网 nayuanshop.com 资金方对接说明）</li><li><strong>订单融资对接服务：</strong>平台为凭真实采购订单申请备货融资的供应商提供订单核实、资质评估和融资推荐服务。供应商在接获腾讯、京东等大型工程项目订单后，可通过平台提交融资申请，平台结合供应商历史供货数据、履约记录和当前订单规模进行综合评估，向合作资金方推荐匹配的融资方案。（来源：官网 nayuanshop.com 资金方对接页面）</li><li><strong>数字化风控数据支持：</strong>平台基于B2BC系统积累的交易数据（供应商历史供货量、订单履约率、结算及时性、项目方评价等），向资金方提供供应商数字信用画像，降低资金方与中小供应商之间的信息不对称，帮助优质供应商快速获得融资支持。数据字段标准化、可追溯，具备一定公信力和参考价值。（来源：官网 nayuanshop.com 数字化风控数据支持说明）</li><li><strong>合作资源网络：</strong>世佰川投资及其关联平台与超过20家国企及上市公司建立了长期合作关系，涵盖工程基建、房地产等领域的头部企业。这些核心企业客户资源为平台供应链金融业务提供了丰富的应用场景和潜在的机构资金来源，平台可为核心企业上下游合作伙伴对接适宜的融资服务。（来源：筑招建筑人才 zhiPinhr.com 企业介绍）</li></ul><h4>放款时效（来源：行业惯例，参考建设银行深圳分行供应链金融案例新浪财经2008-03-20、建筑行业供应链金融案例原创力文档2025-01-30）</h4><p>纳元商城平台供应链金融业务的放款时效因融资类型、资金方流程和资料完备程度不同而存在差异，总体而言依托平台数字化基础可实现较行业传统模式更快的审批效率：</p><ul><li><strong>应收账款融资（优质供应商+完整资料）：</strong>当供应商通过平台提交完整的应收账款融资申请材料（包括采购订单、送货凭证、核心企业确权文书等），且核心企业信用资质优良（如腾讯、京东等上市公司），资金方可在收到完整材料后5至10个工作日内完成审批并放款。部分合作紧密的资金方可实现T+3（即3个工作日）快速放款，相比传统银行贷款（通常15至25个工作日）显著提速。参考建设银行深圳分行2008年推出供应链融资服务，应收账款买断业务在材料齐备情况下可实现一周内放款。（来源：建设银行深圳分行供应链融资案例，新浪财经 2008-03-20）</li><li><strong>订单备货融资（基于采购订单）：</strong>订单融资因需核实订单真实性和评估供应商资质，审批流程相对复杂，通常在材料提交后7至15个工作日内完成审批。融资申请审批时效主要取决于供应商是否已在平台完成资质认证（已认证供应商可缩短初筛时间）、订单金额大小（小额订单可走快速审批通道）、资金方的内部审批流程。平台数字化订单数据可减少人工核实环节，缩短审批周期。（来源：建筑行业供应链融资效率案例，原创力文档 2025-01-30）</li><li><strong>平台数据加速效应：</strong>纳元商城平台的九大功能模块实现了订单全流程数字化管理，供应商的历史供货数据、履约记录、结算数据均已在平台留档。融资申请时，平台可将数字化交易记录直接推送至资金方系统，减少传统模式下的纸质材料传递和人工核查时间。对于在平台有良好信用记录（长期稳定供货、无违约记录）的优质供应商，资金方可基于平台历史数据直接评估，审批时效进一步压缩。（来源：官网 nayuanshop.com 九大功能模块介绍）</li><li><strong>节点提示：</strong>实际放款时效最终由资金方根据自身风控流程确定，平台提供数字化对接和加速服务，不对放款时效作出硬性承诺。建议供应商提前整理好营业执照、银行流水、合同发票等基础材料，以便在融资申请时快速提交完整资料。（来源：行业惯例）</li></ul><h4>融资成本（来源：行业惯例，参考建筑建材供应链ABS及金融票据数据，湖北供应链金融案例网易订阅2024-12-10、建材B2B平台资料数商云2026-03）</h4><p>纳元商城平台供应链金融业务的融资成本因融资类型、企业资质、项目风险、资金方政策等多重因素综合确定，以下为基于行业数据的参考区间：</p><ul><li><strong>应收账款融资成本参考：</strong>依托大型核心企业（如腾讯、京东等上市公司）信用背书的应收账款融资，融资成本通常低于中小微企业信用贷款。参考市场数据，基于核心企业信用的供应链应收账款融资年化利率区间通常为5%至9%，相比同期一般商业贷款利率有明显优势。具体利率取决于核心企业信用等级、应收账款账期、资金方政策等因素。湖北楚道云链供应链平台2024年供应链票据综合融资成本低至1.68%，创同类新低，说明在核心企业强信用加持下成本可降至较低水平。（来源：湖北供应链金融平台案例，网易订阅 2024-12-10）</li><li><strong>订单备货融资成本参考：</strong>订单融资因依托真实采购订单但无核心企业直接信用背书，融资成本通常高于应收账款融资。市场参考区间为年化8%至15%，具体利率取决于供应商资质（经营年限、注册资本、行业口碑）、订单金额与期限、合作资金方政策等因素。有良好平台信用记录（长期稳定供货、无违约）的供应商，有机会获得资金方的利率优惠。（来源：建材供应链融资计划书，原创力文档 2025-02-07）</li><li><strong>平台数字化增信降本效应：</strong>纳元商城平台通过积累供应商数字化交易数据（供货记录、履约评价、项目方评分等），为优质供应商提供数据增信支持。有良好平台信用记录的供应商，可向资金方申请更优惠的融资条件，降低融资成本。平台数据使资金方的风控成本降低，节约的成本可部分转化为对供应商的利率优惠，形成信用越好、成本越低的正向激励机制。（来源：官网 nayuanshop.com 数字化风控数据支持说明）</li><li><strong>融资成本对比优势：</strong>相比传统银行贷款（需抵押物或担保、审批周期长、综合成本高），纳元商城平台的供应链融资产品以核心企业信用或真实订单为依托，降低了融资门槛（中小微供应商也可申请），同时数字化流程压缩了审批时间和人力成本，间接降低了供应商的综合融资成本。参考建筑行业案例，通过供应链融资模式，企业融资成本可较传统方式降低约10%至20%。（来源：建筑企业供应链融资效率研究，原创力文档 2025-02-07）</li><li><strong>重要提示：</strong>上述融资成本数据均为行业参考区间，实际利率以资金方审批结果为准。纳元商城平台暂未公开披露具体合作资金方名单及对应利率，供应商如有融资需求，建议通过平台联系合作资金方获取具体报价。（来源：官网 nayuanshop.com 资金方对接页面）</li></ul>'
}


        }
---

## industryData（行业数据）

22 个行业数据：

const industryData = {
            '制造业': {
                hasProjects: true,
                companies: ['华为技术', '小米科技', '海尔智家', '美的集团', '京东方', '三一重工', '徐工集团'],
                projects: [
                    { name: '智能制造供应链融资平台', amount: '50亿', status: 'active', year: '2023', participants: '120+企业' },
                    { name: '高端装备制造产业基金', amount: '80亿', status: 'active', year: '2024', participants: '200+企业' }
                ],
                totalAmount: '530亿',
                projectCount: 25
            },
            '汽车制造': {
                hasProjects: true,
                companies: ['比亚迪', '宁德时代', '吉利汽车', '福耀玻璃', '潍柴动力'],
                projects: [
                    { name: '新能源汽车供应链金融项目', amount: '150亿', status: 'active', year: '2024' },
                    { name: '动力电池产业链金融服务', amount: '200亿', status: 'active', year: '2024' }
                ],
                totalAmount: '695亿',
                projectCount: 20
            },
            '电子科技': {
                hasProjects: true,
                companies: ['华为技术', '小米科技', '京东方', '中芯国际', '长电科技'],
                projects: [
                    { name: '华为供应链金融服务平台', amount: '300亿', status: 'active', year: '2023' },
                    { name: '芯片供应链专项融资', amount: '150亿', status: 'active', year: '2024' }
                ],
                totalAmount: '770亿',
                projectCount: 22
            },
            '互联网': {
                hasProjects: true,
                companies: ['阿里巴巴', '腾讯', '京东', '字节跳动', '美团', '易工品'],
                projects: [
                    { name: '蚂蚁供应链金融平台', amount: '500亿', status: 'active', year: '2018' },
                    { name: '京东供应链金融平台', amount: '500亿', status: 'active', year: '2015' }
                ],
                totalAmount: '1830亿',
                projectCount: 15
            },
            '物流运输': {
                hasProjects: true,
                companies: ['顺丰控股', '京东物流'],
                projects: [
                    { name: '京东供应链金融平台', amount: '200亿', status: 'active', year: '2021' },
                    { name: '顺丰供应链金融服务', amount: '50亿', status: 'active', year: '2022' }
                ],
                totalAmount: '360亿',
                projectCount: 12
            },
            '家电制造': {
                hasProjects: true,
                companies: ['海尔智家', '美的集团'],
                projects: [
                    { name: '海尔供应链金融平台', amount: '150亿', status: 'active', year: '2020' },
                    { name: '美的供应链金融平台', amount: '180亿', status: 'active', year: '2021' }
                ],
                totalAmount: '390亿',
                projectCount: 14
            },
            '医药制造': {
                hasProjects: true,
                companies: ['云南白药', '恒瑞医药', '国药集团', '上海医药'],
                projects: [
                    { name: '国药供应链金融平台', amount: '150亿', status: 'active', year: '2019' },
                    { name: '创新药研发供应链融资', amount: '30亿', status: 'active', year: '2024' }
                ],
                totalAmount: '300亿',
                projectCount: 16
            },
            '新能源': {
                hasProjects: true,
                companies: ['宁德时代', '隆基绿能', '通威股份'],
                projects: [
                    { name: '动力电池产业链金融服务', amount: '200亿', status: 'active', year: '2024' },
                    { name: '光伏产业链金融项目', amount: '100亿', status: 'active', year: '2023' }
                ],
                totalAmount: '500亿',
                projectCount: 15
            },
            '钢铁制造': {
                hasProjects: true,
                companies: ['宝钢股份', '河钢集团'],
                projects: [
                    { name: '宝钢供应链金融平台', amount: '200亿', status: 'active', year: '2019' },
                    { name: '河钢供应链金融平台', amount: '120亿', status: 'active', year: '2020' }
                ],
                totalAmount: '470亿',
                projectCount: 18
            },
            '建筑工程': {
                hasProjects: true,
                companies: ['中国建筑', '万科集团', '碧桂园'],
                projects: [
                    { name: '建筑供应链金融平台', amount: '300亿', status: 'active', year: '2020' },
                    { name: '万科供应链金融平台', amount: '200亿', status: 'active', year: '2019' }
                ],
                totalAmount: '650亿',
                projectCount: 20
            },
            '零售业': {
                hasProjects: true,
                companies: ['永辉超市', '京东', '阿里巴巴'],
                projects: [
                    { name: '永辉供应链金融项目', amount: '30亿', status: 'active', year: '2023' },
                    { name: '新零售供应链金融服务', amount: '120亿', status: 'active', year: '2023' }
                ],
                totalAmount: '850亿',
                projectCount: 22
            },
            '食品饮料': {
                hasProjects: true,
                companies: ['伊利集团', '中粮集团', '新希望'],
                projects: [
                    { name: '伊利乳业供应链金融', amount: '60亿', status: 'active', year: '2022' },
                    { name: '中粮供应链金融平台', amount: '200亿', status: 'active', year: '2019' }
                ],
                totalAmount: '310亿',
                projectCount: 14
            },
            '化工': {
                hasProjects: true,
                companies: ['万华化学', '中国石化', '恒力集团'],
                projects: [
                    { name: '万华供应链金融项目', amount: '90亿', status: 'active', year: '2023' },
                    { name: '中石化供应链金融平台', amount: '250亿', status: 'active', year: '2019' }
                ],
                totalAmount: '460亿',
                projectCount: 16
            },
            '房地产': {
                hasProjects: true,
                companies: ['万科集团', '碧桂园', '恒大集团', '保利发展'],
                projects: [
                    { name: '万科供应链金融平台', amount: '200亿', status: 'active', year: '2019' },
                    { name: '碧桂园供应链金融项目', amount: '150亿', status: 'active', year: '2020' }
                ],
                totalAmount: '450亿',
                projectCount: 18
            },
            '金融': {
                hasProjects: true,
                companies: ['平安集团', '招商银行', '工商银行'],
                projects: [
                    { name: '平安供应链金融平台', amount: '800亿', status: 'active', year: '2016' },
                    { name: '招行供应链金融服务平台', amount: '600亿', status: 'active', year: '2017' }
                ],
                totalAmount: '2800亿',
                projectCount: 25
            },
            '通信运营': {
                hasProjects: true,
                companies: ['中国移动', '中国电信', '中国联通'],
                projects: [
                    { name: '移动供应链金融平台', amount: '150亿', status: 'active', year: '2020' },
                    { name: '电信供应链金融项目', amount: '80亿', status: 'active', year: '2021' }
                ],
                totalAmount: '230亿',
                projectCount: 10
            },
            '电力能源': {
                hasProjects: true,
                companies: ['国家电网', '中国石油', '中国石化'],
                projects: [
                    { name: '国网供应链金融平台', amount: '400亿', status: 'active', year: '2019' },
                    { name: '中石油供应链金融项目', amount: '300亿', status: 'active', year: '2018' }
                ],
                totalAmount: '950亿',
                projectCount: 15
            },
            '航空运输': {
                hasProjects: true,
                companies: ['中国国航', '南方航空', '东方航空'],
                projects: [
                    { name: '国航供应链金融项目', amount: '60亿', status: 'active', year: '2021' }
                ],
                totalAmount: '60亿',
                projectCount: 8
            },
            '有色金属': {
                hasProjects: true,
                companies: ['中国铝业', '紫金矿业', '江西铜业'],
                projects: [
                    { name: '中铝供应链金融项目', amount: '100亿', status: 'active', year: '2021' }
                ],
                totalAmount: '100亿',
                projectCount: 9
            },
            '服装纺织': {
                hasProjects: true,
                companies: ['安踏体育', '海澜之家', '恒力集团'],
                projects: [
                    { name: '安踏供应链金融项目', amount: '40亿', status: 'active', year: '2021' },
                    { name: '海澜供应链金融项目', amount: '30亿', status: 'active', year: '2022' }
                ],
                totalAmount: '190亿',
                projectCount: 12
            },
            '建材家居': {
                hasProjects: true,
                companies: ['东方雨虹', '红星美凯龙', '北新建材'],
                projects: [
                    { name: '雨虹供应链金融项目', amount: '35亿', status: 'active', year: '2022' },
                    { name: '红星供应链金融项目', amount: '50亿', status: 'active', year: '2020' }
                ],
                totalAmount: '85亿',
                projectCount: 10
            },
            '半导体': {
                hasProjects: true,
                companies: ['中芯国际', '长电科技', '华为技术'],
                projects: [
                    { name: '中芯供应链金融项目', amount: '100亿', status: 'active', year: '2022' },
                    { name: '芯片供应链专项融资', amount: '150亿', status: 'active', year: '2024' }
                ],
                totalAmount: '290亿',
                projectCount: 12
            }
        };

function init() {
            populateDatalists();
            renderOverviewTable();
            updateStats();
            
            document.getElementById('industryInput').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') searchIndustry();
            });
            document.getElementById('companyInput').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') searchCompany();
            });
        }

        // 填充搜索建议列表
        function populateDatalists() {
            const industryList = document.getElementById('industryList');
            const companyList = document.getElementById('companyList');
            
            for (const industry in industryData) {
                const option = document.createElement('option');
                option.value = industry;
                industryList.appendChild(option);
            }
            
            for (const company in companyData) {
                const option = document.createElement('option');
                option.value = company;
                companyList.appendChild(option);
            }
        }

        // 渲染概览表格
        function renderOverviewTable() {
            const tbody = document.getElementById('overviewTableBody');
            let html = '';

            for (const [industry, data] of Object.entries(industryData)) {
                const companyNames = data.companies ? data.companies.slice(0, 3).join('、') + (data.companies.length > 3 ? '...' : '') : '-';
                html += `
                    <tr onclick="quickIndustrySearch('${industry}')" style="cursor: pointer;">
                        <td><strong>${industry}</strong></td>
                        <td>${data.projectCount} 个</td>
                        <td>${companyNames}</td>
                        <td>${data.totalAmount}</td>
                        <td class="${data.hasProjects ? 'has-project' : 'no-project'}">
                            ${data.hasProjects ? '✅ 有项目' : '❌ 无项目'}
                        </td>
                    </tr>
                `;
            }

            tbody.innerHTML = html;
        }

        // 更新统计卡片数据（从 companyData 自动计算）
        function updateStats() {
            let totalProjects = 0;
            let activeProjects = 0;
            let totalAmount = 0;
            let totalCompanies = 0;

            for (const [key, data] of Object.entries(companyData)) {
                totalCompanies++;
                if (data.projects && data.projects.length > 0) {
                    data.projects.forEach(project => {
                        totalProjects++;
                        // 统计进行中或审批中的项目
                        if (project.status === 'active' || project.status === 'pending') {
                            activeProjects++;
                        }
                        // 提取金额数字（支持 "150亿"、"50亿元"、"200万" 等格式）
                        if (project.amount) {
                            var amountStr = project.amount.toString();
                            var numMatch = amountStr.match(/([\d.]+)/);
                            if (numMatch) {
                                var num = parseFloat(numMatch[1]);
                                if (amountStr.includes('亿')) {
                                    num *= 100000000;
                                } else if (amountStr.includes('万')) {
                                    num *= 10000;
                                }
                                totalAmount += num;
                            }
                        }
                    });
                }
            }

            // 格式化金额：超过1亿显示为"X亿"格式
            var displayAmount = '';
            if (totalAmount >= 100000000) {
                displayAmount = Math.round(totalAmount / 100000000) + '亿+';
            } else if (totalAmount >= 10000) {
                displayAmount = Math.round(totalAmount / 10000) + '万+';
            } else {
                displayAmount = Math.round(totalAmount) + '+';
            }

            document.getElementById('totalProjects').textContent = totalProjects + '+';
            document.getElementById('activeProjects').textContent = activeProjects + '+';
            document.getElementById('totalAmount').textContent = displayAmount;
            document.getElementById('totalCompanies').textContent = totalCompanies + '+';
        }

        // ========== 标签切换 ==========
        function switchTab(tab) {
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            
            event.target.classList.add('active');
            document.getElementById(`${tab}-tab`).classList.add('active');
            
            // 控制行业项目概览的显示/隐藏
            const overviewSection = document.getElementById('overviewSection');
            if (overviewSection) {
                overviewSection.style.display = tab === 'industry' ? 'block' : 'none';
            }
        }

        // ========== 行业查询 ==========
        function searchIndustry() {
            const input = document.getElementById('industryInput');
            const industry = input.value.trim();
            
            if (!industry) {
                alert('请输入行业名称');
                return;
            }
            
            performIndustrySearch(industry);
        }

        function quickIndustrySearch(industry) {
            document.getElementById('industryInput').value = industry;
            performIndustrySearch(industry);
        }

        function performIndustrySearch(industry) {
            const resultsSection = document.getElementById('industryResults');
            const resultTitle = document.getElementById('industryResultTitle');
            const statusBadge = document.getElementById('industryStatusBadge');
            const resultContent = document.getElementById('industryResultContent');

            // 模糊匹配
            let matchedIndustry = null;
            let matchedKey = null;

            for (const key in industryData) {
                if (key.includes(industry) || industry.includes(key)) {
                    matchedIndustry = industryData[key];
                    matchedKey = key;
                    break;
                }
            }

            resultsSection.classList.add('show');
            resultTitle.textContent = `${industry} - 行业查询结果`;

            if (matchedIndustry && matchedIndustry.hasProjects) {
                statusBadge.textContent = '✅ 有项目记录';
                statusBadge.className = 'status-badge found';

                let html = `
                    <div style="margin-bottom: 1.5rem; padding: 1rem; background: var(--bg); border-radius: 8px;">
                        <strong>行业概况：</strong>共 ${matchedIndustry.projectCount} 个项目，累计融资规模 ${matchedIndustry.totalAmount}，覆盖企业 ${matchedIndustry.companies ? matchedIndustry.companies.length : 0} 家
                    </div>
                `;

                if (matchedIndustry.companies && matchedIndustry.companies.length > 0) {
                    html += `
                        <div style="margin-bottom: 1.5rem;">
                            <strong style="color: var(--primary);">代表性参与企业：</strong>
                            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem;">
                    `;
                    matchedIndustry.companies.forEach(company => {
                        html += `<span class="tag" onclick="quickCompanySearch('${company}')">${company}</span>`;
                    });
                    html += `</div></div>`;
                }

                html += '<div class="project-list">';
                matchedIndustry.projects.forEach(project => {
                    html += `
                        <div class="project-item">
                            <div class="project-header">
                                <div class="project-name">${project.name}</div>
                                <span class="project-status ${project.status}">${getStatusText(project.status)}</span>
                            </div>
                            <div class="project-desc">${project.participants || ''}</div>
                            <div class="project-meta">
                                <span>💰 融资规模：<strong>${project.amount}</strong></span>
                                <span>📅 年份：<strong>${project.year}</strong></span>
                            </div>
                        </div>
                    `;
                });
                html += '</div>';

                resultContent.innerHTML = html;
            } else {
                statusBadge.textContent = '❌ 暂无项目记录';
                statusBadge.className = 'status-badge not-found';
                resultContent.innerHTML = getEmptyState('该行业暂无供应链金融项目记录');
            }

            resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // ========== 企业查询 ==========
        function searchCompany() {
            const input = document.getElementById('companyInput');
            const company = input.value.trim();
            
            if (!company) {
                alert('请输入企业名称');
                return;
            }
            
            performCompanySearch(company);
        }

        function quickCompanySearch(company) {
            document.getElementById('companyInput').value = company;
            // 切换到企业查询标签
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            document.querySelector('.tab-btn:nth-child(2)').classList.add('active');
            document.getElementById('company-tab').classList.add('active');
            performCompanySearch(company);
        }

        function performCompanySearch(company) {
            const resultsSection = document.getElementById('companyResults');
            const resultTitle = document.getElementById('companyResultTitle');
            const statusBadge = document.getElementById('companyStatusBadge');
            const resultContent = document.getElementById('companyResultContent');

            // 模糊匹配
            let matchedCompany = null;
            let matchedKey = null;

            for (const key in companyData) {
                if (key.includes(company) || company.includes(key)) {
                    matchedCompany = companyData[key];
                    matchedKey = key;
                    break;
                }
            }

            resultsSection.classList.add('show');
            resultTitle.textContent = `${company} - 企业查询结果`;

            // 判断是否有内容（projects 有数据 或 有 serviceMode）
            var hasProjects = matchedCompany && (
                (matchedCompany.projects && matchedCompany.projects.length > 0) ||
                (matchedCompany.serviceMode && matchedCompany.projects !== undefined)
            );

            if (hasProjects) {
                statusBadge.textContent = '✅ 有项目记录';
                statusBadge.className = 'status-badge found';

                // 构建新增字段 HTML
                var extraFieldsHtml = '';
                if (matchedCompany.registrationTime) {
                    extraFieldsHtml += '<div class="company-extra-field"><span class="label">📅 注册时间：</span><span class="value">' + matchedCompany.registrationTime + '</span></div>';
                }
                if (matchedCompany.financingRound) {
                    extraFieldsHtml += '<div class="company-extra-field"><span class="label">💵 融资轮次：</span><span class="value">' + matchedCompany.financingRound + '</span></div>';
                }
                if (matchedCompany.companyScale) {
                    extraFieldsHtml += '<div class="company-extra-field"><span class="label">👥 企业规模：</span><span class="value">' + matchedCompany.companyScale + '</span></div>';
                }
                if (matchedCompany.upstreamDownstream) {
                    extraFieldsHtml += '<div class="company-extra-field"><span class="label">🔄 上下游情况：</span><span class="value">' + matchedCompany.upstreamDownstream + '</span></div>';
                }
                if (matchedCompany.financialProducts) {
                    extraFieldsHtml += '<div class="company-extra-field"><span class="label">🏦 对接金融产品：</span><span class="value">' + matchedCompany.financialProducts + '</span></div>';
                }
                if (matchedCompany.industryIntro) {
                    extraFieldsHtml += '<div class="company-extra-field industry-intro"><span class="label">📊 行业情况介绍：</span><span class="value">' + matchedCompany.industryIntro + '</span></div>';
                }

                var totalAmount = matchedCompany.totalAmount ? matchedCompany.totalAmount : '暂无数据';
                var projectCount = matchedCompany.projectCount ? matchedCompany.projectCount + '个' : '暂无';
                var firstYear = matchedCompany.firstProjectYear ? matchedCompany.firstProjectYear + '年' : '暂无';

                var html = `
                    <div class="company-info-card">
                        <div class="company-info">
                            <h3>🏢 ${matchedKey} <button onclick="openCompanyModal('${matchedKey}')" style="font-size:0.7rem;padding:0.2rem 0.7rem;background:var(--accent);color:white;border:none;border-radius:20px;cursor:pointer;vertical-align:middle;margin-left:0.5rem;">查看详情 →</button></h3>
                            <div class="meta">
                                <span>行业：${matchedCompany.industry}</span> · 
                                <span>首次参与：${firstYear}</span> · 
                                <span>项目数：${projectCount}</span>
                            </div>
                            ${extraFieldsHtml ? '<div class="company-extra-fields">' + extraFieldsHtml + '</div>' : ''}
                        </div>
                        <div class="company-stats">
                            <div class="big-number">${totalAmount}</div>
                            <div class="label">累计融资规模</div>
                        </div>
                    </div>
                `;

                // 如果公司有 serviceMode 但 projects 为空数组，显示公司级 serviceMode
                if (matchedCompany.serviceMode) {
                    html += `
                        <div style="margin-top: 1rem; padding: 1.5rem; background: linear-gradient(135deg, #f0fff4 0%, #e6fffa 100%); border-radius: 12px; border: 1px solid #c6f6d5;">
                            ${matchedCompany.serviceMode}
                        </div>
                    `;
                }

                html += '<div class="project-list">';
                matchedCompany.projects.forEach(project => {
                    html += `
                        <div class="project-item">
                            <div class="project-header">
                                <div class="project-name">${project.name}</div>
                                <span class="project-status ${project.status}">${getStatusText(project.status)}</span>
                            </div>
                            <div class="project-desc">${project.desc}</div>
                            <div class="project-meta">
                                <span>💰 融资规模：<strong>${project.amount}</strong></span>
                                <span>📅 年份：<strong>${project.year}</strong></span>
                                <span>🏦 合作银行：<strong>${project.bank}</strong></span>
                                <span>👔 企业角色：<strong>${project.role}</strong></span>
                            </div>
                            ${project.serviceMode ? `
                                <div style="margin-top: 1rem; padding: 1.5rem; background: linear-gradient(135deg, #f0fff4 0%, #e6fffa 100%); border-radius: 12px; border: 1px solid #c6f6d5;">
                                    ${project.serviceMode}
                                </div>
                            ` : ''}

                            ${project.timeline ? `
                                <div class="timeline">
                                    <div class="timeline-title">📜 项目时间线</div>
                                    <div class="timeline-items">
                                        ${project.timeline.map(t => `
                                            <span class="timeline-item">
                                                <span class="date">${t.date}</span> ${t.event}
                                            </span>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    `;
                });
                html += '</div>';

                resultContent.innerHTML = html;
            } else {
                // 企业存在但没有项目，显示基本信息
                statusBadge.textContent = '⚠️ 暂无供应链金融项目';
                statusBadge.className = 'status-badge not-found';

                var extraFieldsHtml2 = '';
                if (matchedCompany.registrationTime) {
                    extraFieldsHtml2 += '<div class="company-extra-field"><span class="label">📅 注册时间：</span><span class="value">' + matchedCompany.registrationTime + '</span></div>';
                }
                if (matchedCompany.financingRound) {
                    extraFieldsHtml2 += '<div class="company-extra-field"><span class="label">💵 融资轮次：</span><span class="value">' + matchedCompany.financingRound + '</span></div>';
                }
                if (matchedCompany.companyScale) {
                    extraFieldsHtml2 += '<div class="company-extra-field"><span class="label">👥 企业规模：</span><span class="value">' + matchedCompany.companyScale + '</span></div>';
                }
                if (matchedCompany.upstreamDownstream) {
                    extraFieldsHtml2 += '<div class="company-extra-field"><span class="label">🔄 上下游情况：</span><span class="value">' + matchedCompany.upstreamDownstream + '</span></div>';
                }
                if (matchedCompany.financialProducts) {
                    extraFieldsHtml2 += '<div class="company-extra-field"><span class="label">🏦 对接金融产品：</span><span class="value">' + matchedCompany.financialProducts + '</span></div>';
                }
                if (matchedCompany.industryIntro) {
                    extraFieldsHtml2 += '<div class="company-extra-field industry-intro"><span class="label">📊 行业情况介绍：</span><span class="value">' + matchedCompany.industryIntro + '</span></div>';
                }

                var html2 = `
                    <div class="company-info-card">
                        <div class="company-info">
                            <h3>🏢 ${matchedKey} <button onclick="openCompanyModal('${matchedKey}')" style="font-size:0.7rem;padding:0.2rem 0.7rem;background:var(--accent);color:white;border:none;border-radius:20px;cursor:pointer;vertical-align:middle;margin-left:0.5rem;">查看详情 →</button></h3>
                            <div class="meta">
                                <span>行业：${matchedCompany.industry}</span>
                            </div>
                            ${extraFieldsHtml2 ? '<div class="company-extra-fields">' + extraFieldsHtml2 + '</div>' : ''}
                        </div>
                    </div>
                `;

                if (matchedCompany.serviceMode) {
                    html2 += `
                        <div style="margin-top: 1.5rem; padding: 1.5rem; background: linear-gradient(135deg, #f0fff4 0%, #e6fffa 100%); border-radius: 12px; border: 1px solid #c6f6d5;">
                            ${matchedCompany.serviceMode}
                        </div>
                    `;
                } else {
                    html2 += getEmptyState('该企业暂无供应链金融项目记录，或企业名称可能有差异，请尝试其他关键词');
                }

                resultContent.innerHTML = html2;
            }

            resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // ========== 工具函数 ==========
        function getStatusText(status) {
            const statusMap = {
                'active': '进行中',
                'completed': '已完成',
                'pending': '审批中'
            };
            return statusMap[status] || status;
        }

        function getEmptyState(message) {
            return `
                <div class="empty-state">
                    <div class="icon">📭</div>
                    <h3>暂无记录</h3>
                    <p>${message}</p>
                </div>
            `;
        }


        // API_BASE: 自动检测当前协议和主机
const API_BASE = (function() {
    // 如果是本地开发（file协议或localhost/127），使用本地API
    if (window.location.protocol === 'file:' || 
        window.location.hostname === 'localhost' || 
        window.location.hostname === '127.0.0.1') {
        return 'https://quantum-blog-respond-deal.trycloudflare.com';
    }
    // 远程部署：使用 Cloudflare Quick Tunnel 临时地址（服务不稳定，仅供测试）
    return 'https://quantum-blog-respond-deal.trycloudflare.com';
})();

// 检测是否为远程部署（联网搜索需要本地服务器）
const IS_REMOTE_DEPLOY = window.location.hostname !== 'localhost' && 
                         window.location.hostname !== '127.0.0.1' && 
                         window.location.protocol !== 'file:';


        // ==========================================
        // 联网搜索（prosearch API）
        // ==========================================

        function performOnlineSearch() {
            var input = document.getElementById('companyInput');
            var company = input.value.trim();
            if (!company) { alert('请输入企业名称'); return; }
            
            // 远程部署时提示
            if (IS_REMOTE_DEPLOY) {
                showPageAlert(
                    '🌐 <b>联网搜索需要本地服务器</b><br><br>' +
                    '当前页面部署在远程服务器，联网搜索功能需要连接您的本地电脑。<br><br>' +
                    '请在本机运行以下命令启动服务器：<br>' +
                    '<code style="background:#fee;font-size:0.9em;padding:6px 12px;border-radius:6px;display:block;margin:8px 0;font-family:monospace;border:1px solid #f87171;">node C:/Users/Administrator/.qclaw/workspace/server.js</code>' +
                    '然后刷新本页面重试',
                    'server-down'
                );
                return;
            }
            
            showLoading('正在联网搜索 "' + company + '" 的供应链金融数据...');

            fetch(API_BASE + '/api/search', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ company: company })
            })
            .then(function(response) {
                // 检查 HTTP 状态码
                if (!response.ok) {
                    throw new Error('服务器错误: HTTP ' + response.status);
                }
                return response.json();
            })
            .then(function(result) {
                hideLoading();
                if (!result.success) { showPageAlert('搜索失败: ' + (result.message || '未知错误'), 'error'); return; }
                if (!result.data) { showPageAlert('未找到 "' + company + '" 的相关数据，请尝试其他关键词', 'warning'); return; }
                displayOnlineResult(result.data);
            })
            .catch(function(e) {
                hideLoading();
                var msg = e.message || '';
                // 识别各种网络错误
                var isConn = msg.includes('Failed to fetch') || msg.includes('NetworkError') || 
                             msg.includes('ERR_CONNECTION_REFUSED') || msg.includes('Network timeout') ||
                             msg.includes('空响应') || msg.includes('格式错误') || msg.includes('服务器错误');
                showPageAlert(
                    isConn
                        ? '🔌 <b>无法连接服务器</b><br><br>请确保本地 server.js 已启动：<br><code style="background:#fee;font-size:0.9em;padding:6px 12px;border-radius:6px;display:block;margin:8px 0;font-family:monospace;border:1px solid #f87171;">node C:/Users/Administrator/.qclaw/workspace/server.js</code><br>启动后刷新本页面重试'
                        : '⚠️ 搜索出错：' + msg + '<br><br>请确保后端服务已启动',
                    isConn ? 'server-down' : 'error'
                );
            });
        }

        function showPageAlert(msg, type) {
            var resultsEl = document.getElementById('companyResults');
            var badgeEl = document.getElementById('companyStatusBadge');
            var titleEl = document.getElementById('companyResultTitle');
            if (titleEl) titleEl.textContent = '联网搜索';
            if (badgeEl) {
                badgeEl.textContent = type === 'server-down' ? '⚠️ 服务器未运行' : (type === 'warning' ? '⚠️ 未找到' : '❌ 错误');
                badgeEl.className = 'status-badge not-found';
            }
            if (resultsEl) {
                var bg = type === 'server-down' ? '#fef2f2' : (type === 'warning' ? '#fffbeb' : '#fef2f2');
                var border = type === 'server-down' ? '#f87171' : (type === 'warning' ? '#fcd34d' : '#ef4444');
                resultsEl.innerHTML = '<div style="padding:2rem;text-align:center;border-radius:12px;background:' + bg + ';border:2px solid ' + border + ';margin:1rem 0;">' + msg + '</div>';
                resultsEl.classList.add('show');
                resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        function showLoading(msg) {
            var el = document.getElementById('companyResults');
            if (el) {
                el.innerHTML = '<div style="padding:3rem;text-align:center;">' +
                    '<div style="border:3px solid #e2e8f0;border-top:#805ad5 solid 3px;border-radius:50%;width:40px;height:40px;animation:spin 0.8s linear infinite;margin:0 auto 1rem;"></div>' +
                    '<p style="color:#666;">' + (msg || '加载中...') + '</p></div>';
                el.classList.add('show');
            }
        }

        function hideLoading() {}

        function displayOnlineResult(data) {
            if (!data) {
                var r = document.getElementById('companyResults');
                if (r) r.innerHTML = '<div class="empty-state"><div class="icon">📭</div><h3>暂无数据</h3><p>未找到相关供应链金融数据</p></div>';
                return;
            }
            var companyName = (data.companyName || '未知企业');
            var industry = (data.industry || '未知行业');
            var sources = data.sources || [];
            var warnings = data.warnings || [];

            function addField(label, key) {
                var v = data[key];
                if (v) return '<div class="company-extra-field"><span class="label">' + label + '</span><span class="value">' + v + '</span></div>';
                return '';
            }
            var extraFieldsHtml =
                addField('📅 注册时间：', 'registrationTime') +
                addField('💵 融资轮次：', 'financingRound') +
                addField('👥 企业规模：', 'companyScale') +
                addField('🔄 上下游情况：', 'upstreamDownstream') +
                addField('🏦 对接金融产品：', 'financialProducts');
            if (data.industryIntro) extraFieldsHtml += '<div class="company-extra-field industry-intro"><span class="label">📊 行业情况介绍：</span><span class="value">' + data.industryIntro + '</span></div>';

            var html = '<div class="company-info-card">';
            html += '<div class="company-info"><h3>🏢 ' + companyName + '</h3>';
            html += '<div class="meta"><span>行业：' + industry + '</span></div>';
            if (extraFieldsHtml) html += '<div class="company-extra-fields">' + extraFieldsHtml + '</div>';
            html += '</div>';
            html += '<div class="company-stats"><div class="big-number">' + sources.length + '</div><div class="label">数据来源数</div></div></div>';

            if (data.serviceMode) {
                var sm = data.serviceMode;
                if (sm.length > 500) sm = sm.slice(0, 497) + '...';
                // 简洁提示
                html += '<div style="margin-top:0.5rem;font-size:0.85em;color:#888;">📋 以上为核心信息，全文共 ' + data.serviceMode.length + ' 字</div>';
                html += '<div style="margin-top:1rem;padding:1.5rem;background:linear-gradient(135deg,#f0fff4 0%,#e6fffa 100%);border-radius:12px;border:1px solid #c6f6d5;">' + sm + '</div>';
            }            // 数据来源已隐藏（由 displayOnlineResult 中移除）
            if (warnings.length > 0) {
                html += '<div style="margin-top:1rem;padding:1rem;background:#fffbeb;border-radius:8px;border:1px solid #fcd34d;"><strong>⚠️ 提示：</strong>';
                warnings.forEach(function(w) { html += '<p style="margin:0.5rem 0 0">' + w + '</p>'; });
                html += '</div>';
            }
            if (!data.serviceMode && !extraFieldsHtml && sources.length === 0 && warnings.length === 0) {
                html += '<div class="empty-state"><div class="icon">📭</div><h3>暂无记录</h3><p>未找到与供应链金融相关的公开数据</p></div>';
            }

            var resultsEl = document.getElementById('companyResults');
            var badgeEl = document.getElementById('companyStatusBadge');
            var titleEl = document.getElementById('companyResultTitle');
            var tabEl = document.getElementById('company-tab');
            if (resultsEl) { resultsEl.innerHTML = html; resultsEl.classList.add('show'); }
            if (titleEl) titleEl.textContent = companyName + ' - 企业查询结果';
            if (badgeEl) {
                badgeEl.textContent = sources.length > 0 ? '✅ 有数据' : '⚠️ 数据有限';
                badgeEl.className = 'status-badge ' + (sources.length > 0 ? 'found' : 'not-found');
            }
            if (tabEl) {
                document.querySelectorAll('.tab-btn').forEach(function(btn) { btn.classList.remove('active'); });
                document.querySelectorAll('.tab-content').forEach(function(c) { c.classList.remove('active'); });
                var btns = document.querySelectorAll('.tab-btn');
                if (btns[1]) btns[1].classList.add('active');
                tabEl.classList.add('active');
            }
            if (resultsEl) resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // 初始化
        init();

        // ==========================================
        // 详情弹窗 Modal
        // ==========================================
        function openCompanyModal(companyKey) {
            var data = companyData[companyKey];
            if (!data) return;

            // 构建基础信息字段
            function mField(label, val) {
                if (!val) return '';
                return '<div class="company-extra-field"><span class="label">' + label + '</span><span class="value">' + val + '</span></div>';
            }
            var basicFields = mField('📅 注册时间：', data.registrationTime)
                + mField('💵 融资轮次：', data.financingRound)
                + mField('👥 企业规模：', data.companyScale)
                + mField('🔄 上下游情况：', data.upstreamDownstream)
                + mField('🏦 金融产品：', data.financialProducts)
                + mField('📊 行业介绍：', data.industryIntro);

            // 构建项目列表
            var projectHtml = '';
            if (data.projects && data.projects.length > 0) {
                data.projects.forEach(function(p) {
                    var statusMap = { 'active': '进行中', 'completed': '已完成', 'pending': '审批中' };
                    var statusText = statusMap[p.status] || p.status || '未知';
                    var statusClass = p.status === 'active' ? 'status-active' : (p.status === 'pending' ? 'status-pending' : 'status-completed');
                    projectHtml += '<div class="modal-project-item">' +
                        '<div class="modal-project-header">' +
                            '<span class="modal-project-name">' + (p.name || '') + '</span>' +
                            '<span class="project-status ' + statusClass + '">' + statusText + '</span>' +
                        '</div>' +
                        (p.desc ? '<div style="color:#718096;font-size:0.85rem;margin:0.3rem 0 0.5rem;">' + p.desc + '</div>' : '') +
                        '<div class="modal-project-meta">' +
                            (p.amount ? '<span>💰 ' + p.amount + '</span>' : '') +
                            (p.year ? '<span>📅 ' + p.year + '</span>' : '') +
                            (p.bank ? '<span>🏦 ' + p.bank + '</span>' : '') +
                            (p.role ? '<span>👔 ' + p.role + '</span>' : '') +
                        '</div>' +
                        (p.serviceMode ? '<div class="modal-service" style="margin-top:0.75rem;">' + p.serviceMode + '</div>' : '') +
                    '</div>';
                });
            } else {
                projectHtml = '<div style="color:var(--text-light);padding:1rem 0;text-align:center;">暂无项目记录</div>';
            }

            // 构建公司级 serviceMode
            var serviceHtml = '';
            if (data.serviceMode) {
                serviceHtml = '<div class="modal-section">' +
                    '<h4>🔐 金融服务详情</h4>' +
                    '<div class="modal-service">' + data.serviceMode + '</div>' +
                '</div>';
            }

            // 设置标题
            var modalTitle = document.getElementById('modalTitle');
            var modalBody = document.getElementById('modalBody');
            if (modalTitle) modalTitle.textContent = companyKey;

            // 组装内容
            var html = '<div class="modal-info-card">' +
                '<div class="company-info">' +
                    '<h3 style="color:var(--primary);margin-bottom:0.5rem;">🏢 ' + companyKey + '</h3>' +
                    '<div class="meta" style="margin-bottom:0.75rem;">' +
                        '<span>行业：' + (data.industry || '未知') + '</span>' +
                    '</div>' +
                    (basicFields ? '<div class="company-extra-fields">' + basicFields + '</div>' : '') +
                '</div>' +
                '<div class="company-stats">' +
                    '<div class="big-number">' + (data.totalAmount || '暂无数据') + '</div>' +
                    '<div class="label">累计融资规模</div>' +
                    '<div style="margin-top:0.75rem;text-align:center;font-size:0.85rem;color:var(--text-light);">' +
                        (data.projects ? data.projects.length + '个' : '暂无') + ' 项目' +
                    '</div>' +
                '</div>' +
            '</div>' +
            serviceHtml +
            '<div class="modal-section">' +
                '<h4>📋 供应链金融项目</h4>' +
                projectHtml +
            '</div>';

            if (modalBody) modalBody.innerHTML = html;

            // 显示弹窗
            var modal = document.getElementById('companyModal');
            if (modal) {
                modal.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        }

        function closeModal() {
            var modal = document.getElementById('companyModal');
            if (modal) {
                modal.classList.remove('show');
                document.body.style.overflow = '';
            }
        }

        // ESC 键关闭弹窗
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') closeModal();
        });
        </script>

    <!-- 详情弹窗 Modal -->
    <div id="companyModal" class="modal-overlay" onclick="if(event.target===this)closeModal()">
        <div class="modal-container">
            <div class="modal-header">
                <h2 id="modalTitle">🏢 企业详情</h2>
                <button class="modal-close" onclick="closeModal()" title="关闭 (ESC)">×</button>
            </div>
            <div class="modal-body" id="modalBody">
                <!-- 动态填充 -->
            </div>
        </div>
    </div>
</body>
</html>