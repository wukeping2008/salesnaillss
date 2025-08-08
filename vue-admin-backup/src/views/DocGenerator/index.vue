<template>
  <div class="doc-generator">
    <el-row :gutter="20">
      <!-- Template Selection -->
      <el-col :xs="24" :lg="8">
        <el-card class="template-panel">
          <template #header>
            <div class="card-header">
              <span>选择模板</span>
              <el-button type="primary" size="small" @click="createCustomTemplate">
                自定义
              </el-button>
            </div>
          </template>
          
          <el-input
            v-model="searchTemplate"
            placeholder="搜索模板..."
            :prefix-icon="Search"
            class="mb-4"
          />
          
          <div class="template-list">
            <div
              v-for="template in filteredTemplates"
              :key="template.id"
              class="template-item"
              :class="{ active: selectedTemplate?.id === template.id }"
              @click="selectTemplate(template)"
            >
              <el-icon :size="24">
                <component :is="template.icon" />
              </el-icon>
              <div class="template-info">
                <h4>{{ template.name }}</h4>
                <p>{{ template.description }}</p>
                <el-tag size="small" :type="template.tagType">
                  {{ template.category }}
                </el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <!-- Document Editor -->
      <el-col :xs="24" :lg="16">
        <el-card class="editor-panel">
          <template #header>
            <div class="card-header">
              <span>文档编辑器</span>
              <div class="editor-actions">
                <el-button-group>
                  <el-button size="small" @click="previewDocument">
                    <el-icon><View /></el-icon>
                    预览
                  </el-button>
                  <el-button size="small" @click="saveDocument">
                    <el-icon><DocumentCopy /></el-icon>
                    保存
                  </el-button>
                  <el-dropdown>
                    <el-button size="small" type="primary">
                      <el-icon><Download /></el-icon>
                      导出
                    </el-button>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <el-dropdown-item @click="exportAs('pdf')">
                          导出为 PDF
                        </el-dropdown-item>
                        <el-dropdown-item @click="exportAs('word')">
                          导出为 Word
                        </el-dropdown-item>
                        <el-dropdown-item @click="exportAs('ppt')">
                          导出为 PPT
                        </el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </el-button-group>
              </div>
            </div>
          </template>
          
          <div v-if="selectedTemplate" class="editor-content">
            <!-- Document Title -->
            <el-form :model="documentData" label-position="top">
              <el-form-item label="文档标题">
                <el-input
                  v-model="documentData.title"
                  placeholder="输入文档标题..."
                  size="large"
                />
              </el-form-item>
              
              <!-- Customer Info -->
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="客户名称">
                    <el-input
                      v-model="documentData.customerName"
                      placeholder="输入客户名称..."
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="客户行业">
                    <el-select
                      v-model="documentData.industry"
                      placeholder="选择行业"
                      style="width: 100%"
                    >
                      <el-option label="科技" value="tech" />
                      <el-option label="金融" value="finance" />
                      <el-option label="制造" value="manufacturing" />
                      <el-option label="零售" value="retail" />
                      <el-option label="医疗" value="healthcare" />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              
              <!-- Content Sections -->
              <el-form-item label="文档内容">
                <el-tabs v-model="activeSection" type="card">
                  <el-tab-pane
                    v-for="section in documentData.sections"
                    :key="section.id"
                    :label="section.title"
                    :name="section.id"
                  >
                    <div class="section-editor">
                      <el-input
                        v-model="section.content"
                        type="textarea"
                        :rows="12"
                        placeholder="在此输入内容..."
                      />
                      <div class="section-tools">
                        <el-button size="small" @click="insertVariable(section)">
                          插入变量
                        </el-button>
                        <el-button size="small" @click="insertImage(section)">
                          插入图片
                        </el-button>
                        <el-button size="small" @click="insertTable(section)">
                          插入表格
                        </el-button>
                      </div>
                    </div>
                  </el-tab-pane>
                </el-tabs>
              </el-form-item>
              
              <!-- Additional Options -->
              <el-form-item label="附加选项">
                <el-checkbox v-model="documentData.includeCompanyInfo">
                  包含公司信息
                </el-checkbox>
                <el-checkbox v-model="documentData.includeProductComparison">
                  包含产品对比
                </el-checkbox>
                <el-checkbox v-model="documentData.includePricing">
                  包含价格信息
                </el-checkbox>
                <el-checkbox v-model="documentData.includeTestimonials">
                  包含客户评价
                </el-checkbox>
              </el-form-item>
            </el-form>
          </div>
          
          <el-empty v-else description="请选择一个模板开始编辑" />
        </el-card>
      </el-col>
    </el-row>
    
    <!-- Recent Documents -->
    <el-card class="recent-docs mt-6">
      <template #header>
        <span>最近文档</span>
      </template>
      <el-table :data="recentDocuments" style="width: 100%">
        <el-table-column prop="title" label="文档标题" />
        <el-table-column prop="template" label="模板类型" width="150" />
        <el-table-column prop="customer" label="客户" width="150" />
        <el-table-column prop="createdAt" label="创建时间" width="180" />
        <el-table-column label="操作" width="200" align="center">
          <template #default="scope">
            <el-button size="small" @click="editDocument(scope.row)">
              编辑
            </el-button>
            <el-button size="small" type="primary" @click="downloadDocument(scope.row)">
              下载
            </el-button>
            <el-button size="small" type="danger" @click="deleteDocument(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Search,
  View,
  DocumentCopy,
  Download,
  Document,
  Promotion,
  Notebook,
  Files,
  PriceTag
} from '@element-plus/icons-vue'

