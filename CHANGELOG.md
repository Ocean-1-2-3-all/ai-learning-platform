# AI 学习平台 - 更新说明

## 主要更新（2026-06-28）

### 1. 课程学习改为独立全屏页面
- 创建了 `course.html` —— 独立的全屏课程学习页面
- 创建了 `course.css` —— 课程页面专用样式
- 创建了 `course.js` —— 课程页面逻辑
- 点击"开始学习"按钮 now 在新标签页打开 `course.html?id=X`
- 支持键盘快捷键：左右箭头翻页，Esc 退出

### 2. 丰富的故事线内容
- 课程章节中增加了历史图片占位符（可自动加载真实图片）
- 图片来自 Wikimedia Commons 开放资源
- 在 `course.js` 的 `imageMap` 中配置真实图片 URL
- 已配置的历史人物图片：图灵、李飞飞、Hinton、达特茅斯会议等

### 3. 术语表优化
- 术语数据按年份组织（1950s - 2023）
- 每个术语包含：
  - 年份、类别
  - 详细定义
  - 历史背景（background）
  - 关键论文（paper, author）
  - 相关术语（relatedTerms）
  - 对比术语（compareWith）
- 术语面板增加年份筛选按钮
- 点击术语卡片查看详细信息（论文、背景、相关术语）
- 支持术语对比功能（点击"对比"按钮）

### 4. 真实历史图片
在 `course.js` 中已配置真实图片 URL映射，图片来自 Wikimedia Commons：
- 图灵照片：Alan_Turing_Aged_16.jpg
- 达特茅斯会议：Dartmouth_workshop_1956.jpg
- 感知机硬件：Mark_I_perceptron.jpg
- AlexNet架构图
- 李飞飞照片
- Hinton 照片

如果图片加载失败，会自动显示占位符。

## 如何测试

1. 用浏览器打开 `index.html`
2. 点击"学习中心" → 选择一门课程 → 点击"开始学习"
3. 应该在新标签页打开 `course.html`，显示全屏学习界面
4. 测试术语表：点击"术语词典"标签 → 尝试年份筛选和搜索
5. 点击术语卡片查看详细信息，测试"对比"功能

## 下一步建议

1. 增加更多真实历史图片（可搜索 Wikimedia Commons）
2. 增加视频嵌入（YouTube 上的 AI 历史访谈等）
3. 增加更多课程的章节内容
4. 增加学习进度保存（localStorage）
