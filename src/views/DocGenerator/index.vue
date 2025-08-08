<template>
  <div class="doc-generator-container">
    <div class="page-header">
      <h1 class="page-title">文档生成</h1>
      <p class="page-desc">为客户定制专属的 SalesNail 产品介绍文档</p>
    </div>
    
    <el-row :gutter="20">
      <!-- 左侧：配置区 -->
      <el-col :xs="24" :lg="10">
        <el-card class="config-card">
          <template #header>
            <span>文档配置</span>
          </template>
          
          <el-form :model="docForm" :rules="rules" ref="formRef" label-width="100px">
            <el-form-item label="客户名称" prop="customerName">
              <el-input v-model="docForm.customerName" placeholder="请输入客户公司名称" />
            </el-form-item>
            
            <el-form-item label="联系人" prop="contactPerson">
              <el-input v-model="docForm.contactPerson" placeholder="请输入联系人姓名" />
            </el-form-item>
            
            <el-form-item label="客户行业" prop="industry">
              <el-select v-model="docForm.industry" placeholder="请选择行业">
                <el-option label="软件科技" value="software" />
                <el-option label="金融服务" value="finance" />
                <el-option label="制造业" value="manufacturing" />
                <el-option label="教育培训" value="education" />
                <el-option label="医疗健康" value="healthcare" />
                <el-option label="零售电商" value="retail" />
                <el-option label="房地产" value="realestate" />
                <el-option label="能源化工" value="energy" />
                <el-option label="其他" value="other" />
              </el-select>
            </el-form-item>
            
            <el-form-item label="公司规模" prop="companySize">
              <el-select v-model="docForm.companySize" placeholder="请选择公司规模">
                <el-option label="1-50人" value="small" />
                <el-option label="51-200人" value="medium" />
                <el-option label="201-500人" value="large" />
                <el-option label="501-1000人" value="xlarge" />
                <el-option label="1000人以上" value="enterprise" />
              </el-select>
            </el-form-item>
            
            <el-form-item label="文档类型" prop="docType">
              <el-select v-model="docForm.docType" placeholder="请选择文档类型" @change="handleDocTypeChange">
                <el-option label="产品介绍" value="introduction" />
                <el-option label="解决方案" value="solution" />
                <el-option label="商业提案" value="proposal" />
                <el-option label="技术白皮书" value="whitepaper" />
                <el-option label="实施方案" value="implementation" />
                <el-option label="ROI分析" value="roi" />
              </el-select>
            </el-form-item>
            
            <el-form-item label="语言" prop="language">
              <el-radio-group v-model="docForm.language">
                <el-radio label="zh">中文</el-radio>
                <el-radio label="en">English</el-radio>
                <el-radio label="zh-en">中英双语</el-radio>
              </el-radio-group>
            </el-form-item>
            
            <el-form-item label="包含内容" prop="sections">
              <el-checkbox-group v-model="docForm.sections">
                <el-checkbox label="executive_summary">执行摘要</el-checkbox>
                <el-checkbox label="product_overview">产品概述</el-checkbox>
                <el-checkbox label="features">功能特性</el-checkbox>
                <el-checkbox label="benefits">客户收益</el-checkbox>
                <el-checkbox label="use_cases">应用场景</el-checkbox>
                <el-checkbox label="case_studies">成功案例</el-checkbox>
                <el-checkbox label="pricing">价格方案</el-checkbox>
                <el-checkbox label="comparison">竞品对比</el-checkbox>
                <el-checkbox label="implementation">实施计划</el-checkbox>
                <el-checkbox label="support">服务支持</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
            
            <el-form-item label="痛点问题" prop="painPoints">
              <el-input
                v-model="docForm.painPoints"
                type="textarea"
                :rows="3"
                placeholder="请描述客户当前面临的主要问题或挑战"
              />
            </el-form-item>
            
            <el-form-item label="特殊要求" prop="requirements">
              <el-input
                v-model="docForm.requirements"
                type="textarea"
                :rows="2"
                placeholder="其他特殊要求或备注"
              />
            </el-form-item>
            
            <el-form-item>
              <el-button type="primary" @click="generateDoc">生成文档</el-button>
              <el-button @click="resetForm">重置</el-button>
              <el-button @click="saveTemplate">保存模板</el-button>
            </el-form-item>
          </el-form>
        </el-card>
        
        <!-- 模板库 -->
        <el-card class="template-card">
          <template #header>
            <div class="card-header">
              <span>快速模板</span>
              <el-button text size="small" @click="showAllTemplates">
                查看全部
              </el-button>
            </div>
          </template>
          
          <div class="template-list">
            <div
              v-for="template in templates"
              :key="template.id"
              class="template-item"
              @click="useTemplate(template)"
            >
              <el-icon class="template-icon" :style="{ color: template.color }">
                <component :is="template.icon" />
              </el-icon>
              <div class="template-info">
                <div class="template-name">{{ template.name }}</div>
                <div class="template-desc">{{ template.description }}</div>
              </div>
              <el-tag size="small" :type="template.tagType">{{ template.type }}</el-tag>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <!-- 右侧：预览区 -->
      <el-col :xs="24" :lg="14">
        <el-card class="preview-card">
          <template #header>
            <div class="card-header">
              <span>文档预览</span>
              <div class="preview-actions">
                <el-button text @click="toggleEditMode">
                  <el-icon><Edit /></el-icon>
                  {{ editMode ? '预览模式' : '编辑模式' }}
                </el-button>
                <el-divider direction="vertical" />
                <el-button-group size="small">
                  <el-button @click="exportDoc('pdf')">
                    <el-icon><Download /></el-icon> PDF
                  </el-button>
                  <el-button @click="exportDoc('word')">
                    <el-icon><Document /></el-icon> Word
                  </el-button>
                  <el-button @click="exportDoc('ppt')">
                    <el-icon><VideoPlay /></el-icon> PPT
                  </el-button>
                </el-button-group>
                <el-button size="small" type="primary" @click="sendEmail">
                  <el-icon><Message /></el-icon> 发送
                </el-button>
              </div>
            </div>
          </template>
          
          <div v-if="!editMode" class="preview-content" v-html="previewContent"></div>
          <div v-else class="edit-content">
            <el-input
              v-model="editableContent"
              type="textarea"
              :rows="30"
              placeholder="在此编辑文档内容..."
            />
          </div>
        </el-card>
        
        <!-- 历史记录 -->
        <el-card class="history-card">
          <template #header>
            <div class="card-header">
              <span>生成历史</span>
              <el-button text size="small" @click="clearHistory">清空</el-button>
            </div>
          </template>
          
          <el-timeline>
            <el-timeline-item
              v-for="(history, index) in docHistory"
              :key="index"
              :timestamp="history.timestamp"
              :type="history.type"
            >
              <div class="history-item" @click="loadHistory(history)">
                <span class="history-customer">{{ history.customerName }}</span>
                <el-tag size="small">{{ history.docType }}</el-tag>
              </div>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { useProductStore } from '@/store/product'

