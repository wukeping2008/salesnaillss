<template>
  <div class="channels-container">
    <div class="page-header">
      <h1 class="page-title">渠道管理</h1>
      <p class="page-desc">管理销售渠道，跟踪渠道效果</p>
    </div>
    
    <!-- 渠道统计 -->
    <el-row :gutter="20" class="channel-stats">
      <el-col :xs="24" :sm="8">
        <el-statistic title="总渠道数" :value="channels.length" />
      </el-col>
      <el-col :xs="24" :sm="8">
        <el-statistic title="活跃渠道" :value="activeChannels" suffix="个" />
      </el-col>
      <el-col :xs="24" :sm="8">
        <el-statistic title="本月新增客户" :value="monthlyCustomers" />
      </el-col>
    </el-row>
    
    <!-- 渠道列表 -->
    <el-card>
      <template #header>
        <div class="card-header">
          <span>渠道列表</span>
          <el-button type="primary" size="small" @click="showAddDialog = true">
            <el-icon><Plus /></el-icon> 添加渠道
          </el-button>
        </div>
      </template>
      
      <el-table :data="channels" style="width: 100%">
        <el-table-column prop="name" label="渠道名称" />
        <el-table-column prop="type" label="渠道类型">
          <template #default="scope">
            <el-tag>{{ scope.row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'active' ? 'success' : 'info'">
              {{ scope.row.status === 'active' ? '活跃' : '暂停' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="customers" label="客户数" />
        <el-table-column prop="conversion" label="转化率">
          <template #default="scope">
            {{ scope.row.conversion }}%
          </template>
        </el-table-column>
        <el-table-column prop="revenue" label="本月收入">
          <template #default="scope">
            ￥{{ scope.row.revenue.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180">
          <template #default="scope">
            <el-button size="small" @click="viewDetails(scope.row)">详情</el-button>
            <el-button size="small" type="primary" @click="editChannel(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="deleteChannel(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <!-- 添加渠道对话框 -->
    <el-dialog v-model="showAddDialog" title="添加渠道" width="500px">
      <el-form :model="channelForm" label-width="100px">
        <el-form-item label="渠道名称">
          <el-input v-model="channelForm.name" placeholder="请输入渠道名称" />
        </el-form-item>
        <el-form-item label="渠道类型">
          <el-select v-model="channelForm.type" placeholder="请选择">
            <el-option label="官网" value="官网" />
            <el-option label="社交媒体" value="社交媒体" />
            <el-option label="广告投放" value="广告投放" />
            <el-option label="合作伙伴" value="合作伙伴" />
            <el-option label="线下活动" value="线下活动" />
          </el-select>
        </el-form-item>
        <el-form-item label="负责人">
          <el-input v-model="channelForm.manager" placeholder="请输入负责人" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="channelForm.description" type="textarea" :rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="addChannel">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const showAddDialog = ref(false)

const channelForm = ref({
  name: '',
  type: '',
  manager: '',
  description: ''
})

const channels = ref([
  {
    id: 1,
    name: '官方网站',
    type: '官网',
    status: 'active',
    customers: 234,
    conversion: 12.5,
    revenue: 580000
  },
  {
    id: 2,
    name: '百度推广',
    type: '广告投放',
    status: 'active',
    customers: 156,
    conversion: 8.3,
    revenue: 320000
  },
  {
    id: 3,
    name: '微信公众号',
    type: '社交媒体',
    status: 'active',
    customers: 89,
    conversion: 15.2,
    revenue: 210000
  },
  {
    id: 4,
    name: '合作伙伴推荐',
    type: '合作伙伴',
    status: 'active',
    customers: 67,
    conversion: 22.8,
    revenue: 450000
  },
  {
    id: 5,
    name: '线下展会',
    type: '线下活动',
    status: 'paused',
    customers: 45,
    conversion: 18.5,
    revenue: 150000
  }
])

const activeChannels = computed(() => channels.value.filter(c => c.status === 'active').length)
const monthlyCustomers = computed(() => channels.value.reduce((sum, c) => sum + c.customers, 0))

const viewDetails = (channel: any) => {
  ElMessage.info(`查看渠道：${channel.name}`)
}

const editChannel = (channel: any) => {
  ElMessage.info(`编辑渠道：${channel.name}`)
}

const deleteChannel = (channel: any) => {
  ElMessageBox.confirm(
    `确定要删除渠道"${channel.name}"吗？`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    const index = channels.value.findIndex(c => c.id === channel.id)
    if (index > -1) {
      channels.value.splice(index, 1)
      ElMessage.success('删除成功')
    }
  })
}

const addChannel = () => {
  if (!channelForm.value.name || !channelForm.value.type) {
    ElMessage.warning('请填写必要信息')
    return
  }
  
  channels.value.push({
    id: channels.value.length + 1,
    name: channelForm.value.name,
    type: channelForm.value.type,
    status: 'active',
    customers: 0,
    conversion: 0,
    revenue: 0
  })
  
  showAddDialog.value = false
  channelForm.value = { name: '', type: '', manager: '', description: '' }
  ElMessage.success('添加成功')
}
</script>

<style scoped lang="scss">
.channels-container {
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
  
  .channel-stats {
    margin-bottom: 20px;
    
    .el-statistic {
      text-align: center;
      padding: 20px;
      background: #fff;
      border-radius: 8px;
    }
  }
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>