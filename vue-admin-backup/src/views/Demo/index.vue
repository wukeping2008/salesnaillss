<template>
  <div class="demo-page">
    <!-- Demo Header -->
    <div class="demo-header">
      <h1>产品演示中心</h1>
      <p>体验 SalesNail 的强大功能，了解如何提升您的销售效率</p>
    </div>
    
    <!-- Demo Categories -->
    <el-tabs v-model="activeTab" type="border-card" class="demo-tabs">
      <el-tab-pane label="交互式演示" name="interactive">
        <div class="demo-container">
          <el-row :gutter="20">
            <el-col :xs="24" :lg="16">
              <el-card class="demo-screen">
                <div class="demo-toolbar">
                  <el-button-group>
                    <el-button
                      v-for="step in demoSteps"
                      :key="step.id"
                      :type="currentStep === step.id ? 'primary' : 'default'"
                      @click="goToStep(step.id)"
                    >
                      {{ step.title }}
                    </el-button>
                  </el-button-group>
                </div>
                
                <div class="demo-content">
                  <transition name="fade" mode="out-in">
                    <component :is="currentDemoComponent" />
                  </transition>
                </div>
                
                <div class="demo-controls">
                  <el-button @click="previousStep" :disabled="currentStep === 1">
                    <el-icon><ArrowLeft /></el-icon>
                    上一步
                  </el-button>
                  <el-progress
                    :percentage="demoProgress"
                    :stroke-width="8"
                    style="flex: 1; margin: 0 20px"
                  />
                  <el-button
                    type="primary"
                    @click="nextStep"
                    :disabled="currentStep === demoSteps.length"
                  >
                    下一步
                    <el-icon><ArrowRight /></el-icon>
                  </el-button>
                </div>
              </el-card>
            </el-col>
            
            <el-col :xs="24" :lg="8">
              <el-card class="demo-info">
                <h3>{{ currentStepData?.title }}</h3>
                <p>{{ currentStepData?.description }}</p>
                
                <div class="demo-features">
                  <h4>功能亮点</h4>
                  <ul>
                    <li v-for="feature in currentStepData?.features" :key="feature">
                      <el-icon><CircleCheck /></el-icon>
                      {{ feature }}
                    </li>
                  </ul>
                </div>
                
                <el-button type="primary" @click="tryFeature" block>
                  立即体验此功能
                </el-button>
              </el-card>
            </el-col>
          </el-row>
        </div>
      </el-tab-pane>
      
      <el-tab-pane label="视频教程" name="videos">
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12" :lg="8" v-for="video in videos" :key="video.id">
            <el-card class="video-card">
              <div class="video-thumbnail">
                <el-icon :size="48"><VideoPlay /></el-icon>
                <span class="video-duration">{{ video.duration }}</span>
              </div>
              <h3>{{ video.title }}</h3>
              <p>{{ video.description }}</p>
              <el-button @click="playVideo(video)" block>
                播放视频
              </el-button>
            </el-card>
          </el-col>
        </el-row>
      </el-tab-pane>
      
      <el-tab-pane label="场景演示" name="scenarios">
        <el-row :gutter="20">
          <el-col :xs="24" :md="12" v-for="scenario in scenarios" :key="scenario.id">
            <el-card class="scenario-card">
              <div class="scenario-header">
                <el-icon :size="32">
                  <component :is="scenario.icon" />
                </el-icon>
                <div>
                  <h3>{{ scenario.title }}</h3>
                  <el-tag>{{ scenario.industry }}</el-tag>
                </div>
              </div>
              <p>{{ scenario.description }}</p>
              <div class="scenario-metrics">
                <div class="metric" v-for="metric in scenario.metrics" :key="metric.label">
                  <span class="metric-value">{{ metric.value }}</span>
                  <span class="metric-label">{{ metric.label }}</span>
                </div>
              </div>
              <el-button type="primary" @click="viewScenario(scenario)">
                查看完整场景
              </el-button>
            </el-card>
          </el-col>
        </el-row>
      </el-tab-pane>
      
      <el-tab-pane label="实时体验" name="live">
        <el-card>
          <div class="live-demo">
            <el-alert
              title="实时演示环境"
              type="info"
              description="这是一个完整的 SalesNail 演示环境，您可以自由探索所有功能"
              show-icon
              :closable="false"
              class="mb-4"
            />
            
            <div class="demo-sandbox">
              <div class="sandbox-header">
                <h3>SalesNail 演示系统</h3>
                <el-button-group>
                  <el-button @click="resetDemo">重置</el-button>
                  <el-button @click="loadSampleData">加载示例数据</el-button>
                  <el-button type="primary" @click="startGuidedTour">
                    开始引导
                  </el-button>
                </el-button-group>
              </div>
              
              <div class="sandbox-content">
                <!-- Simulated Dashboard -->
                <div class="mock-dashboard">
                  <div class="mock-nav">
                    <div class="nav-item active">仪表板</div>
                    <div class="nav-item">客户管理</div>
                    <div class="nav-item">销售管道</div>
                    <div class="nav-item">报表分析</div>
                  </div>
                  
                  <div class="mock-stats">
                    <div class="stat-card">
                      <div class="stat-value">$125,600</div>
                      <div class="stat-label">本月收入</div>
                    </div>
                    <div class="stat-card">
                      <div class="stat-value">89</div>
                      <div class="stat-label">活跃交易</div>
                    </div>
                    <div class="stat-card">
                      <div class="stat-value">32.5%</div>
                      <div class="stat-label">转化率</div>
                    </div>
                    <div class="stat-card">
                      <div class="stat-value">1,258</div>
                      <div class="stat-label">总客户数</div>
                    </div>
                  </div>
                  
                  <div class="mock-charts">
                    <div class="chart-placeholder">
                      <div class="chart-title">销售趋势图</div>
                      <div class="chart-area"></div>
                    </div>
                    <div class="chart-placeholder">
                      <div class="chart-title">渠道分布</div>
                      <div class="chart-area"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, defineComponent, h } from 'vue'
