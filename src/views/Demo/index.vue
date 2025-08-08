<template>
  <div class="demo-container">
    <div class="page-header">
      <h1 class="page-title">产品演示</h1>
      <p class="page-desc">交互式产品演示，让客户深入了解 SalesNail</p>
    </div>
    
    <!-- 演示场景选择 -->
    <el-card class="scenario-card">
      <template #header>
        <span>选择演示场景</span>
      </template>
      
      <el-row :gutter="20">
        <el-col v-for="scenario in scenarios" :key="scenario.id" :xs="24" :sm="12" :md="8" :lg="6">
          <div
            class="scenario-item"
            :class="{ active: selectedScenario === scenario.id }"
            @click="selectScenario(scenario.id)"
          >
            <el-icon class="scenario-icon"><component :is="scenario.icon" /></el-icon>
            <div class="scenario-name">{{ scenario.name }}</div>
            <div class="scenario-desc">{{ scenario.description }}</div>
          </div>
        </el-col>
      </el-row>
    </el-card>
    
    <!-- 演示控制台 -->
    <el-row :gutter="20">
      <el-col :xs="24" :lg="16">
        <el-card class="demo-screen">
          <template #header>
            <div class="screen-header">
              <span>演示屏幕</span>
              <div class="screen-controls">
                <el-button size="small" :icon="isPlaying ? 'VideoPause' : 'VideoPlay'" @click="togglePlay">
                  {{ isPlaying ? '暂停' : '播放' }}
                </el-button>
                <el-button size="small" icon="Refresh" @click="resetDemo">重置</el-button>
                <el-button size="small" icon="FullScreen" @click="fullScreen">全屏</el-button>
              </div>
            </div>
          </template>
          
          <div class="demo-content" ref="demoScreen">
            <!-- 演示内容区域 -->
            <div v-if="currentStep" class="step-content">
              <h2 class="step-title">{{ currentStep.title }}</h2>
              <div class="step-demo">
                <!-- 模拟界面展示 -->
                <div class="mock-interface">
                  <div class="mock-header">
                    <div class="mock-logo">SalesNail</div>
                    <div class="mock-nav">
                      <span>工作台</span>
                      <span class="active">{{ currentStep.module }}</span>
                      <span>报表</span>
                      <span>设置</span>
                    </div>
                  </div>
                  <div class="mock-body">
                    <component :is="currentStep.component" />
                  </div>
                </div>
              </div>
              <p class="step-description">{{ currentStep.description }}</p>
            </div>
          </div>
          
          <!-- 进度条 -->
          <div class="demo-progress">
            <el-progress :percentage="progress" :show-text="false" />
            <div class="step-indicators">
              <div
                v-for="(step, index) in demoStepsForCurrentScenario"
                :key="index"
                class="step-dot"
                :class="{ active: currentStepIndex === index, completed: currentStepIndex > index }"
                @click="goToStep(index)"
              >
                {{ index + 1 }}
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="8">
        <!-- 演示说明 -->
        <el-card class="demo-guide">
          <template #header>
            <span>演示指南</span>
          </template>
          
          <el-timeline>
            <el-timeline-item
              v-for="(step, index) in demoStepsForCurrentScenario"
              :key="index"
              :type="currentStepIndex === index ? 'primary' : currentStepIndex > index ? 'success' : 'info'"
              :hollow="currentStepIndex < index"
            >
              <div class="timeline-content" @click="goToStep(index)">
                <div class="timeline-title">{{ step.title }}</div>
                <div class="timeline-desc">{{ step.brief }}</div>
              </div>
            </el-timeline-item>
          </el-timeline>
        </el-card>
        
        <!-- 互动提示 -->
        <el-card class="interaction-tips">
          <template #header>
            <span>互动提示</span>
          </template>
          
          <div class="tips-content">
            <el-alert title="当前可执行操作" type="info" :closable="false">
              <ul class="action-list">
                <li v-for="action in currentActions" :key="action">{{ action }}</li>
              </ul>
            </el-alert>
            
            <div class="qa-section">
              <h4>常见问题</h4>
              <el-collapse>
                <el-collapse-item title="如何开始演示？" name="1">
                  <p>选择一个演示场景，然后点击播放按钮开始自动演示。</p>
                </el-collapse-item>
                <el-collapse-item title="可以录制演示吗？" name="2">
                  <p>是的，点击录制按钮可以录制演示过程，生成视频文件。</p>
                </el-collapse-item>
                <el-collapse-item title="如何分享演示？" name="3">
                  <p>演示完成后，可以生成分享链接或导出演示文件。</p>
                </el-collapse-item>
              </el-collapse>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h, onMounted, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'
import { 
  User,
  Phone,
  Message,
  Calendar,
  DocumentAdd,
  DataAnalysis,
  TrendCharts,
  Promotion,
  Service,
  Notebook,
  ChatLineRound,
  Setting
} from '@element-plus/icons-vue'

const selectedScenario = ref('sales')
const currentStepIndex = ref(0)
const isPlaying = ref(false)
const demoScreen = ref<HTMLElement>()

const scenarios = ref([
  {
    id: 'sales',
    name: '销售流程',
    description: '从线索到成交',
    icon: TrendCharts,
    color: '#667eea'
  },
  {
    id: 'marketing',
    name: '市场营销',
    description: '营销自动化',
    icon: Promotion,
    color: '#f093fb'
  },
  {
    id: 'service',
    name: '客户服务',
    description: '售后支持',
    icon: Service,
    color: '#4facfe'
  },
  {
    id: 'analytics',
    name: '数据分析',
    description: '业务洞察',
    icon: DataAnalysis,
    color: '#43e97b'
  },
  {
    id: 'automation',
    name: '自动化流程',
    description: '工作流自动化',
    icon: Setting,
    color: '#fa709a'
  },
  {
    id: 'team',
    name: '团队协作',
    description: '协同办公',
    icon: User,
    color: '#feca57'
  },
  {
    id: 'mobile',
    name: '移动办公',
    description: '随时随地工作',
    icon: Phone,
    color: '#48dbfb'
  },
  {
    id: 'ai',
    name: 'AI智能助手',
    description: '智能推荐与预测',
    icon: ChatLineRound,
    color: '#ff6b6b'
  }
])

// 创建更真实的界面组件
const createLeadInterface = () => h('div', { class: 'interface-leads' }, [
  h('div', { class: 'interface-sidebar' }, [
    h('div', { class: 'sidebar-menu' }, [
      h('div', { class: 'menu-item active' }, [
        h('i', { class: 'icon' }, '📋'),
        h('span', '全部线索')
      ]),
      h('div', { class: 'menu-item' }, [
        h('i', { class: 'icon' }, '⭐'),
        h('span', '高意向')
      ]),
      h('div', { class: 'menu-item' }, [
        h('i', { class: 'icon' }, '📅'),
        h('span', '今日新增')
      ]),
      h('div', { class: 'menu-item' }, [
        h('i', { class: 'icon' }, '👤'),
        h('span', '我的线索')
      ])
    ])
  ]),
  h('div', { class: 'interface-main' }, [
    h('div', { class: 'toolbar' }, [
      h('button', { class: 'btn-primary' }, '+ 新建线索'),
      h('button', { class: 'btn-secondary' }, '批量导入'),
      h('input', { class: 'search-input', placeholder: '搜索线索...' })
    ]),
    h('div', { class: 'lead-cards' }, [
      h('div', { class: 'lead-card new' }, [
        h('div', { class: 'lead-header' }, [
          h('span', { class: 'lead-badge new-badge' }, 'NEW'),
          h('span', { class: 'lead-score high' }, '95分')
        ]),
        h('div', { class: 'lead-info' }, [
          h('div', { class: 'lead-name' }, '张经理'),
          h('div', { class: 'lead-company' }, '深圳科技有限公司'),
          h('div', { class: 'lead-tags' }, [
            h('span', { class: 'tag' }, '大客户'),
            h('span', { class: 'tag' }, 'SaaS需求')
          ])
        ]),
        h('div', { class: 'lead-actions' }, [
          h('button', { class: 'action-btn' }, '📞 拨打'),
          h('button', { class: 'action-btn' }, '✉️ 邮件'),
          h('button', { class: 'action-btn' }, '📝 备注')
        ])
      ]),
      h('div', { class: 'lead-card' }, [
        h('div', { class: 'lead-header' }, [
          h('span', { class: 'lead-time' }, '2小时前'),
          h('span', { class: 'lead-score medium' }, '75分')
        ]),
        h('div', { class: 'lead-info' }, [
          h('div', { class: 'lead-name' }, '李总监'),
          h('div', { class: 'lead-company' }, '上海金融集团'),
          h('div', { class: 'lead-tags' }, [
            h('span', { class: 'tag' }, '金融行业'),
            h('span', { class: 'tag' }, '中型企业')
          ])
        ]),
        h('div', { class: 'lead-actions' }, [
          h('button', { class: 'action-btn' }, '📞 拨打'),
          h('button', { class: 'action-btn' }, '✉️ 邮件'),
          h('button', { class: 'action-btn' }, '📝 备注')
        ])
      ])
    ])
  ])
])

