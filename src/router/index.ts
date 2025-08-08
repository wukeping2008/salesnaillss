import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import Layout from '@/components/layout/Layout.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard/index.vue'),
        meta: { title: '工作台', icon: 'Monitor' }
      },
      {
        path: 'product-show',
        name: 'ProductShow',
        component: () => import('@/views/ProductShow/index.vue'),
        meta: { title: '产品展示', icon: 'Present' }
      },
      {
        path: 'doc-generator',
        name: 'DocGenerator',
        component: () => import('@/views/DocGenerator/index.vue'),
        meta: { title: '文档生成', icon: 'Document' }
      },
      {
        path: 'demo',
        name: 'Demo',
        component: () => import('@/views/Demo/index.vue'),
        meta: { title: '产品演示', icon: 'VideoPlay' }
      },
      {
        path: 'channels',
        name: 'Channels',
        component: () => import('@/views/Channels/index.vue'),
        meta: { title: '渠道管理', icon: 'Connection' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router