import { ElMessage } from 'element-plus'
import {
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  VideoPlay,
  Shop,
  OfficeBuilding,
  School,
  FirstAidKit
} from '@element-plus/icons-vue'

const activeTab = ref('interactive')
const currentStep = ref(1)

const demoSteps = ref([
  {
    id: 1,
    title: '客户管理',
    description: '了解如何高效管理客户信息，追踪客户互动历史',
    features: ['客户360度视图', '互动历史记录', '智能标签分类', 'AI行为分析']
  },
  {
    id: 2,
    title: '销售管道',
    description: '可视化销售流程，追踪每个交易的进展',
    features: ['拖拽式管道管理', '自动化提醒', '概率预测', '团队协作']
  },
  {
    id: 3,
    title: '数据分析',
    description: '实时数据分析，洞察销售趋势和机会',
    features: ['实时仪表板', '自定义报表', '预测分析', '导出功能']
  },
  {
    id: 4,
    title: '自动化',
    description: '设置自动化工作流，提高团队效率',
    features: ['工作流设计器', '触发条件设置', '自动分配', '通知管理']
  }
])

const videos = ref([
  {
    id: 1,
    title: '快速入门指南',
    description: '10分钟了解 SalesNail 核心功能',
    duration: '10:25'
  },
  {
    id: 2,
    title: '客户管理详解',
    description: '深入了解客户管理模块的所有功能',
    duration: '15:30'
  },
  {
    id: 3,
    title: '销售管道配置',
    description: '如何配置适合您团队的销售管道',
    duration: '12:45'
  },
  {
    id: 4,
    title: '报表与分析',
    description: '创建自定义报表和数据分析',
    duration: '18:20'
  },
  {
    id: 5,
    title: '自动化工作流',
    description: '设置自动化规则提升效率',
    duration: '14:15'
  },
  {
    id: 6,
    title: '团队协作功能',
    description: '团队协作和权限管理',
    duration: '11:50'
  }
])

const scenarios = ref([
  {
    id: 1,
    title: 'B2B 企业销售',
    industry: '科技行业',
    icon: 'OfficeBuilding',
    description: '针对企业级客户的复杂销售流程管理，包括多轮谈判、团队协作和长周期跟踪',
    metrics: [
      { label: '销售周期缩短', value: '35%' },
      { label: '成交率提升', value: '28%' }
    ]
  },
  {
    id: 2,
    title: '电商零售',
    industry: '零售行业',
    icon: 'Shop',
    description: '管理大量客户订单，自动化营销活动，提供个性化推荐',
    metrics: [
      { label: '客单价提升', value: '42%' },
      { label: '复购率增长', value: '65%' }
    ]
  },
  {
    id: 3,
    title: '教育培训',
    industry: '教育行业',
    icon: 'School',
    description: '学员管理、课程销售、续费跟踪，打造完整的教育销售体系',
    metrics: [
      { label: '转化率提升', value: '45%' },
      { label: '续费率增长', value: '38%' }
    ]
  },
  {
    id: 4,
    title: '医疗健康',
    industry: '医疗行业',
    icon: 'FirstAidKit',
    description: '患者关系管理，医疗服务销售，合规性追踪',
    metrics: [
      { label: '服务效率提升', value: '52%' },
      { label: '患者满意度', value: '94%' }
    ]
  }
])

const currentStepData = computed(() => {
  return demoSteps.value.find(step => step.id === currentStep.value)
})

const demoProgress = computed(() => {
  return (currentStep.value / demoSteps.value.length) * 100
})

const currentDemoComponent = computed(() => {
  // 简单的占位组件
  return defineComponent({
    render() {
      return h('div', { class: 'demo-placeholder' }, [
        h('h2', `步骤 ${currentStep.value}: ${currentStepData.value?.title}`),
        h('p', '这里将展示交互式演示内容')
      ])
    }
  })
})

const goToStep = (stepId: number) => {
  currentStep.value = stepId
}

const previousStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

const nextStep = () => {
  if (currentStep.value < demoSteps.value.length) {
    currentStep.value++
  }
}