const createScoreInterface = () => h('div', { class: 'interface-score' }, [
  h('div', { class: 'score-header' }, [
    h('h3', 'AI 线索评分系统'),
    h('button', { class: 'btn-setting' }, '⚙️ 评分规则设置')
  ]),
  h('div', { class: 'score-stats' }, [
    h('div', { class: 'stat-card' }, [
      h('div', { class: 'stat-value high' }, '12'),
      h('div', { class: 'stat-label' }, '高意向线索')
    ]),
    h('div', { class: 'stat-card' }, [
      h('div', { class: 'stat-value medium' }, '28'),
      h('div', { class: 'stat-label' }, '中意向线索')
    ]),
    h('div', { class: 'stat-card' }, [
      h('div', { class: 'stat-value low' }, '45'),
      h('div', { class: 'stat-label' }, '低意向线索')
    ])
  ]),
  h('div', { class: 'score-details' }, [
    h('div', { class: 'score-item' }, [
      h('div', { class: 'score-bar high' }, [
        h('div', { class: 'bar-fill', style: 'width: 95%' }),
        h('span', { class: 'score-text' }, '95')
      ]),
      h('div', { class: 'score-info' }, [
        h('strong', '张经理 - 深圳科技'),
        h('div', { class: 'score-factors' }, '✓ 决策层 ✓ 预算充足 ✓ 需求明确')
      ])
    ]),
    h('div', { class: 'score-item' }, [
      h('div', { class: 'score-bar medium' }, [
        h('div', { class: 'bar-fill', style: 'width: 75%' }),
        h('span', { class: 'score-text' }, '75')
      ]),
      h('div', { class: 'score-info' }, [
        h('strong', '李总监 - 上海金融'),
        h('div', { class: 'score-factors' }, '✓ 行业匹配 ✓ 有需求 ⚠ 预算待定')
      ])
    ])
  ])
])

const createFollowInterface = () => h('div', { class: 'interface-follow' }, [
  h('div', { class: 'customer-profile' }, [
    h('div', { class: 'profile-header' }, [
      h('div', { class: 'profile-avatar' }, '张'),
      h('div', { class: 'profile-info' }, [
        h('h3', '张经理'),
        h('p', '深圳科技有限公司 | 产品总监'),
        h('div', { class: 'profile-tags' }, [
          h('span', { class: 'tag' }, '📱 138****5678'),
          h('span', { class: 'tag' }, '✉️ zhang@tech.com')
        ])
      ])
    ]),
    h('div', { class: 'quick-actions' }, [
      h('button', { class: 'action-btn primary' }, '📞 立即致电'),
      h('button', { class: 'action-btn' }, '📧 发送邮件'),
      h('button', { class: 'action-btn' }, '📅 安排会议'),
      h('button', { class: 'action-btn' }, '📝 添加任务')
    ])
  ]),
  h('div', { class: 'follow-timeline' }, [
    h('h4', '跟进记录'),
    h('div', { class: 'timeline' }, [
      h('div', { class: 'timeline-item new' }, [
        h('div', { class: 'timeline-dot' }),
        h('div', { class: 'timeline-content' }, [
          h('div', { class: 'timeline-time' }, '刚刚'),
          h('div', { class: 'timeline-title' }, '发送产品介绍资料'),
          h('div', { class: 'timeline-desc' }, '已通过邮件发送最新产品白皮书和案例集')
        ])
      ]),
      h('div', { class: 'timeline-item' }, [
        h('div', { class: 'timeline-dot' }),
        h('div', { class: 'timeline-content' }, [
          h('div', { class: 'timeline-time' }, '2小时前'),
          h('div', { class: 'timeline-title' }, '电话沟通'),
          h('div', { class: 'timeline-desc' }, '了解客户需求，确认有采购意向，预算20-30万')
        ])
      ]),
      h('div', { class: 'timeline-item' }, [
        h('div', { class: 'timeline-dot' }),
        h('div', { class: 'timeline-content' }, [
          h('div', { class: 'timeline-time' }, '昨天'),
          h('div', { class: 'timeline-title' }, '线索分配'),
          h('div', { class: 'timeline-desc' }, '系统自动分配给销售经理王强')
        ])
      ])
    ]),
    h('div', { class: 'add-follow' }, [
      h('textarea', { placeholder: '添加跟进记录...', class: 'follow-input' }),
      h('button', { class: 'btn-primary' }, '保存')
    ])
  ])
])

const createFunnelInterface = () => h('div', { class: 'interface-funnel' }, [
  h('div', { class: 'funnel-header' }, [
    h('h3', '销售漏斗管理'),
    h('div', { class: 'funnel-stats' }, [
      h('span', '本月转化率: '),
      h('strong', { class: 'success' }, '32%'),
      h('span', { class: 'divider' }, '|'),
      h('span', '预计成交: '),
      h('strong', { class: 'primary' }, '￥2.8M')
    ])
  ]),
  h('div', { class: 'funnel-stages' }, [
    h('div', { class: 'stage' }, [
      h('div', { class: 'stage-header' }, [
        h('span', { class: 'stage-name' }, '初步接触'),
        h('span', { class: 'stage-count' }, '126')
      ]),
      h('div', { class: 'stage-cards' }, [
        h('div', { class: 'opp-card' }, [
          h('div', { class: 'opp-name' }, '深圳科技 - SaaS采购'),
          h('div', { class: 'opp-value' }, '￥280,000'),
          h('div', { class: 'opp-progress' }, [
            h('div', { class: 'progress-bar' }, [
              h('div', { class: 'progress-fill', style: 'width: 20%' })
            ]),
            h('span', '20%')
          ])
        ])
      ])
    ]),
    h('div', { class: 'stage' }, [
      h('div', { class: 'stage-header' }, [
        h('span', { class: 'stage-name' }, '需求确认'),
        h('span', { class: 'stage-count' }, '68')
      ]),
      h('div', { class: 'stage-cards' }, [
        h('div', { class: 'opp-card' }, [
          h('div', { class: 'opp-name' }, '上海金融 - CRM升级'),
          h('div', { class: 'opp-value' }, '￥450,000'),
          h('div', { class: 'opp-progress' }, [
            h('div', { class: 'progress-bar' }, [
              h('div', { class: 'progress-fill', style: 'width: 40%' })
            ]),
            h('span', '40%')
          ])
        ])
      ])
    ]),
    h('div', { class: 'stage' }, [
      h('div', { class: 'stage-header' }, [
        h('span', { class: 'stage-name' }, '方案演示'),
        h('span', { class: 'stage-count' }, '32')
      ]),
      h('div', { class: 'stage-cards' }, [
        h('div', { class: 'opp-card' }, [
          h('div', { class: 'opp-name' }, '北京制造 - 数字化转型'),
          h('div', { class: 'opp-value' }, '￥680,000'),
          h('div', { class: 'opp-progress' }, [
            h('div', { class: 'progress-bar' }, [
              h('div', { class: 'progress-fill', style: 'width: 60%' })
            ]),
            h('span', '60%')
          ])
        ])
      ])
    ]),
    h('div', { class: 'stage' }, [
      h('div', { class: 'stage-header' }, [
        h('span', { class: 'stage-name' }, '商务谈判'),
        h('span', { class: 'stage-count' }, '15')
      ]),
      h('div', { class: 'stage-cards' }, [
        h('div', { class: 'opp-card hot' }, [
          h('div', { class: 'opp-name' }, '广州电商 - 全面合作'),
          h('div', { class: 'opp-value' }, '￥1,200,000'),
          h('div', { class: 'opp-progress' }, [
            h('div', { class: 'progress-bar' }, [
              h('div', { class: 'progress-fill success', style: 'width: 85%' })
            ]),
            h('span', '85%')
          ])
        ])
      ])
    ]),
    h('div', { class: 'stage success' }, [
      h('div', { class: 'stage-header' }, [
        h('span', { class: 'stage-name' }, '成功签约'),
        h('span', { class: 'stage-count' }, '8')
      ]),
      h('div', { class: 'stage-value' }, '￥2,450,000')
    ])
  ])
])

