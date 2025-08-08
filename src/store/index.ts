import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    sidebarCollapsed: false,
    currentTheme: 'light',
    userInfo: {
      name: '销售经理',
      role: 'admin',
      avatar: ''
    }
  }),
  
  actions: {
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    },
    
    setTheme(theme: 'light' | 'dark') {
      this.currentTheme = theme
    },
    
    setUserInfo(info: any) {
      this.userInfo = { ...this.userInfo, ...info }
    }
  }
})