const tryFeature = () => {
  ElMessage.info('正在启动功能体验...')
}

const playVideo = (video: any) => {
  ElMessage.info(`播放视频: ${video.title}`)
}

const viewScenario = (scenario: any) => {
  ElMessage.info(`查看场景: ${scenario.title}`)
}

const resetDemo = () => {
  ElMessage.success('演示环境已重置')
}

const loadSampleData = () => {
  ElMessage.success('示例数据已加载')
}

const startGuidedTour = () => {
  ElMessage.info('引导教程已启动')
}
</script>

<style lang="scss" scoped>
.demo-page {
  .demo-header {
    text-align: center;
    margin-bottom: 40px;
    
    h1 {
      font-size: 36px;
      margin: 0 0 12px 0;
    }
    
    p {
      font-size: 18px;
      color: var(--text-secondary);
    }
  }
  
  .demo-tabs {
    :deep(.el-tabs__content) {
      padding: 24px;
    }
  }
  
  .demo-container {
    .demo-screen {
      .demo-toolbar {
        margin-bottom: 20px;
        text-align: center;
      }
      
      .demo-content {
        min-height: 400px;
        background: #f5f7fa;
        border-radius: 8px;
        padding: 20px;
        
        .demo-placeholder {
          text-align: center;
          padding: 60px 20px;
          
          h2 {
            margin: 0 0 20px 0;
          }
        }
      }
      
      .demo-controls {
        margin-top: 20px;
        display: flex;
        align-items: center;
      }
    }
    
    .demo-info {
      h3 {
        margin: 0 0 12px 0;
      }
      
      p {
        color: var(--text-secondary);
        margin-bottom: 20px;
      }
      
      .demo-features {
        margin-bottom: 24px;
        
        h4 {
          margin: 0 0 12px 0;
          font-size: 14px;
          color: var(--text-secondary);
        }
        
        ul {
          list-style: none;
          padding: 0;
          
          li {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 8px;
            
            .el-icon {
              color: var(--success-color);
            }
          }
        }
      }
    }
  }
  
  .video-card {
    margin-bottom: 20px;
    
    .video-thumbnail {
      height: 150px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      margin-bottom: 16px;
      color: white;
      
      .video-duration {
        position: absolute;
        bottom: 8px;
        right: 8px;
        background: rgba(0, 0, 0, 0.7);
        padding: 2px 8px;
        border-radius: 4px;
        font-size: 12px;
      }
    }
    
    h3 {
      margin: 0 0 8px 0;
      font-size: 16px;
    }
    
    p {
      color: var(--text-secondary);
      font-size: 14px;
      margin: 0 0 16px 0;
    }
  }
  
  .scenario-card {
    .scenario-header {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 16px;
      
      h3 {
        margin: 0 0 4px 0;
        font-size: 18px;
      }
    }
    
    p {
      color: var(--text-secondary);
      margin: 0 0 20px 0;
    }
    
    .scenario-metrics {
      display: flex;
      gap: 24px;
      margin-bottom: 20px;
      
      .metric {
        .metric-value {
          display: block;
          font-size: 24px;
          font-weight: 600;
          color: var(--primary-color);
        }
        
        .metric-label {
          font-size: 12px;
          color: var(--text-secondary);
        }
      }
    }
  }
  
  .live-demo {
    .demo-sandbox {
      border: 1px solid var(--border-color);
      border-radius: 8px;
      overflow: hidden;
      
      .sandbox-header {
        background: var(--bg-secondary);
        padding: 16px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        h3 {
          margin: 0;
        }
      }
      
      .sandbox-content {
        padding: 20px;
        background: white;
        
        .mock-dashboard {
          .mock-nav {
            display: flex;
            gap: 24px;
            margin-bottom: 24px;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 12px;
            
            .nav-item {
              padding: 8px 16px;
              cursor: pointer;
              transition: all 0.3s;
              
              &.active {
                color: var(--primary-color);
                border-bottom: 2px solid var(--primary-color);
              }
              
              &:hover {
                color: var(--primary-color);
              }
            }
          }
          
          .mock-stats {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 20px;
            margin-bottom: 24px;
            
            .stat-card {
              padding: 20px;
              background: var(--bg-secondary);
              border-radius: 8px;
              
              .stat-value {
                font-size: 24px;
                font-weight: 600;
                margin-bottom: 8px;
              }
              
              .stat-label {
                color: var(--text-secondary);
                font-size: 14px;
              }
            }
          }
          
          .mock-charts {
            display: grid;
            grid-template-columns: 2fr 1fr;
            gap: 20px;
            
            .chart-placeholder {
              background: var(--bg-secondary);
              border-radius: 8px;
              padding: 20px;
              
              .chart-title {
                font-weight: 600;
                margin-bottom: 16px;
              }
              
              .chart-area {
                height: 200px;
                background: linear-gradient(180deg, rgba(59, 130, 246, 0.1) 0%, transparent 100%);
                border-radius: 4px;
              }
            }
          }
        }
      }
    }
  }
}

.mb-4 {
  margin-bottom: 16px;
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