const productStore = useProductStore()
const product = productStore.currentProduct

const formRef = ref<FormInstance>()
const editMode = ref(false)
const editableContent = ref('')

const docForm = reactive({
  customerName: '',
  contactPerson: '',
  industry: '',
  companySize: '',
  docType: 'introduction',
  language: 'zh',
  sections: ['product_overview', 'features', 'benefits', 'pricing'],
  painPoints: '',
  requirements: ''
})

const rules: FormRules = {
  customerName: [
    { required: true, message: '请输入客户名称', trigger: 'blur' }
  ],
  contactPerson: [
    { required: true, message: '请输入联系人', trigger: 'blur' }
  ],
  industry: [
    { required: true, message: '请选择行业', trigger: 'change' }
  ],
  companySize: [
    { required: true, message: '请选择公司规模', trigger: 'change' }
  ],
  docType: [
    { required: true, message: '请选择文档类型', trigger: 'change' }
  ]
}

const templates = ref([
  {
    id: 1,
    name: '标准产品介绍',
    description: '适用于初次接触的客户',
    type: '通用',
    tagType: '',
    icon: 'Document',
    color: '#409eff',
    config: {
      docType: 'introduction',
      sections: ['product_overview', 'features', 'benefits', 'pricing']
    }
  },
  {
    id: 2,
    name: '技术解决方案',
    description: '针对技术决策者',
    type: '技术',
    tagType: 'success',
    icon: 'Setting',
    color: '#67c23a',
    config: {
      docType: 'solution',
      sections: ['product_overview', 'features', 'implementation', 'support']
    }
  },
  {
    id: 3,
    name: '商业价值提案',
    description: '面向业务决策者',
    type: '商务',
    tagType: 'warning',
    icon: 'TrendCharts',
    color: '#e6a23c',
    config: {
      docType: 'proposal',
      sections: ['executive_summary', 'benefits', 'case_studies', 'pricing', 'roi']
    }
  },
  {
    id: 4,
    name: 'ROI分析报告',
    description: '投资回报分析',
    type: '财务',
    tagType: 'danger',
    icon: 'Coin',
    color: '#f56c6c',
    config: {
      docType: 'roi',
      sections: ['executive_summary', 'benefits', 'pricing', 'comparison']
    }
  }
])