const demoSteps = ref([
  {
    title: '线索获取',
    brief: '多渠道线索收集',
    module: '线索管理',
    description: 'SalesNail 支持从网站、社交媒体、线下活动等多个渠道自动收集线索，并进行智能去重和分类。',
    component: createLeadInterface
  },
  {
    title: '线索评分',
    brief: 'AI智能评分',
    module: '线索管理',
    description: '基于AI算法对线索进行自动评分，识别高质量商机，帮助销售团队优先跟进重要客户。',
    component: createScoreInterface
  },
  {
    title: '客户跟进',
    brief: '自动化跟进',
    module: '客户管理',
    description: '自动分配线索给合适的销售人员，设置跟进提醒，记录沟通历史，确保及时有效的客户跟进。',
    component: createFollowInterface
  },
  {
    title: '商机转化',
    brief: '提升成交率',
    module: '商机管理',
    description: '通过销售漏斗管理商机进展，实时追踪成交概率，优化销售策略，提高成交转化率。',
    component: createFunnelInterface
  }
])

// 根据场景动态生成步骤
const getDemoStepsForScenario = (scenarioId: string) => {
  const scenarioSteps: Record<string, any[]> = {
    sales: demoSteps.value,
    marketing: [
      {
        title: '营销活动创建',
        brief: '多渠道营销管理',
        module: '营销管理',
        description: '创建和管理多渠道营销活动，包括邮件营销、社交媒体推广、线下活动等。',
        component: () => h('div', { class: 'interface-marketing' }, [
          h('div', { class: 'campaign-creator' }, [
            h('h3', '创建营销活动'),
            h('div', { class: 'campaign-form' }, [
              h('input', { class: 'input-field', placeholder: '活动名称' }),
              h('select', { class: 'select-field' }, [
                h('option', '邮件营销'),
                h('option', '社交媒体'),
                h('option', '线下活动')
              ]),
              h('div', { class: 'date-range' }, [
                h('input', { type: 'date', class: 'date-input' }),
                h('span', ' 至 '),
                h('input', { type: 'date', class: 'date-input' })
              ]),
              h('button', { class: 'btn-primary' }, '创建活动')
            ])
          ])
        ])
      },
      {
        title: '受众定位',
        brief: '精准客户画像',
        module: '营销管理',
        description: '基于客户数据创建精准的目标受众，提高营销效果。',
        component: () => h('div', { class: 'interface-audience' }, [
          h('div', { class: 'audience-builder' }, [
            h('h3', '受众筛选器'),
            h('div', { class: 'filter-groups' }, [
              h('div', { class: 'filter-item' }, '行业：科技、金融'),
              h('div', { class: 'filter-item' }, '规模：100-500人'),
              h('div', { class: 'filter-item' }, '地区：一线城市')
            ]),
            h('div', { class: 'audience-preview' }, [
              h('div', { class: 'stat' }, '匹配客户：2,458'),
              h('div', { class: 'stat' }, '预计触达率：68%')
            ])
          ])
        ])
      },
      {
        title: '内容个性化',
        brief: 'AI内容生成',
        module: '营销管理',
        description: '使用AI技术生成个性化的营销内容，提高客户参与度。',
        component: () => h('div', { class: 'interface-content' }, [
          h('div', { class: 'content-generator' }, [
            h('h3', 'AI 内容生成器'),
            h('div', { class: 'template-selector' }, [
              h('div', { class: 'template active' }, '产品推介'),
              h('div', { class: 'template' }, '活动邀请'),
              h('div', { class: 'template' }, '节日问候')
            ]),
            h('div', { class: 'content-preview' }, [
              h('div', { class: 'preview-header' }, '预览'),
              h('div', { class: 'preview-content' }, '尊敬的客户，基于您的业务需求...')
            ])
          ])
        ])
      },
      {
        title: '效果追踪',
        brief: '实时数据分析',
        module: '营销管理',
        description: '实时追踪营销活动效果，优化投放策略。',
        component: () => h('div', { class: 'interface-tracking' }, [
          h('div', { class: 'tracking-dashboard' }, [
            h('div', { class: 'metric-card' }, [
              h('div', { class: 'metric-value' }, '45.6%'),
              h('div', { class: 'metric-label' }, '打开率')
            ]),
            h('div', { class: 'metric-card' }, [
              h('div', { class: 'metric-value' }, '12.3%'),
              h('div', { class: 'metric-label' }, '点击率')
            ]),
            h('div', { class: 'metric-card' }, [
              h('div', { class: 'metric-value' }, '3.8%'),
              h('div', { class: 'metric-label' }, '转化率')
            ])
          ])
        ])
      }
    ],
    service: [
      {
        title: '工单创建',
        brief: '客户问题记录',
        module: '服务管理',
        description: '快速创建和分配客户服务工单，确保问题及时响应。',
        component: () => h('div', { class: 'interface-ticket' }, [
          h('div', { class: 'ticket-form' }, [
            h('h3', '新建工单'),
            h('input', { class: 'input-field', placeholder: '问题标题' }),
            h('select', { class: 'select-field' }, [
              h('option', '技术支持'),
              h('option', '账单问题'),
              h('option', '产品咨询')
            ]),
            h('select', { class: 'priority-select' }, [
              h('option', '🔴 紧急'),
              h('option', '🟡 高'),
              h('option', '🟢 普通')
            ]),
            h('textarea', { class: 'textarea-field', placeholder: '问题描述...' }),
            h('button', { class: 'btn-primary' }, '提交工单')
          ])
        ])
      },
      {
        title: '智能分配',
        brief: '自动派单',
        module: '服务管理',
        description: '根据问题类型和客服专长自动分配工单。',
        component: () => h('div', { class: 'interface-assign' }, [
          h('div', { class: 'assign-system' }, [
            h('h3', '智能派单系统'),
            h('div', { class: 'assign-rules' }, [
              h('div', { class: 'rule' }, '技术问题 → 技术支持组'),
              h('div', { class: 'rule' }, 'VIP客户 → 高级客服'),
              h('div', { class: 'rule' }, '紧急工单 → 值班经理')
            ]),
            h('div', { class: 'assign-status' }, [
              h('div', { class: 'status-item' }, '待分配: 3'),
              h('div', { class: 'status-item' }, '处理中: 12'),
              h('div', { class: 'status-item' }, '已解决: 45')
            ])
          ])
        ])
      },
      {
        title: '知识库搜索',
        brief: 'AI助手解答',
        module: '服务管理',
        description: '智能搜索知识库，快速找到解决方案。',
        component: () => h('div', { class: 'interface-kb' }, [
          h('div', { class: 'kb-search' }, [
            h('h3', '知识库搜索'),
            h('input', { class: 'search-input', placeholder: '输入问题关键词...' }),
            h('div', { class: 'search-results' }, [
              h('div', { class: 'result-item' }, [
                h('div', { class: 'result-title' }, '如何重置密码？'),
                h('div', { class: 'result-desc' }, '1. 点击登录页面的忘记密码...')
              ]),
              h('div', { class: 'result-item' }, [
                h('div', { class: 'result-title' }, '账单查询方法'),
                h('div', { class: 'result-desc' }, '进入个人中心-账单管理...')
              ])
            ])
          ])
        ])
      },
      {
        title: '满意度调查',
        brief: '服务质量评估',
        module: '服务管理',
        description: '自动发送满意度调查，持续改进服务质量。',
        component: () => h('div', { class: 'interface-survey' }, [
          h('div', { class: 'survey-dashboard' }, [
            h('h3', '客户满意度'),
            h('div', { class: 'satisfaction-score' }, [
              h('div', { class: 'score-big' }, '4.8'),
              h('div', { class: 'stars' }, '⭐⭐⭐⭐⭐')
            ]),
            h('div', { class: 'feedback-list' }, [
              h('div', { class: 'feedback-item' }, [
                h('div', { class: 'customer' }, '张经理'),
                h('div', { class: 'rating' }, '⭐⭐⭐⭐⭐'),
                h('div', { class: 'comment' }, '服务响应很快，问题解决很专业！')
              ])
            ])
          ])
        ])
      }
    ],
    analytics: [
      {
        title: '数据看板',
        brief: '全局数据概览',
        module: '数据分析',
        description: '实时展示业务关键指标，帮助管理层快速决策。',
        component: () => h('div', { class: 'interface-dashboard' }, [
          h('div', { class: 'dashboard-grid' }, [
            h('div', { class: 'dashboard-card' }, [
              h('div', { class: 'card-title' }, '本月销售额'),
              h('div', { class: 'card-value' }, '￥3.2M'),
              h('div', { class: 'card-trend up' }, '↑ 23%')
            ]),
            h('div', { class: 'dashboard-card' }, [
              h('div', { class: 'card-title' }, '新增客户'),
              h('div', { class: 'card-value' }, '156'),
              h('div', { class: 'card-trend up' }, '↑ 15%')
            ]),
            h('div', { class: 'dashboard-card' }, [
              h('div', { class: 'card-title' }, '转化率'),
              h('div', { class: 'card-value' }, '32%'),
              h('div', { class: 'card-trend up' }, '↑ 5%')
            ]),
            h('div', { class: 'dashboard-card' }, [
              h('div', { class: 'card-title' }, '客单价'),
              h('div', { class: 'card-value' }, '￥28K'),
              h('div', { class: 'card-trend down' }, '↓ 2%')
            ])
          ])
        ])
      },
      {
        title: '销售分析',
        brief: '业绩深度分析',
        module: '数据分析',
        description: '深入分析销售数据，发现增长机会。',
        component: () => h('div', { class: 'interface-sales-analysis' }, [
          h('div', { class: 'analysis-charts' }, [
            h('div', { class: 'chart-container' }, [
              h('h4', '销售趋势'),
              h('div', { class: 'chart-placeholder' }, '📊 销售趋势图')
            ]),
            h('div', { class: 'top-performers' }, [
              h('h4', 'Top 销售'),
              h('div', { class: 'performer' }, [
                h('span', '王强'),
                h('span', { class: 'value' }, '￥850K')
              ]),
              h('div', { class: 'performer' }, [
                h('span', '李梅'),
                h('span', { class: 'value' }, '￥720K')
              ])
            ])
          ])
        ])
      },
      {
        title: '预测分析',
        brief: 'AI销售预测',
        module: '数据分析',
        description: '基于历史数据和AI算法预测未来销售趋势。',
        component: () => h('div', { class: 'interface-prediction' }, [
          h('div', { class: 'prediction-panel' }, [
            h('h3', 'AI 销售预测'),
            h('div', { class: 'prediction-result' }, [
              h('div', { class: 'prediction-item' }, [
                h('div', { class: 'period' }, '下季度预测'),
                h('div', { class: 'predicted-value' }, '￥4.5M'),
                h('div', { class: 'confidence' }, '置信度: 85%')
              ]),
              h('div', { class: 'factors' }, [
                h('h4', '影响因素'),
                h('div', { class: 'factor' }, '✓ 季节性增长'),
                h('div', { class: 'factor' }, '✓ 新产品发布'),
                h('div', { class: 'factor' }, '⚠ 市场竞争加剧')
              ])
            ])
          ])
        ])
      },
      {
        title: '报表生成',
        brief: '自定义报表',
        module: '数据分析',
        description: '灵活创建各类业务报表，支持定时推送。',
        component: () => h('div', { class: 'interface-reports' }, [
          h('div', { class: 'report-builder' }, [
            h('h3', '报表生成器'),
            h('div', { class: 'report-options' }, [
              h('select', { class: 'select-field' }, [
                h('option', '销售月报'),
                h('option', '客户分析'),
                h('option', '产品销售')
              ]),
              h('button', { class: 'btn-primary' }, '生成报表'),
              h('button', { class: 'btn-secondary' }, '定时推送')
            ]),
            h('div', { class: 'report-preview' }, [
              h('div', { class: 'preview-title' }, '2024年1月销售月报'),
              h('div', { class: 'preview-content' }, '报表预览区域...')
            ])
          ])
        ])
      }
    ],
    automation: [
      {
        title: '工作流设计',
        brief: '可视化流程编辑',
        module: '自动化',
        description: '通过拖拽方式创建自动化工作流，无需编程。',
        component: () => h('div', { class: 'interface-workflow' }, [
          h('div', { class: 'workflow-designer' }, [
            h('h3', '工作流设计器'),
            h('div', { class: 'workflow-canvas' }, [
              h('div', { class: 'workflow-node start' }, '开始'),
              h('div', { class: 'workflow-arrow' }, '→'),
              h('div', { class: 'workflow-node' }, '新线索'),
              h('div', { class: 'workflow-arrow' }, '→'),
              h('div', { class: 'workflow-node' }, '评分>80'),
              h('div', { class: 'workflow-arrow' }, '→'),
              h('div', { class: 'workflow-node' }, '分配销售'),
              h('div', { class: 'workflow-arrow' }, '→'),
              h('div', { class: 'workflow-node end' }, '发送通知')
            ])
          ])
        ])
      },
      {
        title: '触发条件',
        brief: '智能触发器',
        module: '自动化',
        description: '设置各种触发条件，自动执行相应操作。',
        component: () => h('div', { class: 'interface-triggers' }, [
          h('div', { class: 'trigger-list' }, [
            h('h3', '触发器管理'),
            h('div', { class: 'trigger-item active' }, [
              h('div', { class: 'trigger-name' }, '高价值线索提醒'),
              h('div', { class: 'trigger-condition' }, '当线索评分 > 90'),
              h('div', { class: 'trigger-action' }, '立即通知销售经理')
            ]),
            h('div', { class: 'trigger-item' }, [
              h('div', { class: 'trigger-name' }, '客户生日祝福'),
              h('div', { class: 'trigger-condition' }, '客户生日当天'),
              h('div', { class: 'trigger-action' }, '发送生日祝福邮件')
            ])
          ])
        ])
      },
      {
        title: '任务自动化',
        brief: '批量任务处理',
        module: '自动化',
        description: '自动执行重复性任务，提高工作效率。',
        component: () => h('div', { class: 'interface-tasks' }, [
          h('div', { class: 'task-automation' }, [
            h('h3', '自动化任务'),
            h('div', { class: 'task-stats' }, [
              h('div', { class: 'stat' }, [
                h('div', { class: 'stat-value' }, '156'),
                h('div', { class: 'stat-label' }, '今日执行')
              ]),
              h('div', { class: 'stat' }, [
                h('div', { class: 'stat-value' }, '2.5h'),
                h('div', { class: 'stat-label' }, '节省时间')
              ])
            ]),
            h('div', { class: 'recent-tasks' }, [
              h('div', { class: 'task-log' }, '✅ 10:30 批量发送跟进邮件 (45封)'),
              h('div', { class: 'task-log' }, '✅ 09:15 自动分配新线索 (12个)'),
              h('div', { class: 'task-log' }, '✅ 08:00 生成日报并推送')
            ])
          ])
        ])
      },
      {
        title: '效果监控',
        brief: '自动化效果分析',
        module: '自动化',
        description: '监控自动化流程效果，持续优化。',
        component: () => h('div', { class: 'interface-monitoring' }, [
          h('div', { class: 'monitoring-dashboard' }, [
            h('h3', '自动化效果'),
            h('div', { class: 'efficiency-metrics' }, [
              h('div', { class: 'metric' }, [
                h('div', { class: 'metric-chart' }, '📈'),
                h('div', { class: 'metric-info' }, [
                  h('div', { class: 'metric-label' }, '执行成功率'),
                  h('div', { class: 'metric-value' }, '98.5%')
                ])
              ]),
              h('div', { class: 'metric' }, [
                h('div', { class: 'metric-chart' }, '⏱️'),
                h('div', { class: 'metric-info' }, [
                  h('div', { class: 'metric-label' }, '平均节省时间'),
                  h('div', { class: 'metric-value' }, '3.2小时/天')
                ])
              ])
            ])
          ])
        ])
      }
    ],
    team: [
      {
        title: '团队协作',
        brief: '实时协同',
        module: '协作中心',
        description: '团队成员实时协作，信息同步共享。',
        component: () => h('div', { class: 'interface-team' }, [
          h('div', { class: 'team-workspace' }, [
            h('h3', '团队工作区'),
            h('div', { class: 'team-members' }, [
              h('div', { class: 'member online' }, [
                h('div', { class: 'avatar' }, '王'),
                h('div', { class: 'status' }, '在线')
              ]),
              h('div', { class: 'member online' }, [
                h('div', { class: 'avatar' }, '李'),
                h('div', { class: 'status' }, '在线')
              ]),
              h('div', { class: 'member busy' }, [
                h('div', { class: 'avatar' }, '张'),
                h('div', { class: 'status' }, '忙碌')
              ])
            ]),
            h('div', { class: 'team-chat' }, [
              h('div', { class: 'chat-message' }, [
                h('strong', '王强: '),
                h('span', '深圳科技的合同已经发送')
              ]),
              h('div', { class: 'chat-message' }, [
                h('strong', '李梅: '),
                h('span', '收到，我来跟进签约')
              ])
            ])
          ])
        ])
      },
      {
        title: '任务分配',
        brief: '智能派工',
        module: '协作中心',
        description: '根据团队成员能力和工作量智能分配任务。',
        component: () => h('div', { class: 'interface-assignment' }, [
          h('div', { class: 'assignment-board' }, [
            h('h3', '任务看板'),
            h('div', { class: 'kanban-columns' }, [
              h('div', { class: 'kanban-column' }, [
                h('div', { class: 'column-header' }, '待处理'),
                h('div', { class: 'task-card' }, [
                  h('div', { class: 'task-title' }, '联系新客户'),
                  h('div', { class: 'task-assignee' }, '待分配')
                ])
              ]),
              h('div', { class: 'kanban-column' }, [
                h('div', { class: 'column-header' }, '进行中'),
                h('div', { class: 'task-card' }, [
                  h('div', { class: 'task-title' }, '准备提案'),
                  h('div', { class: 'task-assignee' }, '王强')
                ])
              ]),
              h('div', { class: 'kanban-column' }, [
                h('div', { class: 'column-header' }, '已完成'),
                h('div', { class: 'task-card done' }, [
                  h('div', { class: 'task-title' }, '合同审核'),
                  h('div', { class: 'task-assignee' }, '李梅')
                ])
              ])
            ])
          ])
        ])
      },
      {
        title: '知识共享',
        brief: '团队知识库',
        module: '协作中心',
        description: '建立团队知识库，沉淀最佳实践。',
        component: () => h('div', { class: 'interface-knowledge' }, [
          h('div', { class: 'knowledge-base' }, [
            h('h3', '团队知识库'),
            h('div', { class: 'knowledge-categories' }, [
              h('div', { class: 'category' }, [
                h('div', { class: 'category-icon' }, '📚'),
                h('div', { class: 'category-name' }, '销售话术')
              ]),
              h('div', { class: 'category' }, [
                h('div', { class: 'category-icon' }, '🎯'),
                h('div', { class: 'category-name' }, '成功案例')
              ]),
              h('div', { class: 'category' }, [
                h('div', { class: 'category-icon' }, '💡'),
                h('div', { class: 'category-name' }, '最佳实践')
              ])
            ]),
            h('div', { class: 'recent-docs' }, [
              h('h4', '最新文档'),
              h('div', { class: 'doc-item' }, '📄 金融行业销售策略'),
              h('div', { class: 'doc-item' }, '📄 异议处理技巧')
            ])
          ])
        ])
      },
      {
        title: '绩效管理',
        brief: '团队绩效跟踪',
        module: '协作中心',
        description: '实时跟踪团队和个人绩效表现。',
        component: () => h('div', { class: 'interface-performance' }, [
          h('div', { class: 'performance-dashboard' }, [
            h('h3', '团队绩效'),
            h('div', { class: 'team-ranking' }, [
              h('div', { class: 'rank-item' }, [
                h('div', { class: 'rank' }, '🥇'),
                h('div', { class: 'member-info' }, [
                  h('div', { class: 'name' }, '王强'),
                  h('div', { class: 'achievement' }, '完成率: 125%')
                ])
              ]),
              h('div', { class: 'rank-item' }, [
                h('div', { class: 'rank' }, '🥈'),
                h('div', { class: 'member-info' }, [
                  h('div', { class: 'name' }, '李梅'),
                  h('div', { class: 'achievement' }, '完成率: 118%')
                ])
              ]),
              h('div', { class: 'rank-item' }, [
                h('div', { class: 'rank' }, '🥉'),
                h('div', { class: 'member-info' }, [
                  h('div', { class: 'name' }, '张华'),
                  h('div', { class: 'achievement' }, '完成率: 102%')
                ])
              ])
            ])
          ])
        ])
      }
    ],
    mobile: [
      {
        title: '移动工作台',
        brief: '随时随地办公',
        module: '移动端',
        description: '手机端完整功能支持，随时处理业务。',
        component: () => h('div', { class: 'interface-mobile' }, [
          h('div', { class: 'mobile-device' }, [
            h('div', { class: 'mobile-screen' }, [
              h('div', { class: 'mobile-header' }, [
                h('span', { class: 'time' }, '09:41'),
                h('span', { class: 'battery' }, '🔋')
              ]),
              h('div', { class: 'mobile-app' }, [
                h('div', { class: 'app-header' }, 'SalesNail'),
                h('div', { class: 'mobile-nav' }, [
                  h('div', { class: 'nav-item' }, '📊'),
                  h('div', { class: 'nav-item active' }, '👥'),
                  h('div', { class: 'nav-item' }, '📈'),
                  h('div', { class: 'nav-item' }, '💬')
                ]),
                h('div', { class: 'mobile-content' }, [
                  h('div', { class: 'mobile-card' }, [
                    h('div', { class: 'card-title' }, '今日任务'),
                    h('div', { class: 'card-content' }, '5个待办事项')
                  ]),
                  h('div', { class: 'mobile-card' }, [
                    h('div', { class: 'card-title' }, '新线索'),
                    h('div', { class: 'card-content' }, '3个待处理')
                  ])
                ])
              ])
            ])
          ])
        ])
      },
      {
        title: '消息推送',
        brief: '实时通知',
        module: '移动端',
        description: '重要事件实时推送，不错过任何商机。',
        component: () => h('div', { class: 'interface-notifications' }, [
          h('div', { class: 'notification-center' }, [
            h('h3', '消息中心'),
            h('div', { class: 'notification-list' }, [
              h('div', { class: 'notification new' }, [
                h('div', { class: 'notif-icon' }, '🔔'),
                h('div', { class: 'notif-content' }, [
                  h('div', { class: 'notif-title' }, '新的高价值线索'),
                  h('div', { class: 'notif-desc' }, '深圳科技-张经理 评分95')
                ]),
                h('div', { class: 'notif-time' }, '刚刚')
              ]),
              h('div', { class: 'notification' }, [
                h('div', { class: 'notif-icon' }, '📅'),
                h('div', { class: 'notif-content' }, [
                  h('div', { class: 'notif-title' }, '会议提醒'),
                  h('div', { class: 'notif-desc' }, '下午2点产品演示')
                ]),
                h('div', { class: 'notif-time' }, '10分钟前')
              ])
            ])
          ])
        ])
      },
      {
        title: '快速录入',
        brief: '移动数据采集',
        module: '移动端',
        description: '支持语音、拍照等快速录入方式。',
        component: () => h('div', { class: 'interface-quick-input' }, [
          h('div', { class: 'quick-input-panel' }, [
            h('h3', '快速录入'),
            h('div', { class: 'input-methods' }, [
              h('div', { class: 'input-method' }, [
                h('div', { class: 'method-icon' }, '🎤'),
                h('div', { class: 'method-name' }, '语音输入'),
                h('div', { class: 'method-desc' }, '语音转文字记录')
              ]),
              h('div', { class: 'input-method' }, [
                h('div', { class: 'method-icon' }, '📷'),
                h('div', { class: 'method-name' }, '拍照识别'),
                h('div', { class: 'method-desc' }, '名片识别录入')
              ]),
              h('div', { class: 'input-method' }, [
                h('div', { class: 'method-icon' }, '📍'),
                h('div', { class: 'method-name' }, '位置签到'),
                h('div', { class: 'method-desc' }, '客户拜访打卡')
              ])
            ])
          ])
        ])
      },
      {
        title: '离线功能',
        brief: '无网络也能用',
        module: '移动端',
        description: '支持离线使用，数据自动同步。',
        component: () => h('div', { class: 'interface-offline' }, [
          h('div', { class: 'offline-panel' }, [
            h('h3', '离线模式'),
            h('div', { class: 'offline-status' }, [
              h('div', { class: 'status-indicator offline' }),
              h('span', '当前离线')
            ]),
            h('div', { class: 'offline-features' }, [
              h('div', { class: 'feature available' }, '✅ 查看客户资料'),
              h('div', { class: 'feature available' }, '✅ 添加跟进记录'),
              h('div', { class: 'feature available' }, '✅ 查看日程'),
              h('div', { class: 'feature pending' }, '⏳ 等待同步: 3条记录')
            ]),
            h('div', { class: 'sync-info' }, '网络恢复后自动同步')
          ])
        ])
      }
    ],
    ai: [
      {
        title: 'AI对话助手',
        brief: '智能问答',
        module: 'AI助手',
        description: '通过自然语言对话获取信息和执行操作。',
        component: () => h('div', { class: 'interface-ai-chat' }, [
          h('div', { class: 'ai-chat-panel' }, [
            h('h3', 'AI 助手'),
            h('div', { class: 'chat-messages' }, [
              h('div', { class: 'message user' }, [
                h('div', { class: 'message-content' }, '本月销售额是多少？')
              ]),
              h('div', { class: 'message ai' }, [
                h('div', { class: 'message-content' }, [
                  h('p', '本月销售额为 ￥3.2M，同比增长23%。'),
                  h('div', { class: 'ai-suggestion' }, [
                    h('p', '建议关注：'),
                    h('ul', [
                      h('li', 'Top3产品贡献了60%销售额'),
                      h('li', '华东区域增长最快(+35%)')
                    ])
                  ])
                ])
              ])
            ]),
            h('div', { class: 'chat-input' }, [
              h('input', { placeholder: '输入问题...' }),
              h('button', '发送')
            ])
          ])
        ])
      },
      {
        title: '智能推荐',
        brief: 'AI销售建议',
        module: 'AI助手',
        description: '基于数据分析提供智能销售建议。',
        component: () => h('div', { class: 'interface-recommendations' }, [
          h('div', { class: 'recommendations-panel' }, [
            h('h3', 'AI 推荐'),
            h('div', { class: 'recommendation-cards' }, [
              h('div', { class: 'rec-card high-priority' }, [
                h('div', { class: 'rec-badge' }, '⚡ 高优先级'),
                h('div', { class: 'rec-title' }, '立即联系张经理'),
                h('div', { class: 'rec-reason' }, '该客户已浏览产品页面5次，意向度高'),
                h('button', { class: 'rec-action' }, '立即行动')
              ]),
              h('div', { class: 'rec-card' }, [
                h('div', { class: 'rec-badge' }, '💡 建议'),
                h('div', { class: 'rec-title' }, '发送案例给李总'),
                h('div', { class: 'rec-reason' }, '同行业成功案例可提高成交率'),
                h('button', { class: 'rec-action' }, '查看详情')
              ])
            ])
          ])
        ])
      },
      {
        title: '风险预警',
        brief: 'AI风险识别',
        module: 'AI助手',
        description: '提前识别客户流失风险和商机风险。',
        component: () => h('div', { class: 'interface-risk' }, [
          h('div', { class: 'risk-panel' }, [
            h('h3', 'AI 风险预警'),
            h('div', { class: 'risk-alerts' }, [
              h('div', { class: 'alert-item high' }, [
                h('div', { class: 'alert-icon' }, '⚠️'),
                h('div', { class: 'alert-content' }, [
                  h('div', { class: 'alert-title' }, '客户流失风险'),
                  h('div', { class: 'alert-desc' }, '北京制造 - 30天未互动'),
                  h('div', { class: 'alert-action' }, '建议: 安排拜访或发送关怀邮件')
                ])
              ]),
              h('div', { class: 'alert-item medium' }, [
                h('div', { class: 'alert-icon' }, '📉'),
                h('div', { class: 'alert-content' }, [
                  h('div', { class: 'alert-title' }, '商机停滞'),
                  h('div', { class: 'alert-desc' }, '5个商机超过2周无进展'),
                  h('div', { class: 'alert-action' }, '建议: 重新评估并调整策略')
                ])
              ])
            ])
          ])
        ])
      },
      {
        title: '智能报告',
        brief: 'AI数据洞察',
        module: 'AI助手',
        description: 'AI自动生成业务洞察报告。',
        component: () => h('div', { class: 'interface-insights' }, [
          h('div', { class: 'insights-panel' }, [
            h('h3', 'AI 业务洞察'),
            h('div', { class: 'insight-summary' }, [
              h('h4', '本周关键发现'),
              h('div', { class: 'insight-item' }, [
                h('div', { class: 'insight-icon' }, '📈'),
                h('div', { class: 'insight-text' }, '教育行业询盘增长156%，建议加大投入')
              ]),
              h('div', { class: 'insight-item' }, [
                h('div', { class: 'insight-icon' }, '🎯'),
                h('div', { class: 'insight-text' }, '下午2-4点客户回复率最高(68%)')
              ]),
              h('div', { class: 'insight-item' }, [
                h('div', { class: 'insight-icon' }, '💰'),
                h('div', { class: 'insight-text' }, '捆绑销售方案成交率提升22%')
              ])
            ]),
            h('button', { class: 'btn-primary' }, '查看完整报告')
          ])
        ])
      }
    ]
  }
  
  return scenarioSteps[scenarioId] || scenarioSteps.sales
}

