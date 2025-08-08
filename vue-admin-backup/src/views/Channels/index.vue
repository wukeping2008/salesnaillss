<template>
  <div class="channels-page">
    <!-- Header with Actions -->
    <div class="page-header">
      <div>
        <h1>销售渠道管理</h1>
        <p>管理和分析您的销售渠道，优化渠道策略</p>
      </div>
      <div class="header-actions">
        <el-button @click="exportData">
          <el-icon><Download /></el-icon>
          导出数据
        </el-button>
        <el-button type="primary" @click="showAddChannel = true">
          <el-icon><Plus /></el-icon>
          添加渠道
        </el-button>
      </div>
    </div>
    
    <!-- Channel Statistics -->
    <el-row :gutter="20" class="channel-stats">
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card>
          <el-statistic :value="channelStats.total">
            <template #title>
              <span class="stat-title">总渠道数</span>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card>
          <el-statistic :value="channelStats.active">
            <template #title>
              <span class="stat-title">活跃渠道</span>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card>
          <el-statistic :value="channelStats.revenue" prefix="¥">
            <template #title>
              <span class="stat-title">渠道总收入</span>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card>
          <el-statistic :value="channelStats.conversionRate" suffix="%">
            <template #title>
              <span class="stat-title">平均转化率</span>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- Channels Table -->
    <el-card class="channels-table">
      <template #header>
        <div class="table-header">
          <span>渠道列表</span>
          <el-input
            v-model="searchQuery"
            placeholder="搜索渠道..."
            :prefix-icon="Search"
            style="width: 300px"
          />
        </div>
      </template>
      
      <el-table
        :data="filteredChannels"
        style="width: 100%"
        :default-sort="{ prop: 'revenue', order: 'descending' }"
      >
        <el-table-column prop="name" label="渠道名称" width="200">
          <template #default="scope">
            <div class="channel-name">
              <el-tag :type="getChannelType(scope.row.type)" size="small">
                {{ scope.row.type }}
              </el-tag>
              <span>{{ scope.row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'active' ? 'success' : 'info'">
              {{ scope.row.status === 'active' ? '活跃' : '暂停' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="leads" label="潜在客户" width="120" sortable />
        <el-table-column prop="conversions" label="转化数" width="100" sortable />
        <el-table-column prop="conversionRate" label="转化率" width="120" sortable>
          <template #default="scope">
            <el-progress
              :percentage="scope.row.conversionRate"
              :stroke-width="6"
              :color="getProgressColor(scope.row.conversionRate)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="revenue" label="收入" width="150" sortable>
          <template #default="scope">
            ¥{{ scope.row.revenue.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="roi" label="ROI" width="100" sortable>
          <template #default="scope">
            <span :class="scope.row.roi > 0 ? 'text-success' : 'text-danger'">
              {{ scope.row.roi > 0 ? '+' : '' }}{{ scope.row.roi }}%
            </span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="viewChannel(scope.row)">
              查看
            </el-button>
            <el-button size="small" @click="editChannel(scope.row)">
              编辑
            </el-button>
            <el-button size="small" type="danger" @click="deleteChannel(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <!-- Channel Performance Chart -->
    <el-row :gutter="20" class="mt-6">
      <el-col :xs="24" :lg="16">
        <el-card>
          <template #header>
            <span>渠道表现趋势</span>
          </template>
          <div ref="performanceChart" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="8">
        <el-card>
          <template #header>
            <span>渠道收入分布</span>
          </template>
          <div ref="distributionChart" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- Add Channel Dialog -->
    <el-dialog
      v-model="showAddChannel"
      title="添加新渠道"
      width="600px"
    >
      <el-form :model="newChannel" label-width="100px">
        <el-form-item label="渠道名称">
          <el-input v-model="newChannel.name" placeholder="输入渠道名称" />
        </el-form-item>
        <el-form-item label="渠道类型">
          <el-select v-model="newChannel.type" placeholder="选择类型" style="width: 100%">
            <el-option label="直销" value="direct" />
            <el-option label="代理商" value="agent" />
            <el-option label="线上" value="online" />
            <el-option label="合作伙伴" value="partner" />
          </el-select>
        </el-form-item>
        <el-form-item label="负责人">
          <el-input v-model="newChannel.manager" placeholder="输入负责人姓名" />
        </el-form-item>
        <el-form-item label="目标收入">
          <el-input-number
            v-model="newChannel.targetRevenue"
            :min="0"
            :step="10000"
            placeholder="设置目标收入"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="描述">
          <el-input
            v-model="newChannel.description"
            type="textarea"
            :rows="3"
            placeholder="输入渠道描述"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddChannel = false">取消</el-button>
        <el-button type="primary" @click="addChannel">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as echarts from 'echarts'
import { Search, Download, Plus } from '@element-plus/icons-vue'

const searchQuery = ref('')
const showAddChannel = ref(false)
const performanceChart = ref<HTMLElement>()
const distributionChart = ref<HTMLElement>()

const channelStats = ref({
  total: 12,
  active: 9,
  revenue: 1856000,
  conversionRate: 28.5
})

const channels = ref([
  {
    id: 1,
    name: '官网直销',
    type: 'direct',
    status: 'active',
    leads: 450,
    conversions: 126,
    conversionRate: 28,
    revenue: 450000,
    roi: 156
  },
  {
    id: 2,
    name: '华东代理商',
    type: 'agent',
    status: 'active',
    leads: 320,
    conversions: 89,
    conversionRate: 27.8,
    revenue: 380000,
    roi: 142
  },
  {
    id: 3,
    name: '淘宝店铺',
    type: 'online',
    status: 'active',
    leads: 680,
    conversions: 156,
    conversionRate: 22.9,
    revenue: 290000,
    roi: 98
  },
  {
    id: 4,
    name: '战略合作伙伴A',
    type: 'partner',
    status: 'active',
    leads: 200,
    conversions: 68,
    conversionRate: 34,
    revenue: 520000,
    roi: 189
  },
  {
    id: 5,
    name: '华南代理商',
    type: 'agent',
    status: 'paused',
    leads: 150,
    conversions: 32,
    conversionRate: 21.3,
    revenue: 150000,
    roi: 67
  },
  {
    id: 6,
    name: '京东自营',
    type: 'online',
    status: 'active',
    leads: 420,
    conversions: 98,
    conversionRate: 23.3,
    revenue: 210000,
    roi: 112
  }
])

const newChannel = ref({
  name: '',
  type: '',
  manager: '',
  targetRevenue: 0,
  description: ''
})

const filteredChannels = computed(() => {
  if (!searchQuery.value) return channels.value
  return channels.value.filter(channel =>
    channel.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const getChannelType = (type: string) => {
  const types: Record<string, string> = {
    direct: 'primary',
    agent: 'success',
    online: 'warning',
    partner: 'info'
  }
  return types[type] || 'info'
}

const getProgressColor = (percentage: number) => {
  if (percentage < 20) return '#ef4444'
  if (percentage < 30) return '#f59e0b'
  return '#10b981'
}

const initCharts = () => {
  // Performance Chart
  if (performanceChart.value) {
    const chart = echarts.init(performanceChart.value)
    const option = {
      tooltip: {
        trigger: 'axis'
      },
      legend: {
        data: ['直销', '代理商', '线上', '合作伙伴']
      },
      xAxis: {
        type: 'category',
        data: ['1月', '2月', '3月', '4月', '5月', '6月']
      },
      yAxis: {
        type: 'value',
        name: '收入（万元）'
      },
      series: [
        {
          name: '直销',
          type: 'line',
          data: [35, 42, 38, 45, 48, 52],
          smooth: true
        },
        {
          name: '代理商',
          type: 'line',
          data: [28, 32, 35, 38, 36, 40],
          smooth: true
        },
        {
          name: '线上',
          type: 'line',
          data: [20, 25, 28, 32, 35, 38],
          smooth: true
        },
        {
          name: '合作伙伴',
          type: 'line',
          data: [15, 18, 22, 25, 28, 32],
          smooth: true
        }
      ]
    }
    chart.setOption(option)
    
    window.addEventListener('resize', () => {
      chart.resize()
    })
  }
  
  // Distribution Chart
  if (distributionChart.value) {
    const chart = echarts.init(distributionChart.value)
    const option = {
      tooltip: {
        trigger: 'item'
      },
      series: [
        {
          name: '收入分布',
          type: 'pie',
          radius: '50%',
          data: [
            { value: 450, name: '直销' },
            { value: 530, name: '代理商' },
            { value: 500, name: '线上' },
            { value: 520, name: '合作伙伴' }
          ],
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          }
        }
      ]
    }
    chart.setOption(option)
    
    window.addEventListener('resize', () => {
      chart.resize()
    })
  }
}

const exportData = () => {
  ElMessage.success('正在导出渠道数据...')
}

const viewChannel = (channel: any) => {
  ElMessage.info(`查看渠道: ${channel.name}`)
}

const editChannel = (channel: any) => {
  ElMessage.info(`编辑渠道: ${channel.name}`)
}

const deleteChannel = (channel: any) => {
  ElMessageBox.confirm(
    `确定要删除渠道 "${channel.name}" 吗？`,
    '确认删除',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    ElMessage.success('渠道已删除')
  })
}

const addChannel = () => {
  if (!newChannel.value.name || !newChannel.value.type) {
    ElMessage.warning('请填写必要信息')
    return
  }
  ElMessage.success('渠道添加成功')
  showAddChannel.value = false
  // Reset form
  newChannel.value = {
    name: '',
    type: '',
    manager: '',
    targetRevenue: 0,
    description: ''
  }
}

onMounted(() => {
  nextTick(() => {
    initCharts()
  })
})
</script>

<style lang="scss" scoped>
.channels-page {
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    
    h1 {
      margin: 0 0 8px 0;
      font-size: 28px;
    }
    
    p {
      margin: 0;
      color: var(--text-secondary);
    }
    
    .header-actions {
      display: flex;
      gap: 12px;
    }
  }
  
  .channel-stats {
    margin-bottom: 24px;
    
    .stat-title {
      color: var(--text-secondary);
      font-size: 14px;
    }
    
    :deep(.el-statistic__number) {
      font-size: 24px;
      font-weight: 600;
    }
  }
  
  .channels-table {
    margin-bottom: 24px;
    
    .table-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .channel-name {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .text-success {
      color: var(--success-color);
    }
    
    .text-danger {
      color: var(--danger-color);
    }
  }
  
  .chart-container {
    height: 300px;
  }
}

.mt-6 {
  margin-top: 24px;
}
</style>