const docHistory = ref([
  {
    timestamp: '2024-01-15 10:30',
    customerName: '某科技公司',
    docType: '产品介绍',
    type: 'success'
  },
  {
    timestamp: '2024-01-14 15:20',
    customerName: '某金融机构',
    docType: '解决方案',
    type: 'primary'
  },
  {
    timestamp: '2024-01-13 09:15',
    customerName: '某教育集团',
    docType: '商业提案',
    type: 'warning'
  }
])

const previewContent = ref(`
  <div class="doc-cover">
    <h1>SalesNail 产品介绍</h1>
    <p class="subtitle">智能销售加速平台</p>
    <p class="company">Long Arena</p>
  </div>
  
  <div class="doc-section">
    <h2>产品概述</h2>
    <p>SalesNail 是一款专为中国企业打造的智能销售加速平台，通过AI技术和自动化流程，帮助企业提升销售效率40%以上，缩短销售周期25%，提高成交率30%。</p>
  </div>
  
  <div class="doc-section">
    <h2>核心功能</h2>
    <ul>
      <li><strong>智能线索管理</strong>：AI驱动的线索评分和分配系统</li>
      <li><strong>销售自动化</strong>：自动化销售流程，减少重复性工作</li>
      <li><strong>实时数据分析</strong>：实时销售数据看板，洞察销售趋势</li>
      <li><strong>客户360°画像</strong>：全方位客户视图，深入了解客户需求</li>
    </ul>
  </div>
`)