interface Template {
  id: string
  name: string
  description: string
  category: string
  tagType: string
  icon: string
  sections: Array<{
    id: string
    title: string
    content: string
  }>
}

const searchTemplate = ref('')
const selectedTemplate = ref<Template | null>(null)
const activeSection = ref('')

const templates = ref<Template[]>([
  {
    id: '1',
    name: '产品介绍',
    description: '标准产品介绍文档',
    category: '销售',
    tagType: 'success',
    icon: 'Document',
    sections: [
      { id: 's1', title: '产品概述', content: '' },
      { id: 's2', title: '核心功能', content: '' },
      { id: 's3', title: '产品优势', content: '' },
      { id: 's4', title: '成功案例', content: '' }
    ]
  },
  {
    id: '2',
    name: '商业提案',
    description: '定制化商业解决方案',
    category: '提案',
    tagType: 'primary',
    icon: 'Promotion',
    sections: [
      { id: 's1', title: '执行摘要', content: '' },
      { id: 's2', title: '解决方案', content: '' },
      { id: 's3', title: '实施计划', content: '' },
      { id: 's4', title: '投资回报', content: '' }
    ]
  },
  {
    id: '3',
    name: '合同模板',
    description: '标准销售合同',
    category: '合同',
    tagType: 'warning',
    icon: 'Notebook',
    sections: [
      { id: 's1', title: '服务条款', content: '' },
      { id: 's2', title: '价格条款', content: '' },
      { id: 's3', title: '付款方式', content: '' },
      { id: 's4', title: '售后服务', content: '' }
    ]
  },
  {
    id: '4',
    name: '案例研究',
    description: '客户成功故事',
    category: '案例',
    tagType: 'info',
    icon: 'Files',
    sections: [
      { id: 's1', title: '客户背景', content: '' },
      { id: 's2', title: '面临挑战', content: '' },
      { id: 's3', title: '解决方案', content: '' },
      { id: 's4', title: '实施成果', content: '' }
    ]
  },
  {
    id: '5',
    name: '报价单',
    description: '产品报价明细',
    category: '报价',
    tagType: 'danger',
    icon: 'PriceTag',
    sections: [
      { id: 's1', title: '产品清单', content: '' },
      { id: 's2', title: '价格明细', content: '' },
      { id: 's3', title: '付款条款', content: '' },
      { id: 's4', title: '有效期限', content: '' }
    ]
  }
])

const documentData = ref({
  title: '',
  customerName: '',
  industry: '',
  sections: [] as Array<{ id: string; title: string; content: string }>,
  includeCompanyInfo: true,
  includeProductComparison: false,
  includePricing: false,
  includeTestimonials: false
})