const currentStep = computed(() => {
  const steps = getDemoStepsForScenario(selectedScenario.value)
  return steps[currentStepIndex.value]
})

const demoStepsForCurrentScenario = computed(() => {
  return getDemoStepsForScenario(selectedScenario.value)
})
const progress = computed(() => {
  const steps = getDemoStepsForScenario(selectedScenario.value)
  return ((currentStepIndex.value + 1) / steps.length) * 100
})

const currentActions = computed(() => {
  const actions = []
  if (currentStepIndex.value === 0) {
    actions.push('点击线索查看详情', '批量导入线索', '设置线索来源')
  } else if (currentStepIndex.value === 1) {
    actions.push('调整评分规则', '查看评分详情', '手动修改评分')
  } else if (currentStepIndex.value === 2) {
    actions.push('添加跟进记录', '设置提醒', '分配销售人员')
  } else {
    actions.push('更新商机阶段', '查看转化报表', '导出数据')
  }
  return actions
})

const selectScenario = (id: string) => {
  selectedScenario.value = id
  currentStepIndex.value = 0
  ElMessage.success(`已切换到${scenarios.value.find(s => s.id === id)?.name}场景`)
}

const togglePlay = () => {
  isPlaying.value = !isPlaying.value
  if (isPlaying.value) {
    autoPlay()
  }
}