const generateDoc = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return
  
  ElMessage.info('正在生成文档...')
  
  // 根据客户信息和选择的模块生成定制化文档
  const industryMap: Record<string, string> = {
    software: '软件科技',
    finance: '金融服务',
    manufacturing: '制造业',
    education: '教育培训',
    healthcare: '医疗健康',
    retail: '零售电商',
    realestate: '房地产',
    energy: '能源化工',
    other: '其他'
  }
  
  const sizeMap: Record<string, string> = {
    small: '小型企业',
    medium: '中型企业',
    large: '大型企业',
    xlarge: '超大型企业',
    enterprise: '集团企业'
  }
  
  let content = `
    <div class="doc-cover">
      <h1>${docForm.customerName} - SalesNail ${getDocTypeName(docForm.docType)}</h1>
      <p class="subtitle">为 ${docForm.customerName} 定制的销售管理解决方案</p>
      <p class="meta">行业：${industryMap[docForm.industry]} | 规模：${sizeMap[docForm.companySize]}</p>
      <p class="contact">联系人：${docForm.contactPerson}</p>
      <p class="date">生成日期：${new Date().toLocaleDateString()}</p>
    </div>
  `
  
  // 执行摘要
  if (docForm.sections.includes('executive_summary')) {
    content += `
      <div class="doc-section">
        <h2>执行摘要</h2>
        <p>尊敬的${docForm.contactPerson}：</p>
        <p>基于贵司在${industryMap[docForm.industry]}领域的业务特点和发展需求，我们为${docForm.customerName}量身定制了SalesNail智能销售管理解决方案。该方案将帮助贵司：</p>
        <ul>
          <li>提升销售团队效率40%以上</li>
          <li>缩短销售周期25%</li>
          <li>提高成交转化率30%</li>
          <li>降低获客成本35%</li>
        </ul>
        ${docForm.painPoints ? `<p><strong>针对贵司提出的问题：</strong>${docForm.painPoints}，我们的方案提供了完整的解决方案。</p>` : ''}
      </div>
    `
  }
  
  // 产品概述
  if (docForm.sections.includes('product_overview')) {
    content += `
      <div class="doc-section">
        <h2>产品概述</h2>
        <p>SalesNail 是专为${sizeMap[docForm.companySize]}打造的智能销售加速平台。通过先进的AI技术和自动化流程，助力${docForm.customerName}在竞争激烈的${industryMap[docForm.industry]}市场中脱颖而出。</p>
        <div class="highlight-box">
          <h3>为什么选择 SalesNail？</h3>
          <ul>
            <li><strong>行业专属</strong>：深度理解${industryMap[docForm.industry]}行业销售特点</li>
            <li><strong>快速部署</strong>：1-2周即可完成部署上线</li>
            <li><strong>本地化服务</strong>：7×24小时中文技术支持</li>
            <li><strong>高性价比</strong>：相比国外产品节省70%成本</li>
          </ul>
        </div>
      </div>
    `
  }
  
  // 功能特性
  if (docForm.sections.includes('features')) {
    content += `
      <div class="doc-section">
        <h2>核心功能</h2>
        ${product.features.slice(0, 6).map(feature => `
          <div class="feature-block">
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
            ${feature.details ? `
              <ul>
                ${feature.details.slice(0, 3).map(detail => `<li>${detail}</li>`).join('')}
              </ul>
            ` : ''}
          </div>
        `).join('')}
      </div>
    `
  }
  
  // 客户收益
  if (docForm.sections.includes('benefits')) {
    content += `
      <div class="doc-section">
        <h2>客户收益</h2>
        <div class="benefits-grid">
          <div class="benefit-item">
            <h3>🚀 销售效率提升</h3>
            <p>自动化流程释放销售团队80%重复性工作，让销售专注于客户沟通</p>
          </div>
          <div class="benefit-item">
            <h3>📈 业绩增长</h3>
            <p>AI智能推荐和精准营销，成交率提升30%以上</p>
          </div>
          <div class="benefit-item">
            <h3>💰 成本降低</h3>
            <p>获客成本降低35%，人均产能提升40%</p>
          </div>
          <div class="benefit-item">
            <h3>📊 决策支持</h3>
            <p>实时数据分析，为管理层提供准确的决策依据</p>
          </div>
        </div>
      </div>
    `
  }
  
  // 应用场景
  if (docForm.sections.includes('use_cases')) {
    const industryUseCases: Record<string, Array<{title: string, desc: string}>> = {
      software: [
        { title: 'SaaS产品销售', desc: '管理试用、续费、升级全流程' },
        { title: '解决方案销售', desc: 'POC管理、多人决策跟踪' },
        { title: '技术支持销售', desc: '服务合同管理、工单跟踪' }
      ],
      finance: [
        { title: '理财产品销售', desc: '合规管理、风险评估' },
        { title: '贷款业务', desc: '审批流程、额度管理' },
        { title: '保险销售', desc: '保单管理、续保提醒' }
      ],
      education: [
        { title: '课程销售', desc: '试听管理、转化跟踪' },
        { title: '招生管理', desc: '多校区协同、数据汇总' },
        { title: '企业培训', desc: '大客户管理、定制课程' }
      ]
    }
    
    const useCases = industryUseCases[docForm.industry] || [
      { title: '线索管理', desc: '多渠道线索统一管理' },
      { title: '客户跟进', desc: '自动化跟进流程' },
      { title: '业绩管理', desc: '实时业绩追踪' }
    ]
    
    content += `
      <div class="doc-section">
        <h2>应用场景</h2>
        <p>SalesNail 在${industryMap[docForm.industry]}行业的典型应用场景：</p>
        ${useCases.map(useCase => `
          <div class="use-case">
            <h3>${useCase.title}</h3>
            <p>${useCase.desc}</p>
          </div>
        `).join('')}
      </div>
    `
  }
  
  // 成功案例
  if (docForm.sections.includes('case_studies')) {
    content += `
      <div class="doc-section">
        <h2>成功案例</h2>
        <div class="case-study">
          <h3>某${industryMap[docForm.industry]}领先企业</h3>
          <p><strong>挑战：</strong>销售团队效率低下，线索转化率仅15%，客户流失严重</p>
          <p><strong>解决方案：</strong>部署SalesNail系统，实现销售流程标准化和自动化</p>
          <p><strong>成果：</strong></p>
          <ul>
            <li>销售效率提升50%</li>
            <li>线索转化率提升至35%</li>
            <li>客户流失率降低40%</li>
            <li>月度业绩增长45%</li>
          </ul>
        </div>
      </div>
    `
  }
  
  // 价格方案
  if (docForm.sections.includes('pricing')) {
    const pricingMap: Record<string, {basic: string, pro: string, enterprise: string}> = {
      small: { basic: '1万', pro: '3万', enterprise: '定制' },
      medium: { basic: '3万', pro: '8万', enterprise: '15万' },
      large: { basic: '8万', pro: '15万', enterprise: '30万' },
      xlarge: { basic: '15万', pro: '30万', enterprise: '50万' },
      enterprise: { basic: '30万', pro: '50万', enterprise: '定制' }
    }
    
    const pricing = pricingMap[docForm.companySize]
    
    content += `
      <div class="doc-section">
        <h2>价格方案</h2>
        <p>根据${docForm.customerName}的规模，我们推荐以下方案：</p>
        <table class="pricing-table">
          <thead>
            <tr>
              <th>方案</th>
              <th>基础版</th>
              <th>专业版</th>
              <th>企业版</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>用户数</td>
              <td>最多20人</td>
              <td>最多100人</td>
              <td>无限制</td>
            </tr>
            <tr>
              <td>功能</td>
              <td>核心功能</td>
              <td>全部功能</td>
              <td>全部功能+定制</td>
            </tr>
            <tr>
              <td>支持</td>
              <td>工作时间</td>
              <td>7×24小时</td>
              <td>专属客户成功经理</td>
            </tr>
            <tr>
              <td>价格（年）</td>
              <td>${pricing.basic}</td>
              <td>${pricing.pro}</td>
              <td>${pricing.enterprise}</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  }
  
  // 竞品对比
  if (docForm.sections.includes('comparison')) {
    content += `
      <div class="doc-section">
        <h2>竞品对比</h2>
        <table class="comparison-table">
          <thead>
            <tr>
              <th>对比项</th>
              <th>SalesNail</th>
              <th>Salesforce</th>
              <th>HubSpot</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>价格</td>
              <td>💚 高性价比</td>
              <td>💔 昂贵</td>
              <td>💛 中等</td>
            </tr>
            <tr>
              <td>本地化</td>
              <td>💚 完美支持</td>
              <td>💔 较差</td>
              <td>💔 较差</td>
            </tr>
            <tr>
              <td>易用性</td>
              <td>💚 简单易用</td>
              <td>💔 复杂</td>
              <td>💛 中等</td>
            </tr>
            <tr>
              <td>实施周期</td>
              <td>💚 1-2周</td>
              <td>💔 3-6月</td>
              <td>💛 2-4周</td>
            </tr>
            <tr>
              <td>技术支持</td>
              <td>💚 7×24中文</td>
              <td>💛 英文为主</td>
              <td>💛 英文为主</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  }
  
  // 实施计划
  if (docForm.sections.includes('implementation')) {
    content += `
      <div class="doc-section">
        <h2>实施计划</h2>
        <div class="timeline">
          <div class="timeline-item">
            <h3>第1周：需求调研与方案设计</h3>
            <ul>
              <li>深入了解${docForm.customerName}的业务流程</li>
              <li>制定定制化实施方案</li>
              <li>确定项目里程碑</li>
            </ul>
          </div>
          <div class="timeline-item">
            <h3>第2周：系统部署与配置</h3>
            <ul>
              <li>系统环境搭建</li>
              <li>基础配置和定制开发</li>
              <li>数据迁移和导入</li>
            </ul>
          </div>
          <div class="timeline-item">
            <h3>第3周：培训与试运行</h3>
            <ul>
              <li>管理员培训</li>
              <li>用户培训</li>
              <li>试运行和问题修复</li>
            </ul>
          </div>
          <div class="timeline-item">
            <h3>第4周：正式上线</h3>
            <ul>
              <li>系统正式切换</li>
              <li>运营支持</li>
              <li>持续优化</li>
            </ul>
          </div>
        </div>
      </div>
    `
  }
  
  // 服务支持
  if (docForm.sections.includes('support')) {
    content += `
      <div class="doc-section">
        <h2>服务支持</h2>
        <div class="support-items">
          <div class="support-item">
            <h3>🎯 专属客户成功经理</h3>
            <p>1对1服务，确保系统顺利运行</p>
          </div>
          <div class="support-item">
            <h3>📞 7×24小时技术支持</h3>
            <p>电话、邮件、远程多渠道支持</p>
          </div>
          <div class="support-item">
            <h3>📚 完善的培训体系</h3>
            <p>线上线下结合，持续赋能团队</p>
          </div>
          <div class="support-item">
            <h3>🔄 免费版本升级</h3>
            <p>持续更新，享受最新功能</p>
          </div>
        </div>
      </div>
    `
  }
  
  // 添加结尾
  content += `
    <div class="doc-footer">
      <h2>下一步行动</h2>
      <p>感谢您对SalesNail的关注！我们期待与${docForm.customerName}合作，共同提升销售业绩。</p>
      <div class="contact-info">
        <p><strong>联系我们：</strong></p>
        <p>📧 邮箱：sales@salesnail.com</p>
        <p>📞 电话：400-888-9999</p>
        <p>🌐 网站：www.long-arena.com</p>
      </div>
    </div>
  `
  
  previewContent.value = content
  editableContent.value = content.replace(/<[^>]*>/g, '') // 简单的HTML标签移除
  
  // 添加到历史记录
  docHistory.value.unshift({
    timestamp: new Date().toLocaleString(),
    customerName: docForm.customerName,
    docType: getDocTypeName(docForm.docType),
    type: 'success'
  })
  
  ElMessage.success('文档生成成功！')
}

