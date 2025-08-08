import { defineStore } from 'pinia'

interface Feature {
  id: string
  title: string
  description: string
  icon: string
  category: string
  details?: string[]
}

interface Product {
  id: string
  name: string
  description: string
  features: Feature[]
  advantages: string[]
  useCases: string[]
}

export const useProductStore = defineStore('product', {
  state: () => ({
    currentProduct: {
      id: 'salesnail',
      name: 'SalesNail',
      description: '智能销售加速平台，助力企业提升销售效率',
      features: [
        {
          id: 'f1',
          title: '智能线索管理',
          description: 'AI驱动的线索评分和分配系统，自动识别高质量商机',
          icon: 'DataAnalysis',
          category: '线索管理',
          details: [
            '多渠道线索采集（网站、社交媒体、活动、广告）',
            'AI智能线索评分（0-100分）',
            '自动线索分配规则引擎',
            '线索去重与清洗',
            '线索培育工作流'
          ]
        },
        {
          id: 'f2',
          title: '销售自动化',
          description: '自动化销售流程，减少重复性工作，让销售专注于客户沟通',
          icon: 'Setting',
          category: '自动化',
          details: [
            '销售流程自动化配置',
            '邮件/短信自动发送',
            '任务自动创建与提醒',
            '报价单自动生成',
            '合同审批流程自动化'
          ]
        },
        {
          id: 'f3',
          title: '实时数据分析',
          description: '实时销售数据看板，洞察销售趋势，优化销售策略',
          icon: 'TrendCharts',
          category: '数据分析',
          details: [
            '实时销售漏斗分析',
            '团队业绩排行榜',
            '销售预测与目标追踪',
            '转化率分析',
            '客户行为分析'
          ]
        },
        {
          id: 'f4',
          title: '客户360°画像',
          description: '全方位客户视图，深入了解客户需求，提供个性化服务',
          icon: 'User',
          category: '客户管理',
          details: [
            '客户基本信息管理',
            '沟通历史记录',
            '购买历史与偏好',
            '客户标签系统',
            '客户价值评估'
          ]
        },
        {
          id: 'f5',
          title: 'AI销售助手',
          description: '智能销售助手，提供实时销售建议和话术推荐',
          icon: 'ChatDotRound',
          category: 'AI智能',
          details: [
            '智能话术推荐',
            '最佳联系时间预测',
            '成交概率预测',
            '异常交易预警',
            '智能销售建议'
          ]
        },
        {
          id: 'f6',
          title: '移动CRM',
          description: '随时随地管理客户，不错过任何商机',
          icon: 'Cellphone',
          category: '移动办公',
          details: [
            'iOS/Android原生应用',
            '离线数据同步',
            '移动拜访签到',
            '语音转文字记录',
            '移动审批流程'
          ]
        },
        {
          id: 'f7',
          title: '协同办公',
          description: '团队协作无缝对接，信息实时共享',
          icon: 'Connection',
          category: '团队协作',
          details: [
            '团队日历共享',
            '内部即时通讯',
            '文档协同编辑',
            '任务分配与追踪',
            '团队知识库'
          ]
        },
        {
          id: 'f8',
          title: '集成生态',
          description: '无缝集成企业现有系统，打通数据孤岛',
          icon: 'Grid',
          category: '系统集成',
          details: [
            '企业微信/钉钉集成',
            'ERP/财务系统对接',
            '营销自动化平台集成',
            '呼叫中心系统对接',
            'API开放平台'
          ]
        }
      ],
      advantages: [
        '提升销售效率40%',
        '缩短销售周期25%',
        '提高成交率30%',
        '降低获客成本35%',
        '客户满意度提升45%',
        '销售预测准确率达85%'
      ],
      useCases: [
        'B2B软件销售',
        '企业服务销售',
        '金融产品销售',
        '教育培训销售',
        '医疗器械销售',
        '工业品销售'
      ]
    } as Product,
    
    competitors: [
      { name: 'Salesforce', weaknesses: ['价格昂贵', '实施复杂', '本地化不足'] },
      { name: 'HubSpot', weaknesses: ['功能单一', '定制化差', '集成困难'] },
      { name: '纷享销客', weaknesses: ['产品老旧', '用户体验差', '技术支持弱'] }
    ]
  }),
  
  actions: {
    updateProduct(product: Partial<Product>) {
      this.currentProduct = { ...this.currentProduct, ...product }
    },
    
    addFeature(feature: Feature) {
      this.currentProduct.features.push(feature)
    },
    
    removeFeature(featureId: string) {
      const index = this.currentProduct.features.findIndex(f => f.id === featureId)
      if (index > -1) {
        this.currentProduct.features.splice(index, 1)
      }
    }
  }
})