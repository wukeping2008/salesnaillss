<template>
  <div class="dashboard">
    <!-- Statistics Cards -->
    <el-row :gutter="20" class="mb-6">
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card class="stat-card">
          <el-statistic :value="appStore.statistics.totalClients">
            <template #title>
              <div class="stat-title">
                <el-icon><User /></el-icon>
                <span>总客户数</span>
              </div>
            </template>
            <template #suffix>
              <el-tag type="success" size="small">+12.5%</el-tag>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card class="stat-card">
          <el-statistic :value="appStore.statistics.activeDeals">
            <template #title>
              <div class="stat-title">
                <el-icon><ShoppingCart /></el-icon>
                <span>活跃交易</span>
              </div>
            </template>
            <template #suffix>
              <el-tag type="warning" size="small">进行中</el-tag>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card class="stat-card">
          <el-statistic :value="appStore.statistics.conversionRate" suffix="%">
            <template #title>
              <div class="stat-title">
                <el-icon><TrendCharts /></el-icon>
                <span>转化率</span>
              </div>
            </template>
            <template #suffix>
              <span style="margin-left: 8px">%</span>
              <el-tag type="info" size="small">本月</el-tag>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card class="stat-card">
          <el-statistic :value="appStore.statistics.monthlyRevenue" prefix="¥">
            <template #title>
              <div class="stat-title">
                <el-icon><Money /></el-icon>
                <span>月收入</span>
              </div>
            </template>
            <template #suffix>
              <el-tag type="danger" size="small">+28.3%</el-tag>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- Charts Row -->
    <el-row :gutter="20" class="mb-6">
      <el-col :xs="24" :lg="16">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>销售趋势</span>
              <el-radio-group v-model="chartPeriod" size="small">
                <el-radio-button label="week">周</el-radio-button>
                <el-radio-button label="month">月</el-radio-button>
                <el-radio-button label="year">年</el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div ref="salesChart" class="chart-container"></div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="8">
        <el-card>
          <template #header>
            <span>渠道分布</span>
          </template>
          <div ref="channelChart" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- Recent Activities -->
    <el-row :gutter="20">
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header>
            <span>最近活动</span>
          </template>
          <el-timeline>
            <el-timeline-item
              v-for="activity in recentActivities"
              :key="activity.id"
              :timestamp="activity.time"
              :type="activity.type"
              placement="top"
            >
              <div class="activity-content">
                <h4>{{ activity.title }}</h4>
                <p>{{ activity.content }}</p>
              </div>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>待办任务</span>
              <el-button type="primary" size="small" link>查看全部</el-button>
            </div>
          </template>
          <div class="todo-list">
            <div v-for="task in todoTasks" :key="task.id" class="todo-item">
              <el-checkbox v-model="task.completed">
                <div class="todo-content">
                  <span :class="{ 'line-through': task.completed }">{{ task.title }}</span>
                  <el-tag :type="task.priority" size="small">{{ task.priorityText }}</el-tag>
                </div>
              </el-checkbox>
              <div class="todo-meta">
                <el-icon><Clock /></el-icon>
                <span>{{ task.deadline }}</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { useAppStore } from '../../store/app'
import * as echarts from 'echarts'
import {
  User,
  ShoppingCart,
  TrendCharts,
  Money,
  Clock
} from '@element-plus/icons-vue'

const appStore = useAppStore()
const chartPeriod = ref('month')
const salesChart = ref<HTMLElement>()
const channelChart = ref<HTMLElement>()

const recentActivities = ref([
  {
    id: 1,
    title: '新客户注册',
    content: '科技有限公司完成注册流程',
    time: '2024-01-07 14:30',
    type: 'success'
  },
  {
    id: 2,
    title: '交易完成',
    content: '与创新科技签订年度合同',
    time: '2024-01-07 10:15',
    type: 'primary'
  },
  {
    id: 3,
    title: '产品演示',
    content: '为潜在客户进行产品演示',
    time: '2024-01-06 16:00',
    type: 'warning'
  }
])

const todoTasks = ref([
  {
    id: 1,
    title: '跟进大客户项目',
    completed: false,
    priority: 'danger',
    priorityText: '高',
    deadline: '今天 18:00'
  },
  {
    id: 2,
    title: '准备周会报告',
    completed: false,
    priority: 'warning',
    priorityText: '中',
    deadline: '明天 10:00'
  },
  {
    id: 3,
    title: '更新客户资料',
    completed: true,
    priority: 'info',
    priorityText: '低',
    deadline: '本周五'
  }
])

const initCharts = () => {
  // Sales Chart
  if (salesChart.value) {
    const chart = echarts.init(salesChart.value)
    const option = {
      tooltip: {
        trigger: 'axis'
      },
      xAxis: {
        type: 'category',
        data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月']
      },
      yAxis: {
        type: 'value',
        name: '销售额（万元）'
      },
      series: [
        {
          name: '销售额',
          type: 'line',
          smooth: true,
          data: [120, 132, 101, 134, 90, 230, 210],
          areaStyle: {
            opacity: 0.3
          }
        }
      ],
      color: ['#3b82f6']
    }
    chart.setOption(option)
    
    // Responsive
    window.addEventListener('resize', () => {
      chart.resize()
    })
  }
  
  // Channel Chart
  if (channelChart.value) {
    const chart = echarts.init(channelChart.value)
    const option = {
      tooltip: {
        trigger: 'item'
      },
      legend: {
        bottom: '0%',
        left: 'center'
      },
      series: [
        {
          name: '渠道',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 20,
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: [
            { value: 335, name: '直销' },
            { value: 310, name: '代理商' },
            { value: 234, name: '线上' },
            { value: 135, name: '合作伙伴' }
          ]
        }
      ],
      color: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']
    }
    chart.setOption(option)
    
    // Responsive
    window.addEventListener('resize', () => {
      chart.resize()
    })
  }
}

onMounted(() => {
  nextTick(() => {
    initCharts()
  })
})
</script>

<style lang="scss" scoped>
.dashboard {
  .stat-card {
    height: 100%;
    
    .stat-title {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-secondary);
      font-size: 14px;
      
      .el-icon {
        font-size: 18px;
      }
    }
    
    :deep(.el-statistic__number) {
      font-size: 28px;
      font-weight: 600;
    }
  }
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .chart-container {
    height: 300px;
  }
  
  .activity-content {
    h4 {
      margin: 0 0 4px 0;
      font-size: 14px;
      font-weight: 600;
    }
    
    p {
      margin: 0;
      color: var(--text-secondary);
      font-size: 13px;
    }
  }
  
  .todo-list {
    .todo-item {
      padding: 12px 0;
      border-bottom: 1px solid var(--border-color);
      
      &:last-child {
        border-bottom: none;
      }
      
      .todo-content {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 4px;
        
        .line-through {
          text-decoration: line-through;
          opacity: 0.6;
        }
      }
      
      .todo-meta {
        display: flex;
        align-items: center;
        gap: 4px;
        margin-left: 24px;
        color: var(--text-secondary);
        font-size: 12px;
      }
    }
  }
}

.mb-6 {
  margin-bottom: 24px;
}
</style>