const getDocTypeName = (type: string) => {
  const typeMap: Record<string, string> = {
    introduction: '产品介绍',
    solution: '解决方案',
    proposal: '商业提案',
    whitepaper: '技术白皮书',
    implementation: '实施方案',
    roi: 'ROI分析'
  }
  return typeMap[type] || '产品介绍'
}

const resetForm = () => {
  formRef.value?.resetFields()
  docForm.sections = ['product_overview', 'features', 'benefits', 'pricing']
}

const saveTemplate = () => {
  ElMessageBox.prompt('请输入模板名称', '保存模板', {
    confirmButtonText: '保存',
    cancelButtonText: '取消'
  }).then(({ value }) => {
    templates.value.push({
      id: templates.value.length + 1,
      name: value,
      description: `${docForm.customerName} - ${getDocTypeName(docForm.docType)}`,
      type: '自定义',
      tagType: 'info',
      icon: 'Star',
      color: '#909399',
      config: { ...docForm }
    })
    ElMessage.success('模板保存成功！')
  }).catch(() => {
    ElMessage.info('已取消保存')
  })
}

const useTemplate = (template: any) => {
  if (template.config) {
    Object.assign(docForm, template.config)
  }
  ElMessage.success(`已应用模板：${template.name}`)
}

const showAllTemplates = () => {
  ElMessage.info('更多模板功能开发中...')
}

