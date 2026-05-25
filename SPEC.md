随机决策器 - 开发文档
1. 概念与愿景
一款让选择变得有趣的随机决策工具。不再纠结吃什么、去哪玩、做什么——交给命运吧！带有轻松活泼的动画和视觉反馈，让"随机"本身成为一种有趣的仪式感体验。适合选择困难症患者，也适合需要快速做决定的日常场景。

2. 设计语言
视觉风格
活泼有趣 (Playful & Energetic) — 圆润的卡片、弹跳的动画、明快的色彩。让每次"抽取"都像拆礼物一样充满期待感。

色彩系统
text

主色调 (Primary):     #6366F1  // 靛蓝紫 - 主按钮、强调元素
次要色 (Secondary):   #EC4899  // 粉红 - 随机结果高亮
成功色 (Success):     #10B981  // 翠绿 - 确认选中
背景色 (Background):  #F8FAFC  // 浅灰白
卡片色 (Card):        #FFFFFF
文字主色 (Text):      #1E293B
文字次色 (Subtext):   #64748B
边框色 (Border):      #E2E8F0
危险色 (Danger):      #EF4444  // 删除操作
字体
标题: 'Nunito', sans-serif — 圆润友好，活泼感
正文: 'Inter', sans-serif — 清晰易读
数字/结果: 'Fredoka One', cursive — 大号随机结果用
空间系统
基础单位: 8px
卡片圆角: 16px
按钮圆角: 12px
间距层级: 8 / 16 / 24 / 32 / 48px
动效哲学
随机过程: 选项卡片快速切换动画 (100ms)，配合轻微抖动
揭晓结果: 弹跳放大 + 粒子庆祝效果 (300ms ease-out)
交互反馈: 按钮悬停上浮 (transform: translateY(-2px))
删除动画: 滑出 + 淡出 (200ms)
图标
使用 Lucide Icons — 简洁现代，风格统一

3. 布局与结构
页面架构
text

┌─────────────────────────────────────┐
│           顶部导航栏                  │
│   Logo + 标题          历史按钮      │
├─────────────────────────────────────┤
│                                     │
│         主内容区域                   │
│                                     │
│   ┌─────────────────────────┐       │
│   │      选项输入区          │       │
│   │   + 添加选项 / 权重      │       │
│   └─────────────────────────┘       │
│                                     │
│   ┌─────────────────────────┐       │
│   │      选项列表            │       │
│   │   [选项1] [权重条]       │       │
│   │   [选项2] [权重条]       │       │
│   └─────────────────────────┘       │
│                                     │
│        [ 🎲 随机选择! ]              │
│                                     │
│   ┌─────────────────────────┐       │
│   │      结果展示区          │       │
│   │      ★ 结果 ★           │       │
│   └─────────────────────────┘       │
│                                     │
└─────────────────────────────────────┘
响应式策略
桌面 (≥768px): 最大宽度 600px，居中显示
移动 (<768px): 全宽显示，底部固定随机按钮
4. 功能与交互
4.1 选项管理
添加选项

输入框 + 回车或点击添加按钮
快速添加多个（每行一个，回车分隔）
添加时自动聚焦输入框
空输入不允许添加
编辑选项

点击选项文字直接编辑
失焦保存
ESC 取消编辑
删除选项

每项右侧删除按钮
悬停显示
点击直接删除，无需确认
删除动画：向左滑出消失
权重设置

默认权重为 1
每项右侧权重滑块 (1-10) 或直接输入数字
权重数字可视化（条形图）
权重越高，被选中的概率越大
4.2 随机选择
触发方式

点击大按钮 "🎲 随机选择"
快捷键: 空格键 / Enter
随机过程

选项区域开始快速切换高亮 (200ms 间隔)
总时长 1-2 秒，随机延迟
切换速度逐渐减慢，产生紧张感
最后停在结果上
结果展示

结果卡片放大弹跳
背景撒花/粒子效果 (CSS animation)
显示选中的选项名称
显示被选中概率（根据权重计算）
4.3 历史记录
入口

顶部导航栏右侧 "历史" 按钮
点击打开侧边抽屉
历史列表