let autoPlayTimer: number | null = null

const autoPlay = () => {
  if (!isPlaying.value) return
  
  const steps = getDemoStepsForScenario(selectedScenario.value)
  autoPlayTimer = window.setTimeout(() => {
    if (currentStepIndex.value < steps.length - 1) {
      currentStepIndex.value++
      autoPlay()
    } else {
      isPlaying.value = false
      ElMessage.success('演示已完成')
    }
  }, 4000) // 增加到4秒，给用户更多时间观看
}

onMounted(() => {
  // 可以在这里添加初始化动画
})

onUnmounted(() => {
  if (autoPlayTimer) {
    clearTimeout(autoPlayTimer)
  }
})

const resetDemo = () => {
  currentStepIndex.value = 0
  isPlaying.value = false
}

const goToStep = (index: number) => {
  currentStepIndex.value = index
  isPlaying.value = false
}

const fullScreen = () => {
  if (demoScreen.value) {
    demoScreen.value.requestFullscreen()
  }
}
</script>

<style scoped lang="scss">
.demo-container {
  .page-header {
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
  
  .scenario-card {
    margin-bottom: 20px;
    
    .scenario-item {
      padding: 20px;
      text-align: center;
      border: 2px solid #e4e7ed;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s;
      
      &:hover {
        border-color: var(--primary-color);
        transform: translateY(-4px);
      }
      
      &.active {
        border-color: var(--primary-color);
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: #fff;
        
        .scenario-desc {
          color: rgba(255, 255, 255, 0.9);
        }
      }
      
      .scenario-icon {
        font-size: 32px;
        margin-bottom: 12px;
      }
      
      .scenario-name {
        font-size: 16px;
        font-weight: 500;
        margin-bottom: 4px;
      }
      
      .scenario-desc {
        font-size: 12px;
        color: #909399;
      }
    }
  }
  
  .demo-screen {
    margin-bottom: 20px;
    
    .screen-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .demo-content {
      min-height: 400px;
      background: #f5f7fa;
      border-radius: 8px;
      padding: 20px;
      position: relative;
      overflow: hidden;
      
      .step-title {
        font-size: 20px;
        color: #303133;
        margin-bottom: 16px;
        animation: fadeInDown 0.5s ease;
      }
      
      .step-description {
        color: #606266;
        margin-top: 16px;
        line-height: 1.6;
        animation: fadeInUp 0.5s ease 0.2s both;
      }
      
      .step-demo {
        animation: fadeIn 0.8s ease 0.1s both;
      }
      
      .mock-interface {
        background: #fff;
        border: 1px solid #e4e7ed;
        border-radius: 8px;
        overflow: hidden;
        
        .mock-header {
          background: #001529;
          color: #fff;
          padding: 12px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          
          .mock-logo {
            font-size: 18px;
            font-weight: 600;
          }
          
          .mock-nav {
            display: flex;
            gap: 24px;
            
            span {
              cursor: pointer;
              opacity: 0.7;
              
              &.active {
                opacity: 1;
                border-bottom: 2px solid #fff;
              }
            }
          }
        }
        
        .mock-body {
          padding: 20px;
          min-height: 200px;
          
          :deep(.mock-content) {
            .lead-item, .score-item, .timeline-item {
              padding: 12px;
              background: #f5f7fa;
              border-radius: 4px;
              margin-bottom: 8px;
            }
            
            .score-item {
              &.high { border-left: 4px solid #52c41a; }
              &.medium { border-left: 4px solid #faad14; }
              &.low { border-left: 4px solid #f5222d; }
            }
            
            .funnel-stage {
              padding: 12px;
              background: #e6f7ff;
              border-left: 4px solid #1890ff;
              margin-bottom: 8px;
              
              &.success {
                background: #f6ffed;
                border-left-color: #52c41a;
              }
            }
          }
        }
      }
    }
    
    .demo-progress {
      margin-top: 20px;
      
      .step-indicators {
        display: flex;
        justify-content: space-between;
        margin-top: 12px;
        
        .step-dot {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #e4e7ed;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.3s;
          
          &.active {
            background: var(--primary-color);
            color: #fff;
          }
          
          &.completed {
            background: #52c41a;
            color: #fff;
          }
        }
      }
    }
  }
  
  .demo-guide {
    margin-bottom: 20px;
    
    .timeline-content {
      cursor: pointer;
      
      &:hover {
        .timeline-title {
          color: var(--primary-color);
        }
      }
      
      .timeline-title {
        font-size: 14px;
        font-weight: 500;
        color: #303133;
        margin-bottom: 4px;
      }
      
      .timeline-desc {
        font-size: 12px;
        color: #909399;
      }
    }
  }
  
  .interaction-tips {
    .action-list {
      margin: 8px 0;
      padding-left: 20px;
      
      li {
        line-height: 1.8;
      }
    }
    
    .qa-section {
      margin-top: 20px;
      
      h4 {
        font-size: 14px;
        color: #303133;
        margin-bottom: 12px;
      }
    }
  }
  
  // 新增的真实界面样式
  :deep(.interface-leads) {
    display: flex;
    gap: 20px;
    height: 400px;
    animation: fadeIn 0.6s ease;
    
    .interface-sidebar {
      width: 200px;
      background: #f5f7fa;
      border-radius: 8px;
      padding: 16px;
      
      .sidebar-menu {
        .menu-item {
          padding: 10px 12px;
          margin-bottom: 8px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s;
          
          &:hover {
            background: #e6f7ff;
          }
          
          &.active {
            background: var(--primary-color);
            color: #fff;
          }
          
          .icon {
            font-size: 16px;
          }
        }
      }
    }
    
    .interface-main {
      flex: 1;
      
      .toolbar {
        display: flex;
        gap: 12px;
        margin-bottom: 16px;
        
        .btn-primary, .btn-secondary {
          padding: 8px 16px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          font-size: 14px;
        }
        
        .btn-primary {
          background: var(--primary-color);
          color: #fff;
        }
        
        .btn-secondary {
          background: #fff;
          border: 1px solid #e4e7ed;
        }
        
        .search-input {
          flex: 1;
          padding: 8px 12px;
          border: 1px solid #e4e7ed;
          border-radius: 6px;
        }
      }
      
      .lead-cards {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 16px;
        
        .lead-card {
          background: #fff;
          border: 1px solid #e4e7ed;
          border-radius: 8px;
          padding: 16px;
          transition: all 0.3s;
          animation: scaleIn 0.5s ease;
          
          &:hover {
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            transform: translateY(-2px);
          }
          
          &.new {
            border-color: #52c41a;
            background: linear-gradient(135deg, #fff 0%, #f6ffed 100%);
          }
          
          .lead-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 12px;
            
            .lead-badge {
              padding: 2px 8px;
              border-radius: 4px;
              font-size: 12px;
              
              &.new-badge {
                background: #52c41a;
                color: #fff;
              }
            }
            
            .lead-score {
              font-weight: 600;
              
              &.high { color: #52c41a; }
              &.medium { color: #faad14; }
              &.low { color: #f5222d; }
            }
            
            .lead-time {
              color: #909399;
              font-size: 12px;
            }
          }
          
          .lead-info {
            .lead-name {
              font-size: 16px;
              font-weight: 600;
              margin-bottom: 4px;
            }
            
            .lead-company {
              color: #606266;
              margin-bottom: 8px;
            }
            
            .lead-tags {
              display: flex;
              gap: 8px;
              flex-wrap: wrap;
              
              .tag {
                padding: 2px 8px;
                background: #f0f2f5;
                border-radius: 4px;
                font-size: 12px;
              }
            }
          }
          
          .lead-actions {
            display: flex;
            gap: 8px;
            margin-top: 12px;
            
            .action-btn {
              flex: 1;
              padding: 6px;
              border: 1px solid #e4e7ed;
              background: #fff;
              border-radius: 4px;
              cursor: pointer;
              font-size: 12px;
              
              &:hover {
                background: #f5f7fa;
              }
            }
          }
        }
      }
    }
  }
  
  :deep(.interface-score) {
    padding: 20px;
    
    .score-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      
      h3 {
        font-size: 18px;
        margin: 0;
      }
      
      .btn-setting {
        padding: 6px 12px;
        border: 1px solid #e4e7ed;
        background: #fff;
        border-radius: 6px;
        cursor: pointer;
      }
    }
    
    .score-stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-bottom: 24px;
      
      .stat-card {
        text-align: center;
        padding: 16px;
        background: #f5f7fa;
        border-radius: 8px;
        
        .stat-value {
          font-size: 32px;
          font-weight: 600;
          
          &.high { color: #52c41a; }
          &.medium { color: #faad14; }
          &.low { color: #f5222d; }
        }
        
        .stat-label {
          color: #606266;
          margin-top: 4px;
        }
      }
    }
    
    .score-details {
      .score-item {
        margin-bottom: 16px;
        
        .score-bar {
          position: relative;
          height: 32px;
          background: #f0f2f5;
          border-radius: 16px;
          margin-bottom: 8px;
          
          .bar-fill {
            height: 100%;
            border-radius: 16px;
            transition: width 0.3s;
          }
          
          .score-text {
            position: absolute;
            right: 12px;
            top: 50%;
            transform: translateY(-50%);
            font-weight: 600;
            color: #fff;
          }
          
          &.high .bar-fill { background: linear-gradient(90deg, #52c41a, #73d13d); }
          &.medium .bar-fill { background: linear-gradient(90deg, #faad14, #ffc53d); }
          &.low .bar-fill { background: linear-gradient(90deg, #f5222d, #ff7875); }
        }
        
        .score-info {
          padding-left: 12px;
          
          strong {
            display: block;
            margin-bottom: 4px;
          }
          
          .score-factors {
            color: #909399;
            font-size: 12px;
          }
        }
      }
    }
  }
  
  :deep(.interface-follow) {
    display: flex;
    gap: 20px;
    
    .customer-profile {
      flex: 1;
      
      .profile-header {
        display: flex;
        gap: 16px;
        padding: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 8px;
        color: #fff;
        margin-bottom: 16px;
        
        .profile-avatar {
          width: 60px;
          height: 60px;
          background: rgba(255,255,255,0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: 600;
        }
        
        .profile-info {
          flex: 1;
          
          h3 {
            margin: 0 0 8px 0;
            font-size: 20px;
          }
          
          p {
            margin: 0 0 8px 0;
            opacity: 0.9;
          }
          
          .profile-tags {
            display: flex;
            gap: 8px;
            
            .tag {
              padding: 2px 8px;
              background: rgba(255,255,255,0.2);
              border-radius: 4px;
              font-size: 12px;
            }
          }
        }
      }
      
      .quick-actions {
        display: flex;
        gap: 8px;
        margin-bottom: 20px;
        
        .action-btn {
          flex: 1;
          padding: 10px;
          border: 1px solid #e4e7ed;
          background: #fff;
          border-radius: 6px;
          cursor: pointer;
          text-align: center;
          
          &.primary {
            background: var(--primary-color);
            color: #fff;
            border-color: var(--primary-color);
          }
          
          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          }
        }
      }
    }
    
    .follow-timeline {
      flex: 1;
      
      h4 {
        margin: 0 0 16px 0;
        font-size: 16px;
      }
      
      .timeline {
        position: relative;
        padding-left: 20px;
        
        &::before {
          content: '';
          position: absolute;
          left: 6px;
          top: 8px;
          bottom: 8px;
          width: 2px;
          background: #e4e7ed;
        }
        
        .timeline-item {
          position: relative;
          margin-bottom: 20px;
          
          .timeline-dot {
            position: absolute;
            left: -14px;
            top: 4px;
            width: 12px;
            height: 12px;
            background: #fff;
            border: 2px solid #909399;
            border-radius: 50%;
          }
          
          &.new .timeline-dot {
            border-color: var(--primary-color);
            background: var(--primary-color);
          }
          
          .timeline-content {
            padding: 8px 12px;
            background: #f5f7fa;
            border-radius: 6px;
            
            .timeline-time {
              color: #909399;
              font-size: 12px;
              margin-bottom: 4px;
            }
            
            .timeline-title {
              font-weight: 500;
              margin-bottom: 4px;
            }
            
            .timeline-desc {
              color: #606266;
              font-size: 13px;
            }
          }
        }
      }
      
      .add-follow {
        margin-top: 20px;
        
        .follow-input {
          width: 100%;
          padding: 8px;
          border: 1px solid #e4e7ed;
          border-radius: 6px;
          resize: vertical;
          min-height: 60px;
          margin-bottom: 12px;
        }
        
        .btn-primary {
          padding: 8px 16px;
          background: var(--primary-color);
          color: #fff;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }
      }
    }
  }
  
  :deep(.interface-funnel) {
    padding: 20px;
    
    .funnel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      
      h3 {
        margin: 0;
        font-size: 18px;
      }
      
      .funnel-stats {
        display: flex;
        align-items: center;
        gap: 8px;
        
        .success { color: #52c41a; }
        .primary { color: var(--primary-color); }
        .divider { color: #d9d9d9; margin: 0 4px; }
      }
    }
    
    .funnel-stages {
      display: flex;
      gap: 12px;
      overflow-x: auto;
      padding-bottom: 12px;
      
      .stage {
        min-width: 180px;
        background: #f5f7fa;
        border-radius: 8px;
        padding: 12px;
        
        &.success {
          background: linear-gradient(135deg, #52c41a 0%, #73d13d 100%);
          color: #fff;
          
          .stage-header, .stage-value {
            color: #fff;
          }
        }
        
        .stage-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
          
          .stage-name {
            font-weight: 500;
            font-size: 14px;
          }
          
          .stage-count {
            background: rgba(0,0,0,0.1);
            padding: 2px 8px;
            border-radius: 12px;
            font-size: 12px;
          }
        }
        
        .stage-cards {
          .opp-card {
            background: #fff;
            padding: 10px;
            border-radius: 6px;
            margin-bottom: 8px;
            cursor: pointer;
            transition: all 0.3s;
            
            &:hover {
              transform: translateX(4px);
            }
            
            &.hot {
              border: 2px solid #ff4d4f;
            }
            
            .opp-name {
              font-size: 13px;
              font-weight: 500;
              margin-bottom: 4px;
            }
            
            .opp-value {
              color: var(--primary-color);
              font-weight: 600;
              margin-bottom: 6px;
            }
            
            .opp-progress {
              display: flex;
              align-items: center;
              gap: 8px;
              
              .progress-bar {
                flex: 1;
                height: 4px;
                background: #f0f2f5;
                border-radius: 2px;
                
                .progress-fill {
                  height: 100%;
                  background: #1890ff;
                  border-radius: 2px;
                  transition: width 0.3s;
                  
                  &.success {
                    background: #52c41a;
                  }
                }
              }
              
              span {
                font-size: 11px;
                color: #909399;
              }
            }
          }
        }
        
        .stage-value {
          font-size: 20px;
          font-weight: 600;
          text-align: center;
          padding: 20px 0;
        }
      }
    }
  }
  
  // 其他新场景界面样式（精简版）
  :deep(.interface-marketing),
  :deep(.interface-audience),
  :deep(.interface-content),
  :deep(.interface-tracking),
  :deep(.interface-ticket),
  :deep(.interface-assign),
  :deep(.interface-kb),
  :deep(.interface-survey),
  :deep(.interface-dashboard),
  :deep(.interface-sales-analysis),
  :deep(.interface-prediction),
  :deep(.interface-reports),
  :deep(.interface-workflow),
  :deep(.interface-triggers),
  :deep(.interface-tasks),
  :deep(.interface-monitoring),
  :deep(.interface-team),
  :deep(.interface-assignment),
  :deep(.interface-knowledge),
  :deep(.interface-performance),
  :deep(.interface-mobile),
  :deep(.interface-notifications),
  :deep(.interface-quick-input),
  :deep(.interface-offline),
  :deep(.interface-ai-chat),
  :deep(.interface-recommendations),
  :deep(.interface-risk),
  :deep(.interface-insights) {
    padding: 20px;
    min-height: 300px;
    
    h3, h4 {
      margin: 0 0 16px 0;
      color: #303133;
    }
    
    .btn-primary, .btn-secondary {
      padding: 8px 16px;
      border-radius: 6px;
      border: none;
      cursor: pointer;
      font-size: 14px;
    }
    
    .btn-primary {
      background: var(--primary-color);
      color: #fff;
    }
    
    .input-field, .select-field, .textarea-field {
      width: 100%;
      padding: 8px 12px;
      border: 1px solid #e4e7ed;
      border-radius: 6px;
      margin-bottom: 12px;
    }
    
    .metric-card, .dashboard-card, .stat-card {
      background: #fff;
      border: 1px solid #e4e7ed;
      border-radius: 8px;
      padding: 16px;
      text-align: center;
      
      .card-title, .metric-label, .stat-label {
        color: #909399;
        font-size: 12px;
        margin-bottom: 8px;
      }
      
      .card-value, .metric-value, .stat-value {
        font-size: 24px;
        font-weight: 600;
        color: #303133;
      }
      
      .card-trend {
        margin-top: 8px;
        font-size: 12px;
        
        &.up { color: #52c41a; }
        &.down { color: #f5222d; }
      }
    }
  }
  
  // 动画效果
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  // 移动设备模拟样式
  :deep(.mobile-device) {
    width: 320px;
    height: 568px;
    background: #000;
    border-radius: 36px;
    padding: 12px;
    margin: 0 auto;
    
    .mobile-screen {
      width: 100%;
      height: 100%;
      background: #fff;
      border-radius: 24px;
      overflow: hidden;
      
      .mobile-header {
        display: flex;
        justify-content: space-between;
        padding: 8px 16px;
        background: #f5f7fa;
        font-size: 12px;
      }
      
      .mobile-app {
        .app-header {
          padding: 12px;
          background: var(--primary-color);
          color: #fff;
          text-align: center;
          font-weight: 600;
        }
        
        .mobile-nav {
          display: flex;
          justify-content: space-around;
          padding: 12px;
          border-bottom: 1px solid #e4e7ed;
          
          .nav-item {
            font-size: 20px;
            cursor: pointer;
            opacity: 0.5;
            
            &.active {
              opacity: 1;
              color: var(--primary-color);
            }
          }
        }
        
        .mobile-content {
          padding: 16px;
          
          .mobile-card {
            background: #f5f7fa;
            border-radius: 8px;
            padding: 12px;
            margin-bottom: 12px;
            
            .card-title {
              font-weight: 500;
              margin-bottom: 4px;
            }
            
            .card-content {
              color: #606266;
              font-size: 13px;
            }
          }
        }
      }
    }
  }
}
</style>