const handleDocTypeChange = (value: string) => {
  // 根据文档类型自动选择推荐的内容模块
  const recommendedSections: Record<string, string[]> = {
    introduction: ['product_overview', 'features', 'benefits', 'pricing'],
    solution: ['executive_summary', 'product_overview', 'features', 'implementation', 'support'],
    proposal: ['executive_summary', 'benefits', 'case_studies', 'pricing', 'comparison'],
    whitepaper: ['product_overview', 'features', 'implementation', 'support'],
    implementation: ['executive_summary', 'implementation', 'support'],
    roi: ['executive_summary', 'benefits', 'pricing', 'comparison']
  }
  
  docForm.sections = recommendedSections[value] || ['product_overview', 'features']
}

const toggleEditMode = () => {
  editMode.value = !editMode.value
  if (!editMode.value && editableContent.value) {
    // 将编辑的内容转回HTML（这里简化处理）
    previewContent.value = `<div class="edited-content">${editableContent.value.replace(/\n/g, '<br>')}</div>`
  }
}

const exportDoc = (format: string) => {
  ElMessage.success(`正在导出${format.toUpperCase()}格式文档...`)
  // 这里实现实际的导出逻辑
  // 可以使用 jsPDF, docx 等库来实现
}

const sendEmail = () => {
  ElMessageBox.prompt('请输入收件人邮箱', '发送文档', {
    confirmButtonText: '发送',
    cancelButtonText: '取消',
    inputPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    inputErrorMessage: '请输入正确的邮箱地址'
  }).then(({ value }) => {
    ElMessage.success(`文档已发送至：${value}`)
  }).catch(() => {
    ElMessage.info('已取消发送')
  })
}