显示最近 50 条记录
每条包含：时间戳、选项列表、选中结果
可点击查看详情
操作

清空全部历史（需二次确认）
单条删除
数据持久化

使用 localStorage 存储
每次选择后自动保存
4.4 快捷操作
清空所有: 一键删除所有选项
示例数据: 内置 "今天吃什么" 示例，一键填充
5. 组件清单
5.1 Header 顶部导航
状态	描述
默认	Logo + 标题 + 历史按钮
历史打开	历史按钮高亮为选中状态
5.2 OptionInput 选项输入框
状态	描述
默认	输入框 + 添加按钮
输入中	边框变主色调
空提交	输入框抖动 + 边框变红
5.3 OptionItem 选项卡片
状态	描述
默认	选项名 + 权重指示条 + 删除按钮(隐藏)
悬停	显示删除按钮，背景变浅灰
编辑中	文字变成输入框
随机中	背景快速切换主色调
选中(结果)	放大 + 主色边框 + 庆祝动画
5.4 WeightSlider 权重滑块
状态	描述
默认	滑块 + 数字显示
拖动中	数字实时更新
高权重(≥7)	条形图颜色变深红，暗示稀有
5.5 RandomButton 随机按钮
状态	描述
默认	大按钮，主色调
悬停	上浮阴影，颜色变亮
禁用 (无选项)	灰色，不可点击
随机中	文字变 "🎰 抽选中..."
5.6 ResultDisplay 结果展示
状态	描述
隐藏	默认隐藏
展示结果	大字结果 + 概率 + 庆祝动画
重抽	快速淡出，准备下一轮
5.7 HistoryDrawer 历史抽屉
状态	描述
关闭	不可见
打开	从右侧滑入，遮罩背景
空状态	显示 "还没有记录，开始抽一个吧！"
5.8 ConfirmDialog 确认对话框
状态	描述
隐藏	默认
显示	居中弹窗，询问确认
6. 技术方案
6.1 技术栈
框架: Vue 3 (Composition API + <script setup>)
构建: Vite
样式: CSS Variables + Scoped CSS（无预处理器，保持简洁）
图标: Lucide Vue Next
存储: localStorage
6.2 项目结构
text

random-decider/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.js
│   ├── App.vue
│   ├── style.css          # 全局样式 & CSS Variables
│   ├── components/
│   │   ├── Header.vue
│   │   ├── OptionInput.vue
│   │   ├── OptionList.vue
│   │   ├── OptionItem.vue
│   │   ├── WeightSlider.vue
│   │   ├── RandomButton.vue
│   │   ├── ResultDisplay.vue
│   │   ├── HistoryDrawer.vue
│   │   └── ConfirmDialog.vue
│   └── composables/
│       ├── useOptions.js       # 选项状态管理
│       ├── useRandom.js        # 随机选择逻辑
│       └── useHistory.js       # 历史记录管理
6.3 核心逻辑
加权随机算法

JavaScript

function weightedRandom(options) {
  const totalWeight = options.reduce((sum, opt) => sum + opt.weight, 0)
  let random = Math.random() * totalWeight
  
  for (const option of options) {
    random -= option.weight
    if (random <= 0) return option
  }
  return options[options.length - 1]
}
历史记录数据结构

JavaScript

{
  id: timestamp,
  options: [{ name: '选项1', weight: 2 }, ...],
  result: '选项1',
  probability: 0.25,
  timestamp: 1703000000000
}
6.4 数据持久化
应用状态存储在 localStorage
key: random-decider-options 和 random-decider-history
每次修改自动同步
7. 开发里程碑
Phase 1: 基础功能
 项目初始化 (Vite + Vue 3)
 样式系统 (CSS Variables)
 选项添加 / 删除
 基础随机选择
Phase 2: 权重系统
 权重滑块组件
 加权随机算法
 权重可视化
Phase 3: 体验增强
 随机动画效果
 结果庆祝动画
 快捷键支持
Phase 4: 历史记录
 历史抽屉组件
 localStorage 持久化
 清空确认
Phase 5: 细节打磨
 空状态处理
 响应式适配
 示例数据功能
