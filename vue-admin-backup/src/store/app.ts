import { defineStore } from 'pinia'

interface AppState {
  language: 'zh' | 'en'
  theme: 'light' | 'dark'
  sidebarCollapsed: boolean
  currentClient: any
  productInfo: any
  statistics: {
    totalClients: number
    activeDeals: number
    conversionRate: number
    monthlyRevenue: number
  }
}

export const useAppStore = defineStore('app', {
  state: (): AppState => ({
    language: 'zh',
    theme: 'light',
    sidebarCollapsed: false,
    currentClient: null,
    productInfo: {
      name: 'SalesNail',
      version: '2.0',
      company: 'Long Arena',
      features: [
        {
          id: 1,
          title: '智能客户管理',
          description: '通过AI分析客户行为，预测购买意向',
          icon: 'User',
          highlight: true
        },
        {
          id: 2,
          title: '销售自动化',
          description: '自动化销售流程，提高工作效率',
          icon: 'Setting',
          highlight: true
        },
        {
          id: 3,
          title: '数据分析',
          description: '实时销售数据分析和报表生成',
          icon: 'DataAnalysis',
          highlight: false
        },
        {
          id: 4,
          title: '团队协作',
          description: '销售团队协作和任务分配',
          icon: 'Connection',
          highlight: false
        }
      ]
    },
    statistics: {
      totalClients: 1258,
      activeDeals: 89,
      conversionRate: 32.5,
      monthlyRevenue: 125600
    }
  }),
  
  getters: {
    isZh: (state) => state.language === 'zh'
  },
  
  actions: {
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    },
    
    setLanguage(lang: 'zh' | 'en') {
      this.language = lang
    },
    
    setTheme(theme: 'light' | 'dark') {
      this.theme = theme
    },
    
    setCurrentClient(client: any) {
      this.currentClient = client
    },
    
    updateStatistics(stats: Partial<AppState['statistics']>) {
      this.statistics = { ...this.statistics, ...stats }
    }
  }
})