const loadHistory = (history: any) => {
  ElMessage.success(`已加载历史文档：${history.customerName}`)
  // 这里应该从存储中加载历史文档数据
}

const clearHistory = () => {
  ElMessageBox.confirm('确定要清空所有历史记录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    docHistory.value = []
    ElMessage.success('历史记录已清空')
  }).catch(() => {
    ElMessage.info('已取消操作')
  })
}

onMounted(() => {
  // 可以在这里加载保存的模板和历史记录
})
</script>

<style scoped lang="scss">
.doc-generator-container {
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
    
    .preview-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  }
  
  .config-card {
    margin-bottom: 20px;
    
    :deep(.el-form-item__label) {
      font-weight: 500;
    }
    
    :deep(.el-checkbox-group) {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
  }
  
  .template-card {
    .template-list {
      .template-item {
        display: flex;
        align-items: center;
        padding: 12px;
        margin-bottom: 12px;
        background: #f5f7fa;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s;
        
        &:hover {
          background: #e6f7ff;
          transform: translateX(4px);
        }
        
        .template-icon {
          font-size: 24px;
          margin-right: 12px;
        }
        
        .template-info {
          flex: 1;
          
          .template-name {
            font-weight: 500;
            color: #303133;
            margin-bottom: 4px;
          }
          
          .template-desc {
            font-size: 12px;
            color: #909399;
          }
        }
      }
    }
  }
  
  .preview-card {
    margin-bottom: 20px;
    height: calc(100vh - 200px);
    
    :deep(.el-card__body) {
      height: calc(100% - 60px);
      overflow: auto;
    }
    
    .preview-content {
      padding: 20px;
      background: #fff;
      min-height: 500px;
      
      :deep(.doc-cover) {
        text-align: center;
        padding: 60px 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: #fff;
        margin: -20px -20px 40px;
        
        h1 {
          font-size: 32px;
          margin: 0 0 16px 0;
        }
        
        .subtitle {
          font-size: 18px;
          opacity: 0.9;
          margin-bottom: 8px;
        }
        
        .meta, .contact, .date {
          font-size: 14px;
          opacity: 0.8;
          margin: 4px 0;
        }
      }
      
      :deep(.doc-section) {
        margin-bottom: 40px;
        
        h2 {
          font-size: 24px;
          color: #303133;
          margin: 0 0 20px 0;
          padding-bottom: 8px;
          border-bottom: 2px solid #e4e7ed;
        }
        
        h3 {
          font-size: 18px;
          color: #606266;
          margin: 16px 0 12px 0;
        }
        
        p {
          line-height: 1.8;
          color: #606266;
          margin-bottom: 12px;
        }
        
        ul {
          padding-left: 20px;
          
          li {
            line-height: 1.8;
            margin-bottom: 8px;
          }
        }
      }
      
      :deep(.highlight-box) {
        background: #f0f9ff;
        border-left: 4px solid #409eff;
        padding: 20px;
        margin: 20px 0;
      }
      
      :deep(.feature-block) {
        background: #f5f7fa;
        padding: 16px;
        border-radius: 8px;
        margin-bottom: 16px;
      }
      
      :deep(.benefits-grid) {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        
        .benefit-item {
          padding: 20px;
          background: linear-gradient(135deg, #f5f7fa 0%, #fff 100%);
          border-radius: 8px;
          
          h3 {
            margin-top: 0;
          }
        }
      }
      
      :deep(table) {
        width: 100%;
        border-collapse: collapse;
        margin: 20px 0;
        
        th, td {
          padding: 12px;
          text-align: left;
          border: 1px solid #e4e7ed;
        }
        
        th {
          background: #f5f7fa;
          font-weight: 600;
        }
        
        tr:hover {
          background: #f5f7fa;
        }
      }
      
      :deep(.timeline) {
        .timeline-item {
          padding: 20px;
          border-left: 3px solid #409eff;
          margin-left: 10px;
          margin-bottom: 20px;
          position: relative;
          
          &::before {
            content: '';
            position: absolute;
            left: -8px;
            top: 24px;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: #409eff;
          }
        }
      }
      
      :deep(.support-items) {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        
        .support-item {
          text-align: center;
          padding: 20px;
          background: #f5f7fa;
          border-radius: 8px;
        }
      }
      
      :deep(.doc-footer) {
        margin-top: 60px;
        padding: 40px;
        background: #f5f7fa;
        border-radius: 8px;
        text-align: center;
        
        .contact-info {
          margin-top: 20px;
          
          p {
            margin: 8px 0;
          }
        }
      }
    }
    
    .edit-content {
      :deep(.el-textarea__inner) {
        font-family: 'Courier New', monospace;
        line-height: 1.6;
      }
    }
  }
  
  .history-card {
    .history-item {
      cursor: pointer;
      
      &:hover {
        color: var(--el-color-primary);
      }
      
      .history-customer {
        font-weight: 500;
        margin-right: 8px;
      }
    }
  }
}
</style>