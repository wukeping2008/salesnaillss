# SiliconSpine - SalesNail 产品演示平台

## 项目说明

**SiliconSpine** 是一个专业的产品演示平台，专门设计用于展示和介绍 **SalesNail** 产品。

### 系统架构

- **SiliconSpine（硅脊）**：演示展示系统
  - 提供交互式产品演示
  - 生成个性化销售文档
  - 管理产品展示内容
  - 支持多场景演示

- **SalesNail**：被展示的核心产品
  - 智能销售加速平台
  - AI驱动的线索管理
  - 销售流程自动化
  - 实时数据分析

## 技术栈

- **前端框架**: Vue 3 + TypeScript
- **构建工具**: Vite
- **UI组件库**: Element Plus
- **状态管理**: Pinia
- **样式**: Tailwind CSS + Sass
- **图表**: ECharts
- **文档导出**: jsPDF, html2canvas, xlsx

## 功能模块

### 1. 工作台 (Dashboard)
- 销售数据概览
- 关键指标展示
- 快速操作入口

### 2. 产品展示 (Product Show)
- SalesNail 核心功能介绍
- 产品优势展示
- 竞品对比分析
- 价值主张说明

### 3. 文档生成 (Doc Generator)
- 自定义客户信息
- 选择文档类型
- 多语言支持
- 一键导出 PDF/Word/PPT

### 4. 产品演示 (Demo)
- 交互式演示
- 场景化展示
- 步骤引导
- 录制功能

### 5. 渠道管理 (Channels)
- 展示渠道信息
- 合作伙伴管理

## 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

### 类型检查
```bash
npm run type-check
```

## 项目结构

```
SiliconSpine/
├── src/
│   ├── components/     # 公共组件
│   ├── config/         # 配置文件
│   ├── router/         # 路由配置
│   ├── store/          # 状态管理
│   ├── views/          # 页面视图
│   │   ├── Dashboard/  # 工作台
│   │   ├── ProductShow/# 产品展示
│   │   ├── DocGenerator/# 文档生成
│   │   ├── Demo/       # 产品演示
│   │   └── Channels/   # 渠道管理
│   ├── assets/         # 静态资源
│   └── main.ts         # 应用入口
├── public/             # 公共资源
└── package.json        # 项目配置
```

## 配置说明

系统配置位于 `src/config/app.ts`，可以修改：
- 系统名称和描述
- 产品信息
- 功能开关
- 展示选项

## 关于

- **系统**: SiliconSpine Presentation System
- **产品**: SalesNail by Long Arena
- **网站**: www.long-arena.com
- **版本**: 1.0.0

## License

© 2024 SiliconSpine - All Rights Reserved