const recentDocuments = ref([
  {
    id: 1,
    title: 'SalesNail产品介绍 - 创新科技',
    template: '产品介绍',
    customer: '创新科技有限公司',
    createdAt: '2024-01-07 14:30'
  },
  {
    id: 2,
    title: '2024年度合作提案',
    template: '商业提案',
    customer: '全球贸易集团',
    createdAt: '2024-01-06 10:15'
  },
  {
    id: 3,
    title: '金融行业解决方案',
    template: '案例研究',
    customer: '金融服务公司',
    createdAt: '2024-01-05 16:00'
  }
])

const filteredTemplates = computed(() => {
  if (!searchTemplate.value) return templates.value
  return templates.value.filter(t =>
    t.name.toLowerCase().includes(searchTemplate.value.toLowerCase()) ||
    t.description.toLowerCase().includes(searchTemplate.value.toLowerCase())
  )
})

const selectTemplate = (template: Template) => {
  selectedTemplate.value = template
  documentData.value.sections = JSON.parse(JSON.stringify(template.sections))
  if (template.sections.length > 0) {
    activeSection.value = template.sections[0].id
  }
  ElMessage.success(`已选择模板: ${template.name}`)
}

const createCustomTemplate = () => {
  ElMessage.info('自定义模板功能开发中...')
}

const previewDocument = () => {
  if (!selectedTemplate.value) {
    ElMessage.warning('请先选择一个模板')
    return
  }
  ElMessage.info('正在生成预览...')
}

const saveDocument = () => {
  if (!documentData.value.title) {
    ElMessage.warning('请输入文档标题')
    return
  }
  ElMessage.success('文档已保存')
}

const exportAs = (format: string) => {
  if (!selectedTemplate.value) {
    ElMessage.warning('请先选择一个模板并编辑内容')
    return
  }
  ElMessage.success(`正在导出为 ${format.toUpperCase()} 格式...`)
}

const insertVariable = (section: any) => {
  ElMessage.info('插入变量功能开发中...')
}

const insertImage = (section: any) => {
  ElMessage.info('插入图片功能开发中...')
}

const insertTable = (section: any) => {
  ElMessage.info('插入表格功能开发中...')
}

const editDocument = (doc: any) => {
  ElMessage.info(`编辑文档: ${doc.title}`)
}

const downloadDocument = (doc: any) => {
  ElMessage.success(`正在下载: ${doc.title}`)
}

const deleteDocument = (doc: any) => {
  ElMessageBox.confirm(
    `确定要删除文档 "${doc.title}" 吗？`,
    '确认删除',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    ElMessage.success('文档已删除')
  })
}
</script>

<style lang="scss" scoped>
.doc-generator {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .template-panel {
    height: calc(100vh - 200px);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    
    :deep(.el-card__body) {
      flex: 1;
      overflow-y: auto;
    }
    
    .template-list {
      .template-item {
        padding: 16px;
        border: 1px solid var(--border-color);
        border-radius: 8px;
        margin-bottom: 12px;
        cursor: pointer;
        transition: all 0.3s;
        display: flex;
        gap: 12px;
        
        &:hover {
          border-color: var(--primary-color);
          background: rgba(37, 99, 235, 0.05);
        }
        
        &.active {
          border-color: var(--primary-color);
          background: rgba(37, 99, 235, 0.1);
        }
        
        .template-info {
          flex: 1;
          
          h4 {
            margin: 0 0 4px 0;
            font-size: 16px;
          }
          
          p {
            margin: 0 0 8px 0;
            color: var(--text-secondary);
            font-size: 13px;
          }
        }
      }
    }
  }
  
  .editor-panel {
    height: calc(100vh - 200px);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    
    :deep(.el-card__body) {
      flex: 1;
      overflow-y: auto;
    }
    
    .editor-actions {
      display: flex;
      gap: 8px;
    }
    
    .editor-content {
      .section-editor {
        .section-tools {
          margin-top: 12px;
          display: flex;
          gap: 8px;
        }
      }
    }
  }
  
  .recent-docs {
    margin-top: 24px;
  }
}

.mb-4 {
  margin-bottom: 16px;
}

.mt-6 {
  margin-top: 24px;
}
</style>