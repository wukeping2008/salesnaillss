<template>
  <div class="product-show">
    <!-- Product Hero Section -->
    <div class="hero-section">
      <el-row :gutter="20" align="middle">
        <el-col :xs="24" :lg="12">
          <h1 class="hero-title">SalesNail 2.0</h1>
          <p class="hero-subtitle">智能销售管理平台</p>
          <p class="hero-description">
            通过AI驱动的销售自动化和智能分析，帮助您的团队提升销售效率，
            实现业绩增长。集成CRM、销售预测、客户洞察等功能于一体。
          </p>
          <div class="hero-actions">
            <el-button type="primary" size="large" @click="showDemo">
              <el-icon><VideoPlay /></el-icon>
              观看演示
            </el-button>
            <el-button size="large" @click="downloadBrochure">
              <el-icon><Download /></el-icon>
              下载资料
            </el-button>
          </div>
        </el-col>
        <el-col :xs="24" :lg="12">
          <div class="hero-image">
            <div class="mockup-browser">
              <div class="browser-header">
                <span class="browser-dot"></span>
                <span class="browser-dot"></span>
                <span class="browser-dot"></span>
              </div>
              <div class="browser-content">
                <img src="/dashboard-preview.png" alt="Dashboard Preview" />
                <div class="placeholder-dashboard">
                  <div class="placeholder-header"></div>
                  <div class="placeholder-cards">
                    <div class="placeholder-card"></div>
                    <div class="placeholder-card"></div>
                    <div class="placeholder-card"></div>
                    <div class="placeholder-card"></div>
                  </div>
                  <div class="placeholder-chart"></div>
                </div>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    
    <!-- Core Features -->
    <div class="features-section">
      <h2 class="section-title">核心功能</h2>
      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :lg="6" v-for="feature in features" :key="feature.id">
          <el-card class="feature-card" :class="{ highlight: feature.highlight }">
            <div class="feature-icon">
              <el-icon :size="32">
                <component :is="feature.icon" />
              </el-icon>
            </div>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
            <el-button type="text" @click="showFeatureDetail(feature)">
              了解更多 <el-icon><ArrowRight /></el-icon>
            </el-button>
          </el-card>
        </el-col>
      </el-row>
    </div>
    
    <!-- Comparison Table -->
    <div class="comparison-section">
      <h2 class="section-title">产品对比</h2>
      <el-table :data="comparisonData" style="width: 100%">
        <el-table-column prop="feature" label="功能特性" width="200" />
        <el-table-column prop="salesNail" label="SalesNail" align="center">
          <template #default="scope">
            <el-icon v-if="scope.row.salesNail === true" color="#10b981" :size="20">
              <CircleCheck />
            </el-icon>
            <el-icon v-else-if="scope.row.salesNail === false" color="#ef4444" :size="20">
              <CircleClose />
            </el-icon>
            <span v-else>{{ scope.row.salesNail }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="competitor1" label="竞品 A" align="center">
          <template #default="scope">
            <el-icon v-if="scope.row.competitor1 === true" color="#10b981" :size="20">
              <CircleCheck />
            </el-icon>
            <el-icon v-else-if="scope.row.competitor1 === false" color="#ef4444" :size="20">
              <CircleClose />
            </el-icon>
            <span v-else>{{ scope.row.competitor1 }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="competitor2" label="竞品 B" align="center">
          <template #default="scope">
            <el-icon v-if="scope.row.competitor2 === true" color="#10b981" :size="20">
              <CircleCheck />
            </el-icon>
            <el-icon v-else-if="scope.row.competitor2 === false" color="#ef4444" :size="20">
              <CircleClose />
            </el-icon>
            <span v-else>{{ scope.row.competitor2 }}</span>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <!-- Success Cases -->
    <div class="cases-section">
      <h2 class="section-title">成功案例</h2>
      <el-carousel :interval="5000" type="card" height="300px">
        <el-carousel-item v-for="case_ in successCases" :key="case_.id">
          <el-card class="case-card">
            <div class="case-header">
              <img :src="case_.logo" :alt="case_.company" class="company-logo" />
              <div class="case-info">
                <h3>{{ case_.company }}</h3>
                <p>{{ case_.industry }}</p>
              </div>
            </div>
            <div class="case-content">
              <p class="case-quote">"{{ case_.quote }}"</p>
              <div class="case-metrics">
                <div class="metric">
                  <span class="metric-value">{{ case_.metrics.efficiency }}</span>
                  <span class="metric-label">效率提升</span>
                </div>
                <div class="metric">
                  <span class="metric-value">{{ case_.metrics.revenue }}</span>
                  <span class="metric-label">收入增长</span>
                </div>
                <div class="metric">
                  <span class="metric-value">{{ case_.metrics.satisfaction }}</span>
                  <span class="metric-label">客户满意度</span>
                </div>
              </div>
            </div>
          </el-card>
        </el-carousel-item>
      </el-carousel>
    </div>
    
    <!-- CTA Section -->
    <div class="cta-section">
      <el-card>
        <h2>准备好提升您的销售业绩了吗？</h2>
        <p>立即开始使用 SalesNail，体验智能销售管理的强大功能</p>
        <div class="cta-buttons">
          <el-button type="primary" size="large" @click="startTrial">
            开始免费试用
          </el-button>
          <el-button size="large" @click="contactSales">
            联系销售团队
          </el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
  VideoPlay,
  Download,
  ArrowRight,
  CircleCheck,
  CircleClose,
  User,
  Setting,
  DataAnalysis,
  Connection
} from '@element-plus/icons-vue'

const features = ref([
  {
    id: 1,
    title: '智能客户管理',
    description: '通过AI分析客户行为模式，预测购买意向，实现精准营销',
    icon: 'User',
    highlight: true
  },
  {
    id: 2,
    title: '销售自动化',
    description: '自动化销售流程，减少重复工作，让团队专注高价值任务',
    icon: 'Setting',
    highlight: true
  },
  {
    id: 3,
    title: '数据分析洞察',
    description: '实时销售数据分析，多维度报表，助力科学决策',
    icon: 'DataAnalysis',
    highlight: false
  },
  {
    id: 4,
    title: '团队协作平台',
    description: '销售团队协作工具，任务分配，进度追踪，提升团队效率',
    icon: 'Connection',
    highlight: false
  }
])

const comparisonData = ref([
  {
    feature: 'AI销售预测',
    salesNail: true,
    competitor1: false,
    competitor2: true
  },
  {
    feature: '自动化工作流',
    salesNail: true,
    competitor1: true,
    competitor2: false
  },
  {
    feature: '多渠道整合',
    salesNail: true,
    competitor1: false,
    competitor2: false
  },
  {
    feature: '实时数据分析',
    salesNail: true,
    competitor1: true,
    competitor2: true
  },
  {
    feature: '移动端支持',
    salesNail: true,
    competitor1: true,
    competitor2: true
  },
  {
    feature: '定制化程度',
    salesNail: '高',
    competitor1: '中',
    competitor2: '低'
  },
  {
    feature: '技术支持响应',
    salesNail: '24小时',
    competitor1: '48小时',
    competitor2: '72小时'
  }
])

const successCases = ref([
  {
    id: 1,
    company: '创新科技有限公司',
    industry: '科技行业',
    logo: '/company1.png',
    quote: 'SalesNail帮助我们将销售效率提升了45%，客户满意度也大幅提高',
    metrics: {
      efficiency: '+45%',
      revenue: '+32%',
      satisfaction: '95%'
    }
  },
  {
    id: 2,
    company: '全球贸易集团',
    industry: '国际贸易',
    logo: '/company2.png',
    quote: '通过SalesNail的智能分析，我们的销售预测准确率达到了90%以上',
    metrics: {
      efficiency: '+38%',
      revenue: '+28%',
      satisfaction: '92%'
    }
  },
  {
    id: 3,
    company: '金融服务公司',
    industry: '金融服务',
    logo: '/company3.png',
    quote: '自动化流程让我们的销售团队能够专注于更有价值的客户互动',
    metrics: {
      efficiency: '+52%',
      revenue: '+41%',
      satisfaction: '96%'
    }
  }
])

const showDemo = () => {
  ElMessage.info('正在打开产品演示...')
}

const downloadBrochure = () => {
  ElMessage.success('产品资料下载已开始')
}

const showFeatureDetail = (feature: any) => {
  ElMessage.info(`查看功能详情: ${feature.title}`)
}

const startTrial = () => {
  ElMessage.success('正在跳转到试用申请页面...')
}

const contactSales = () => {
  ElMessage.info('正在连接销售团队...')
}
</script>

<style lang="scss" scoped>
.product-show {
  .hero-section {
    margin-bottom: 60px;
    
    .hero-title {
      font-size: 48px;
      font-weight: 700;
      margin: 0 0 16px 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    
    .hero-subtitle {
      font-size: 24px;
      color: var(--text-secondary);
      margin: 0 0 24px 0;
    }
    
    .hero-description {
      font-size: 16px;
      line-height: 1.8;
      color: var(--text-secondary);
      margin-bottom: 32px;
    }
    
    .hero-actions {
      display: flex;
      gap: 16px;
    }
    
    .hero-image {
      .mockup-browser {
        background: white;
        border-radius: 8px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
        overflow: hidden;
        
        .browser-header {
          height: 40px;
          background: #f3f4f6;
          display: flex;
          align-items: center;
          padding: 0 16px;
          gap: 8px;
          
          .browser-dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: #d1d5db;
            
            &:first-child {
              background: #ef4444;
            }
            &:nth-child(2) {
              background: #f59e0b;
            }
            &:nth-child(3) {
              background: #10b981;
            }
          }
        }
        
        .browser-content {
          height: 400px;
          background: #f9fafb;
          
          .placeholder-dashboard {
            padding: 20px;
            
            .placeholder-header {
              height: 40px;
              background: #e5e7eb;
              border-radius: 4px;
              margin-bottom: 20px;
            }
            
            .placeholder-cards {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 16px;
              margin-bottom: 20px;
              
              .placeholder-card {
                height: 80px;
                background: white;
                border-radius: 4px;
                border: 1px solid #e5e7eb;
              }
            }
            
            .placeholder-chart {
              height: 200px;
              background: white;
              border-radius: 4px;
              border: 1px solid #e5e7eb;
            }
          }
        }
      }
    }
  }
  
  .section-title {
    font-size: 32px;
    font-weight: 600;
    text-align: center;
    margin: 0 0 48px 0;
  }
  
  .features-section {
    margin-bottom: 60px;
    
    .feature-card {
      height: 100%;
      text-align: center;
      transition: all 0.3s;
      cursor: pointer;
      
      &:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
      }
      
      &.highlight {
        border: 2px solid var(--primary-color);
      }
      
      .feature-icon {
        width: 64px;
        height: 64px;
        margin: 0 auto 16px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
      }
      
      h3 {
        font-size: 18px;
        margin: 0 0 12px 0;
      }
      
      p {
        color: var(--text-secondary);
        margin: 0 0 16px 0;
        min-height: 48px;
      }
    }
  }
  
  .comparison-section {
    margin-bottom: 60px;
  }
  
  .cases-section {
    margin-bottom: 60px;
    
    .case-card {
      height: 100%;
      
      .case-header {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-bottom: 20px;
        
        .company-logo {
          width: 60px;
          height: 60px;
          border-radius: 8px;
          background: #f3f4f6;
        }
        
        .case-info {
          h3 {
            margin: 0 0 4px 0;
            font-size: 18px;
          }
          
          p {
            margin: 0;
            color: var(--text-secondary);
            font-size: 14px;
          }
        }
      }
      
      .case-content {
        .case-quote {
          font-style: italic;
          color: var(--text-secondary);
          margin: 0 0 24px 0;
          line-height: 1.6;
        }
        
        .case-metrics {
          display: flex;
          justify-content: space-around;
          
          .metric {
            text-align: center;
            
            .metric-value {
              display: block;
              font-size: 24px;
              font-weight: 600;
              color: var(--primary-color);
              margin-bottom: 4px;
            }
            
            .metric-label {
              font-size: 12px;
              color: var(--text-secondary);
            }
          }
        }
      }
    }
  }
  
  .cta-section {
    text-align: center;
    
    h2 {
      font-size: 32px;
      margin: 0 0 16px 0;
    }
    
    p {
      font-size: 18px;
      color: var(--text-secondary);
      margin: 0 0 32px 0;
    }
    
    .cta-buttons {
      display: flex;
      justify-content: center;
      gap: 16px;
    }
  }
}
</style>