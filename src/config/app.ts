/**
 * 应用配置文件
 * 区分系统（SiliconSpine）和展示的产品（SalesNail）
 */

export const appConfig = {
  // 系统信息
  system: {
    name: 'SiliconSpine',
    description: '智能产品演示平台',
    version: '1.0.0',
    copyright: '© 2024 SiliconSpine Presentation System'
  },
  
  // 目标产品信息
  product: {
    name: 'SalesNail',
    company: 'Long Arena',
    website: 'www.long-arena.com',
    description: '智能销售加速平台',
    slogan: '助力企业提升销售效率'
  },
  
  // 展示配置
  presentation: {
    defaultLanguage: 'zh-CN',
    supportedLanguages: ['zh-CN', 'en'],
    enableRecording: true,
    enableExport: true,
    exportFormats: ['PDF', 'Word', 'PPT']
  },
  
  // 功能开关
  features: {
    dashboard: true,
    productShow: true,
    docGenerator: true,
    demo: true,
    channels: true,
    multiProduct: false // 未来支持多产品展示
  }
}

export default appConfig