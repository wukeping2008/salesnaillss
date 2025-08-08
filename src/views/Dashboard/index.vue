<template>
  <div class="dashboard-container">
    <div class="dashboard-header">
      <h1 class="page-title">工作台</h1>
      <p class="page-desc">欢迎使用 SiliconSpine 演示系统 - 展示 SalesNail 产品</p>
    </div>
    
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stat-cards">
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
              <el-icon><User /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">1,234</div>
              <div class="stat-label">潜在客户</div>
            </div>
          </div>
          <div class="stat-footer">
            <span class="trend up">+12.5%</span>
            <span>较上月</span>
          </div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">86</div>
              <div class="stat-label">生成文档</div>
            </div>
          </div>
          <div class="stat-footer">
            <span class="trend up">+23.1%</span>
            <span>较上月</span>
          </div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
              <el-icon><VideoPlay /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">342</div>
              <div class="stat-label">产品演示</div>
            </div>
          </div>
          <div class="stat-footer">
            <span class="trend down">-5.4%</span>
            <span>较上月</span>
          </div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);">
              <el-icon><TrendCharts /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">45.2%</div>
              <div class="stat-label">转化率</div>
            </div>
          </div>
          <div class="stat-footer">
            <span class="trend up">+8.3%</span>
            <span>较上月</span>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 图表区域 -->
    <el-row :gutter="20" class="chart-area">
      <el-col :xs="24" :lg="16">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>销售趋势</span>
              <el-radio-group v-model="chartPeriod" size="small">
                <el-radio-button label="week">本周</el-radio-button>
                <el-radio-button label="month">本月</el-radio-button>
                <el-radio-button label="year">本年</el-radio-button>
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
    
    <!-- 快捷操作 -->
    <el-card class="quick-actions">
      <template #header>
        <span>快捷操作</span>
      </template>
      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="6">
          <div class="action-item" @click="navigateTo('/product-show')">
            <el-icon class="action-icon" style="background: #e6f7ff; color: #1890ff;">
              <Present />
            </el-icon>
            <div class="action-text">
              <div class="action-title">产品展示</div>
              <div class="action-desc">展示产品特性</div>
            </div>
          </div>
        </el-col>
        
        <el-col :xs="24" :sm="12" :md="6">
          <div class="action-item" @click="navigateTo('/doc-generator')">
            <el-icon class="action-icon" style="background: #f0f9ff; color: #52c41a;">
              <Document />
            </el-icon>
            <div class="action-text">
              <div class="action-title">生成文档</div>
              <div class="action-desc">快速生成介绍</div>
            </div>
          </div>
        </el-col>
        
        <el-col :xs="24" :sm="12" :md="6">
          <div class="action-item" @click="navigateTo('/demo')">
            <el-icon class="action-icon" style="background: #fff7e6; color: #fa8c16;">
              <VideoPlay />
            </el-icon>
            <div class="action-text">
              <div class="action-title">产品演示</div>
              <div class="action-desc">互动式演示</div>
            </div>
          </div>
        </el-col>
        
        <el-col :xs="24" :sm="12" :md="6">
          <div class="action-item" @click="navigateTo('/channels')">
            <el-icon class="action-icon" style="background: #f6ffed; color: #a0d911;">
              <Connection />
            </el-icon>
            <div class="action-text">
              <div class="action-title">渠道管理</div>
              <div class="action-desc">管理销售渠道</div>
            </div>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts'

const router = useRouter()
const chartPeriod = ref('month')
const salesChart = ref<HTMLElement>()
const channelChart = ref<HTMLElement>()

const navigateTo = (path: string) => {
  router.push(path)
}

const initCharts = () => {
  // 销售趋势图
  if (salesChart.value) {
    const chart = echarts.init(salesChart.value)
    const option = {
      tooltip: {
        trigger: 'axis'
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          name: '新增客户',
          type: 'line',
          smooth: true,
          data: [120, 132, 101, 134, 90, 230, 210],
          itemStyle: {
            color: '#5470c6'
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(84, 112, 198, 0.3)' },
              { offset: 1, color: 'rgba(84, 112, 198, 0.05)' }
            ])
          }
        },
        {
          name: '成交客户',
          type: 'line',
          smooth: true,
          data: [80, 82, 71, 94, 60, 130, 110],
          itemStyle: {
            color: '#91cc75'
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(145, 204, 117, 0.3)' },
              { offset: 1, color: 'rgba(145, 204, 117, 0.05)' }
            ])
          }
        }
      ]
    }
    chart.setOption(option)
  }
  
  // 渠道分布图
  if (channelChart.value) {
    const chart = echarts.init(channelChart.value)
    const option = {
      tooltip: {
        trigger: 'item'
      },
      legend: {
        orient: 'vertical',
        left: 'left'
      },
      series: [
        {
          name: '渠道来源',
          type: 'pie',
          radius: '50%',
          data: [
            { value: 335, name: '官网' },
            { value: 310, name: '推荐' },
            { value: 234, name: '广告' },
            { value: 135, name: '社交媒体' },
            { value: 148, name: '其他' }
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
  }
}

onMounted(() => {
  nextTick(() => {
    initCharts()
  })
})
</script>

<style scoped lang="scss">
.dashboard-container {
  .dashboard-header {
    margin-bottom: 20px;
    
    .page-title {
      font-size: 24px;
      color: #303133;
      margin: 0 0 8px 0;
    }
    
    .page-desc {
      color: #909399;
      font-size: 14px;
    }
  }
  
  .stat-cards {
    margin-bottom: 20px;
    
    .stat-card {
      .stat-content {
        display: flex;
        align-items: center;
        
        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 24px;
        }
        
        .stat-info {
          margin-left: 20px;
          flex: 1;
          
          .stat-value {
            font-size: 28px;
            font-weight: 600;
            color: #303133;
          }
          
          .stat-label {
            color: #909399;
            font-size: 14px;
            margin-top: 4px;
          }
        }
      }
      
      .stat-footer {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid #ebeef5;
        display: flex;
        align-items: center;
        font-size: 13px;
        color: #909399;
        
        .trend {
          font-weight: 600;
          margin-right: 8px;
          
          &.up {
            color: #52c41a;
          }
          
          &.down {
            color: #f5222d;
          }
        }
      }
    }
  }
  
  .chart-area {
    margin-bottom: 20px;
    
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .chart-container {
      height: 300px;
    }
  }
  
  .quick-actions {
    .action-item {
      display: flex;
      align-items: center;
      padding: 20px;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s;
      
      &:hover {
        background: #f5f7fa;
        transform: translateY(-2px);
      }
      
      .action-icon {
        width: 48px;
        height: 48px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
      }
      
      .action-text {
        margin-left: 16px;
        
        .action-title {
          font-size: 16px;
          font-weight: 500;
          color: #303133;
        }
        
        .action-desc {
          font-size: 13px;
          color: #909399;
          margin-top: 4px;
        }
      }
    }
  }
}
</style>