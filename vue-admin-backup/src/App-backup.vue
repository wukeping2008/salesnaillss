<template>
  <el-config-provider :locale="locale">
    <div id="app" :data-theme="appStore.theme">
      <el-container class="main-container">
        <!-- Sidebar -->
        <el-aside :width="appStore.sidebarCollapsed ? '64px' : '240px'" class="sidebar">
          <div class="logo-container">
            <div class="logo-img">SN</div>
            <transition name="fade">
              <h1 v-if="!appStore.sidebarCollapsed" class="logo-text">SalesNail</h1>
            </transition>
          </div>
          
          <el-menu
            :default-active="$route.path"
            :collapse="appStore.sidebarCollapsed"
            :collapse-transition="false"
            router
            class="sidebar-menu"
          >
            <el-menu-item
              v-for="route in menuRoutes"
              :key="route.path"
              :index="route.path"
            >
              <el-icon>
                <component :is="getIcon(route.meta?.icon)" />
              </el-icon>
              <template #title>{{ route.meta?.title }}</template>
            </el-menu-item>
          </el-menu>
        </el-aside>
        
        <!-- Main Content -->
        <el-container>
          <!-- Header -->
          <el-header class="header">
            <div class="header-left">
              <el-button
                :icon="appStore.sidebarCollapsed ? Expand : Fold"
                circle
                @click="appStore.toggleSidebar"
              />
              <el-breadcrumb separator="/" class="ml-4">
                <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
                <el-breadcrumb-item v-if="$route.meta?.title">
                  {{ $route.meta.title }}
                </el-breadcrumb-item>
              </el-breadcrumb>
            </div>
            
            <div class="header-right">
              <el-button
                :icon="appStore.theme === 'light' ? Moon : Sunny"
                circle
                @click="toggleTheme"
              />
              <el-dropdown class="ml-3">
                <el-button circle>
                  <el-icon><User /></el-icon>
                </el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item>个人信息</el-dropdown-item>
                    <el-dropdown-item>设置</el-dropdown-item>
                    <el-dropdown-item divided>退出登录</el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </div>
          </el-header>
          
          <!-- Main Area -->
          <el-main class="main-content">
            <router-view v-slot="{ Component }">
              <transition name="fade-transform" mode="out-in">
                <component :is="Component" />
              </transition>
            </router-view>
          </el-main>
        </el-container>
      </el-container>
    </div>
  </el-config-provider>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from './store/app'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import en from 'element-plus/es/locale/lang/en'
import {
  Expand,
  Fold,
  Moon,
  Sunny,
  User,
  DataBoard,
  Box,
  Document,
  Monitor,
  Connection
} from '@element-plus/icons-vue'

const route = useRoute()
const appStore = useAppStore()

const locale = computed(() => appStore.language === 'zh' ? zhCn : en)

const menuRoutes = [
  { path: '/dashboard', meta: { title: '仪表板', icon: 'DataBoard' } },
  { path: '/product', meta: { title: '产品展示', icon: 'Box' } },
  { path: '/document', meta: { title: '文档生成', icon: 'Document' } },
  { path: '/demo', meta: { title: '产品演示', icon: 'Monitor' } },
  { path: '/channels', meta: { title: '渠道管理', icon: 'Connection' } }
]

const getIcon = (name: string) => {
  const icons: Record<string, any> = {
    DataBoard,
    Box,
    Document,
    Monitor,
    Connection
  }
  return icons[name] || DataBoard
}

const toggleTheme = () => {
  appStore.setTheme(appStore.theme === 'light' ? 'dark' : 'light')
}
</script>

<style lang="scss" scoped>
.main-container {
  height: 100vh;
  background-color: var(--bg-secondary);
}

.sidebar {
  background-color: var(--bg-primary);
  border-right: 1px solid var(--border-color);
  transition: width 0.3s;
  
  .logo-container {
    height: 60px;
    display: flex;
    align-items: center;
    padding: 0 20px;
    border-bottom: 1px solid var(--border-color);
    
    .logo-img {
      width: 32px;
      height: 32px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      flex-shrink: 0;
    }
    
    .logo-text {
      margin-left: 12px;
      font-size: 20px;
      font-weight: 600;
      color: var(--primary-color);
      white-space: nowrap;
    }
  }
  
  .sidebar-menu {
    border: none;
    background-color: transparent;
  }
}

.header {
  background-color: var(--bg-primary);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  
  .header-left,
  .header-right {
    display: flex;
    align-items: center;
  }
}

.main-content {
  padding: 20px;
  overflow-y: auto;
}

.fade-transform-enter-active,
.fade-transform-leave-active {
  transition: all 0.3s;
}

.fade-transform-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
