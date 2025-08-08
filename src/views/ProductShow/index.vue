<template>
  <div class="product-show-container">
    <div class="page-header">
      <h1 class="page-title">产品展示</h1>
      <p class="page-desc">全方位展示 SalesNail 产品特性与优势</p>
    </div>
    
    <!-- 产品概览 -->
    <el-card class="product-overview">
      <template #header>
        <div class="card-header">
          <span>产品概览</span>
          <div class="header-actions">
            <el-button type="primary" size="small" @click="playVideo">
              <el-icon><VideoPlay /></el-icon> 观看视频
            </el-button>
            <el-button size="small" @click="downloadBrochure">
              <el-icon><Download /></el-icon> 下载资料
            </el-button>
          </div>
        </div>
      </template>
      
      <div class="overview-content">
        <el-row :gutter="40">
          <el-col :xs="24" :lg="14">
            <h2 class="product-name">{{ product.name }}</h2>
            <p class="product-desc">{{ product.description }}</p>
            
            <div class="advantages-list">
              <div v-for="(adv, index) in product.advantages" :key="index" class="advantage-item">
                <el-icon class="check-icon"><CircleCheck /></el-icon>
                <span>{{ adv }}</span>
              </div>
            </div>
            
            <div class="action-buttons">
              <el-button type="primary" size="large" @click="requestDemo">
                申请演示
              </el-button>
              <el-button size="large" @click="freeTrial">
                免费试用
              </el-button>
            </div>
          </el-col>
          
          <el-col :xs="24" :lg="10">
            <div class="product-image">
              <img src="https://via.placeholder.com/500x300" alt="SalesNail Dashboard" />
            </div>
          </el-col>
        </el-row>
      </div>
    </el-card>
    
    <!-- 功能特性 -->
    <el-card class="features-section">
      <template #header>
        <div class="card-header">
          <span>核心功能</span>
          <el-radio-group v-model="selectedCategory" size="small">
            <el-radio-button label="">全部功能</el-radio-button>
            <el-radio-button label="线索管理">线索管理</el-radio-button>
            <el-radio-button label="自动化">自动化</el-radio-button>
            <el-radio-button label="数据分析">数据分析</el-radio-button>
            <el-radio-button label="AI智能">AI智能</el-radio-button>
          </el-radio-group>
        </div>
      </template>
      
      <el-row :gutter="20">
        <el-col v-for="feature in filteredFeatures" :key="feature.id" :xs="24" :sm="12" :lg="8">
          <div class="feature-card" @click="showFeatureDetail(feature)">
            <div class="feature-header">
              <div class="feature-icon">
                <el-icon><component :is="feature.icon" /></el-icon>
              </div>
              <el-tag size="small" :type="getCategoryType(feature.category)">
                {{ feature.category }}
              </el-tag>
            </div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-desc">{{ feature.description }}</p>
            <div v-if="feature.details" class="feature-details">
              <div v-for="(detail, idx) in feature.details.slice(0, 3)" :key="idx" class="detail-item">
                <el-icon size="12"><Check /></el-icon>
                <span>{{ detail }}</span>
              </div>
              <el-link v-if="feature.details.length > 3" type="primary">
                查看更多 →
              </el-link>
            </div>
          </div>
        </el-col>
      </el-row>
    </el-card>
    
    <!-- 价值主张 -->
    <el-card class="value-proposition">
      <template #header>
        <span>核心价值</span>
      </template>
      
      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :lg="6">
          <el-statistic title="销售效率提升" value="40">
            <template #suffix>%</template>
          </el-statistic>
        </el-col>
        <el-col :xs="24" :sm="12" :lg="6">
          <el-statistic title="销售周期缩短" value="25">
            <template #suffix>%</template>
          </el-statistic>
        </el-col>
        <el-col :xs="24" :sm="12" :lg="6">
          <el-statistic title="成交率提高" value="30">
            <template #suffix>%</template>
          </el-statistic>
        </el-col>
        <el-col :xs="24" :sm="12" :lg="6">
          <el-statistic title="获客成本降低" value="35">
            <template #suffix>%</template>
          </el-statistic>
        </el-col>
      </el-row>
    </el-card>
    
    <!-- 竞品对比 -->
    <el-card class="comparison-section">
      <template #header>
        <div class="card-header">
          <span>竞品对比</span>
          <el-switch
            v-model="showDetailedComparison"
            active-text="详细对比"
            inactive-text="简单对比"
          />
        </div>
      </template>
      
      <el-table :data="comparisonData" style="width: 100%" :max-height="400">
        <el-table-column prop="feature" label="功能特性" width="200" fixed />
        <el-table-column prop="salesnail" label="SalesNail" align="center" width="120">
          <template #header>
            <div class="column-header">
              <span>SalesNail</span>
              <el-tag type="danger" size="small">推荐</el-tag>
            </div>
          </template>
          <template #default="scope">
            <el-icon v-if="scope.row.salesnail === true" class="success-icon"><CircleCheck /></el-icon>
            <el-icon v-else-if="scope.row.salesnail === false" class="error-icon"><CircleClose /></el-icon>
            <span v-else class="text-value">{{ scope.row.salesnail }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="competitor1" label="Salesforce" align="center" width="120">
          <template #default="scope">
            <el-icon v-if="scope.row.competitor1 === true" class="success-icon"><CircleCheck /></el-icon>
            <el-icon v-else-if="scope.row.competitor1 === false" class="error-icon"><CircleClose /></el-icon>
            <span v-else class="text-value">{{ scope.row.competitor1 }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="competitor2" label="HubSpot" align="center" width="120">
          <template #default="scope">
            <el-icon v-if="scope.row.competitor2 === true" class="success-icon"><CircleCheck /></el-icon>
            <el-icon v-else-if="scope.row.competitor2 === false" class="error-icon"><CircleClose /></el-icon>
            <span v-else class="text-value">{{ scope.row.competitor2 }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="competitor3" label="纷享销客" align="center" width="120">
          <template #default="scope">
            <el-icon v-if="scope.row.competitor3 === true" class="success-icon"><CircleCheck /></el-icon>
            <el-icon v-else-if="scope.row.competitor3 === false" class="error-icon"><CircleClose /></el-icon>
            <span v-else class="text-value">{{ scope.row.competitor3 }}</span>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="comparison-summary">
        <el-alert
          title="SalesNail 综合评分最高"
          type="success"
          description="在功能完整性、易用性、性价比等多个维度上，SalesNail 都表现优异，是中国企业的最佳选择。"
          show-icon
          :closable="false"
        />
      </div>
    </el-card>
    
    <!-- 应用场景 -->
    <el-card class="use-cases-section">
      <template #header>
        <span>应用场景</span>
      </template>
      
      <el-row :gutter="20">
        <el-col v-for="(useCase, index) in useCaseDetails" :key="index" :xs="24" :sm="12" :lg="8">
          <div class="use-case-card">
            <div class="use-case-icon">
              <el-icon><component :is="useCase.icon" /></el-icon>
            </div>
            <div class="use-case-content">
              <h4 class="use-case-title">{{ useCase.title }}</h4>
              <p class="use-case-desc">{{ useCase.description }}</p>
              <div class="use-case-features">
                <span v-for="(feature, idx) in useCase.features" :key="idx">
                  {{ feature }}
                </span>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
    </el-card>
    
    <!-- 客户案例 -->
    <el-card class="customer-cases">
      <template #header>
        <span>客户案例</span>
      </template>
      
      <el-carousel :interval="5000" type="card" height="300px">
        <el-carousel-item v-for="(case_, index) in customerCases" :key="index">
          <div class="case-card">
            <div class="case-header">
              <img :src="case_.logo" :alt="case_.company" class="company-logo" />
              <div class="case-info">
                <h4>{{ case_.company }}</h4>
                <p>{{ case_.industry }}</p>
              </div>
            </div>
            <div class="case-content">
              <p class="case-challenge">{{ case_.challenge }}</p>
              <p class="case-solution">{{ case_.solution }}</p>
              <div class="case-results">
                <div v-for="(result, idx) in case_.results" :key="idx" class="result-item">
                  <span class="result-value">{{ result.value }}</span>
                  <span class="result-label">{{ result.label }}</span>
                </div>
              </div>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </el-card>
    
    <!-- 功能详情对话框 -->
    <el-dialog v-model="featureDialogVisible" :title="selectedFeature?.title" width="600px">
      <div v-if="selectedFeature" class="feature-dialog-content">
        <p class="dialog-desc">{{ selectedFeature.description }}</p>
        <h4>功能详情：</h4>
        <ul class="feature-list">
          <li v-for="(detail, idx) in selectedFeature.details" :key="idx">
            {{ detail }}
          </li>
        </ul>
      </div>
      <template #footer>
        <el-button @click="featureDialogVisible = false">关闭</el-button>
        <el-button type="primary" @click="requestDemo">申请演示</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProductStore } from '@/store/product'
import { ElMessage, ElMessageBox } from 'element-plus'

const productStore = useProductStore()
const product = computed(() => productStore.currentProduct)
const selectedCategory = ref('')
const showDetailedComparison = ref(false)
const featureDialogVisible = ref(false)
const selectedFeature = ref<any>(null)

const filteredFeatures = computed(() => {
  if (!selectedCategory.value) {
    return product.value.features
  }
  return product.value.features.filter(f => f.category === selectedCategory.value)
})

// 基础对比数据
const basicComparisonData = [
  { feature: 'AI智能推荐', salesnail: true, competitor1: true, competitor2: false, competitor3: false },
  { feature: '自动化工作流', salesnail: true, competitor1: true, competitor2: true, competitor3: false },
  { feature: '实时数据分析', salesnail: true, competitor1: true, competitor2: true, competitor3: true },
  { feature: '移动办公', salesnail: true, competitor1: true, competitor2: true, competitor3: true },
  { feature: '本地化支持', salesnail: true, competitor1: false, competitor2: false, competitor3: true },
  { feature: '性价比', salesnail: true, competitor1: false, competitor2: true, competitor3: true },
  { feature: '易用性', salesnail: true, competitor1: false, competitor2: true, competitor3: false },
  { feature: '定制化能力', salesnail: true, competitor1: true, competitor2: false, competitor3: false },
  { feature: '技术支持', salesnail: true, competitor1: true, competitor2: true, competitor3: false }
]

// 详细对比数据
const detailedComparisonData = [
  ...basicComparisonData,
  { feature: '价格（万/年）', salesnail: '10-50', competitor1: '100-500', competitor2: '30-150', competitor3: '20-80' },
  { feature: '实施周期', salesnail: '1-2周', competitor1: '3-6月', competitor2: '2-4周', competitor3: '2-3周' },
  { feature: '学习成本', salesnail: '低', competitor1: '高', competitor2: '中', competitor3: '中' },
  { feature: 'API开放度', salesnail: true, competitor1: true, competitor2: true, competitor3: false },
  { feature: '数据安全认证', salesnail: true, competitor1: true, competitor2: true, competitor3: true },
  { feature: '多语言支持', salesnail: true, competitor1: true, competitor2: true, competitor3: false }
]

const comparisonData = computed(() => 
  showDetailedComparison.value ? detailedComparisonData : basicComparisonData
)

// 使用场景详情
const useCaseDetails = ref([
  {
    title: 'B2B软件销售',
    icon: 'Monitor',
    description: '专为软件公司设计的销售管理方案',
    features: ['线索评分', '产品演示管理', 'POC跟踪']
  },
  {
    title: '企业服务销售',
    icon: 'Briefcase',
    description: '大客户销售全流程管理',
    features: ['客户画像', '多人决策跟踪', '续约管理']
  },
  {
    title: '金融产品销售',
    icon: 'Coin',
    description: '合规性与效率并重的销售方案',
    features: ['合规管理', '风险评估', '业绩核算']
  },
  {
    title: '教育培训销售',
    icon: 'Reading',
    description: '课程顾问的得力助手',
    features: ['试听管理', '课程推荐', '转化跟踪']
  },
  {
    title: '医疗器械销售',
    icon: 'FirstAidKit',
    description: '医疗行业专属销售解决方案',
    features: ['招投标管理', '资质管理', '售后服务']
  },
  {
    title: '工业品销售',
    icon: 'Box',
    description: '复杂销售流程的标准化管理',
    features: ['报价管理', '技术方案', '项目跟踪']
  }
])

// 客户案例
const customerCases = ref([
  {
    company: '某科技公司',
    industry: '软件行业',
    logo: 'https://via.placeholder.com/80x80',
    challenge: '销售团队效率低下，线索转化率仅15%',
    solution: '通过SalesNail实现销售流程标准化和自动化',
    results: [
      { value: '+50%', label: '销售效率' },
      { value: '+35%', label: '转化率' },
      { value: '-30%', label: '获客成本' }
    ]
  },
  {
    company: '某金融机构',
    industry: '金融服务',
    logo: 'https://via.placeholder.com/80x80',
    challenge: '客户信息分散，无法精准营销',
    solution: '利用SalesNail构建360°客户画像系统',
    results: [
      { value: '+40%', label: '客单价' },
      { value: '+60%', label: '复购率' },
      { value: '+25%', label: '客户满意度' }
    ]
  },
  {
    company: '某教育集团',
    industry: '教育培训',
    logo: 'https://via.placeholder.com/80x80',
    challenge: '多校区管理困难，数据无法实时同步',
    solution: 'SalesNail云端部署，实现数据实时共享',
    results: [
      { value: '+45%', label: '管理效率' },
      { value: '+30%', label: '招生转化' },
      { value: '-40%', label: '运营成本' }
    ]
  }
])

const getCategoryType = (category: string) => {
  const typeMap: Record<string, string> = {
    '线索管理': 'primary',
    '自动化': 'success',
    '数据分析': 'warning',
    '客户管理': 'info',
    'AI智能': 'danger',
    '移动办公': '',
    '团队协作': 'info',
    '系统集成': 'success'
  }
  return typeMap[category] || ''
}

const showFeatureDetail = (feature: any) => {
  selectedFeature.value = feature
  featureDialogVisible.value = true
}

const playVideo = () => {
  ElMessage.info('视频播放功能开发中...')
}

const downloadBrochure = () => {
  ElMessage.success('开始下载产品手册...')
}

const requestDemo = () => {
  ElMessageBox.prompt('请输入您的联系方式', '申请产品演示', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPattern: /^1[3-9]\d{9}$/,
    inputErrorMessage: '请输入正确的手机号'
  }).then(({ value }) => {
    ElMessage.success(`已收到您的演示申请，我们会尽快联系您：${value}`)
  }).catch(() => {
    ElMessage.info('已取消申请')
  })
}

const freeTrial = () => {
  ElMessage.info('免费试用功能即将开放...')
}
</script>

<style scoped lang="scss">
.product-show-container {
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
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    .header-actions {
      display: flex;
      gap: 10px;
    }
  }
  
  .product-overview {
    margin-bottom: 20px;
    
    .overview-content {
      .product-name {
        font-size: 32px;
        color: #303133;
        margin: 0 0 16px 0;
        font-weight: 600;
      }
      
      .product-desc {
        font-size: 18px;
        color: #606266;
        margin-bottom: 30px;
        line-height: 1.6;
      }
      
      .advantages-list {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 16px;
        margin-bottom: 30px;
        
        .advantage-item {
          display: flex;
          align-items: center;
          
          .check-icon {
            color: #52c41a;
            font-size: 20px;
            margin-right: 8px;
          }
        }
      }
      
      .action-buttons {
        display: flex;
        gap: 16px;
      }
      
      .product-image {
        img {
          width: 100%;
          border-radius: 8px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
      }
    }
  }
  
  .features-section {
    margin-bottom: 20px;
    
    .feature-card {
      padding: 24px;
      background: #fff;
      border: 1px solid #e4e7ed;
      border-radius: 12px;
      margin-bottom: 20px;
      transition: all 0.3s;
      cursor: pointer;
      height: 100%;
      
      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        border-color: var(--el-color-primary);
      }
      
      .feature-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
      }
      
      .feature-icon {
        width: 56px;
        height: 56px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-size: 28px;
      }
      
      .feature-title {
        font-size: 20px;
        font-weight: 500;
        color: #303133;
        margin: 0 0 12px 0;
      }
      
      .feature-desc {
        color: #606266;
        font-size: 14px;
        line-height: 1.6;
        margin-bottom: 16px;
      }
      
      .feature-details {
        .detail-item {
          display: flex;
          align-items: center;
          margin-bottom: 8px;
          font-size: 13px;
          color: #909399;
          
          .el-icon {
            color: #67c23a;
            margin-right: 6px;
          }
        }
      }
    }
  }
  
  .value-proposition {
    margin-bottom: 20px;
    
    :deep(.el-statistic) {
      text-align: center;
      
      .el-statistic__head {
        font-size: 14px;
        color: #909399;
        margin-bottom: 8px;
      }
      
      .el-statistic__content {
        font-size: 36px;
        color: var(--el-color-primary);
        font-weight: 600;
      }
    }
  }
  
  .comparison-section {
    margin-bottom: 20px;
    
    .column-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }
    
    .success-icon {
      color: #52c41a;
      font-size: 20px;
    }
    
    .error-icon {
      color: #f5222d;
      font-size: 20px;
    }
    
    .text-value {
      font-size: 13px;
      color: #606266;
    }
    
    .comparison-summary {
      margin-top: 20px;
    }
  }
  
  .use-cases-section {
    margin-bottom: 20px;
    
    .use-case-card {
      padding: 20px;
      background: linear-gradient(135deg, #f5f7fa 0%, #fff 100%);
      border: 1px solid #e4e7ed;
      border-radius: 12px;
      transition: all 0.3s;
      height: 100%;
      
      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
      }
      
      .use-case-icon {
        width: 48px;
        height: 48px;
        background: var(--el-color-primary-light-9);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--el-color-primary);
        font-size: 24px;
        margin-bottom: 16px;
      }
      
      .use-case-title {
        font-size: 18px;
        font-weight: 500;
        color: #303133;
        margin: 0 0 8px 0;
      }
      
      .use-case-desc {
        color: #606266;
        font-size: 14px;
        margin-bottom: 12px;
      }
      
      .use-case-features {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        
        span {
          padding: 2px 8px;
          background: var(--el-color-primary-light-9);
          color: var(--el-color-primary);
          border-radius: 4px;
          font-size: 12px;
        }
      }
    }
  }
  
  .customer-cases {
    .case-card {
      padding: 24px;
      height: 100%;
      background: #fff;
      
      .case-header {
        display: flex;
        align-items: center;
        margin-bottom: 20px;
        
        .company-logo {
          width: 60px;
          height: 60px;
          border-radius: 8px;
          margin-right: 16px;
        }
        
        .case-info {
          h4 {
            margin: 0 0 4px 0;
            font-size: 18px;
            color: #303133;
          }
          
          p {
            margin: 0;
            color: #909399;
            font-size: 14px;
          }
        }
      }
      
      .case-content {
        .case-challenge {
          color: #f56c6c;
          font-size: 14px;
          margin-bottom: 8px;
          
          &::before {
            content: '挑战：';
            font-weight: 500;
          }
        }
        
        .case-solution {
          color: #67c23a;
          font-size: 14px;
          margin-bottom: 16px;
          
          &::before {
            content: '方案：';
            font-weight: 500;
          }
        }
        
        .case-results {
          display: flex;
          justify-content: space-around;
          padding-top: 16px;
          border-top: 1px solid #e4e7ed;
          
          .result-item {
            text-align: center;
            
            .result-value {
              display: block;
              font-size: 24px;
              font-weight: 600;
              color: var(--el-color-primary);
              margin-bottom: 4px;
            }
            
            .result-label {
              font-size: 12px;
              color: #909399;
            }
          }
        }
      }
    }
  }
  
  .feature-dialog-content {
    .dialog-desc {
      color: #606266;
      margin-bottom: 20px;
      line-height: 1.6;
    }
    
    h4 {
      color: #303133;
      margin: 20px 0 12px 0;
    }
    
    .feature-list {
      list-style: none;
      padding: 0;
      
      li {
        padding: 8px 0;
        padding-left: 20px;
        position: relative;
        color: #606266;
        
        &::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #67c23a;
        }
      }
    }
  }
}
</style>