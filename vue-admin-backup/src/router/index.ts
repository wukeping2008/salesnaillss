import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/Dashboard/index.vue'),
    meta: { title: '仪表板', icon: 'Dashboard' }
  },
  {
    path: '/product',
    name: 'ProductShow',
    component: () => import('../views/ProductShow/index.vue'),
    meta: { title: '产品展示', icon: 'Box' }
  },
  {
    path: '/document',
    name: 'DocGenerator',
    component: () => import('../views/DocGenerator/index.vue'),
    meta: { title: '文档生成', icon: 'Document' }
  },
  {
    path: '/demo',
    name: 'Demo',
    component: () => import('../views/Demo/index.vue'),
    meta: { title: '产品演示', icon: 'Monitor' }
  },
  {
    path: '/channels',
    name: 'Channels',
    component: () => import('../views/Channels/index.vue'),
    meta: { title: '渠道管理', icon: 'Connection' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = `SalesNail - ${to.meta.title || 'Sales Tool'}`
  next()
})

export default router