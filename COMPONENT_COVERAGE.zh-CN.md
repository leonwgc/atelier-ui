# Ant Design 组件功能核对

基准为 Ant Design 6.7.2 的 72 个组件目录项。核对依据为 Atelier 的公开包入口、组件实现和文档示例。下表记录可定位的使用场景；表单按 Hooks、Controller 与字段组件的组合核对。总览的「公开组件模块」统计 Atelier 自身的发布子路径，包含其独立输入组件和动效模块。 [Ant Design 中文组件目录](https://ant.design/components/overview-cn/)

## 通用（4）

| Ant Design 组件 | Atelier 已提供的功能 |
| --- | --- |
| [Button](src/entries/button.ts) | 变体、尺寸、图标、禁用、加载及占满宽度 |
| [FloatButton](src/entries/float-button.ts) | 按钮组、触发方式、徽标、提示和返回顶部 |
| [Icon](src/entries/icon.ts) | 内置图标、尺寸、无障碍标题，以及自定义 SVG 图形 |
| [Typography](src/entries/typography.ts) | 从 Typography 获取 Title、Text、Paragraph 和 Link，支持复制、编辑和省略 |

## 布局（7）

| Ant Design 组件 | Atelier 已提供的功能 |
| --- | --- |
| [Divider](src/entries/divider.ts) | 横向、纵向、虚线和嵌入标题 |
| [Flex](src/entries/flex.ts) | 方向、对齐、分布、换行和间距 |
| [Grid](src/entries/grid.ts) | Grid 和 GridCol 的列数与列跨度支持响应式断点 |
| [Layout](src/entries/layout.ts) | 页头、侧栏、内容区和页脚可组合，侧栏宽度可配置 |
| [Masonry](src/entries/masonry.ts) | 响应式列数、列间距、顺序排布与布局回调 |
| [Space](src/entries/space.ts) | 水平或垂直排列、换行、间距及自定义分隔符 |
| [Splitter](src/entries/splitter.ts) | 横纵拆分、面板上下限、折叠、受控尺寸与延迟调整 |

## 导航（7）

| Ant Design 组件 | Atelier 已提供的功能 |
| --- | --- |
| [Anchor](src/entries/anchor.ts) | 横向或纵向锚点，自定义滚动容器、定位偏移及导航回调 |
| [Breadcrumb](src/entries/breadcrumb.ts) | 路径项支持链接或点击回调，可自定义分隔符 |
| [Dropdown](src/entries/dropdown.ts) | 悬停、点击及右键触发，受控弹层、菜单项与弹层定位 |
| [Menu](src/entries/menu.ts) | 行内、水平、垂直模式，选中项、子菜单、折叠侧栏及主题 |
| [Pagination](src/entries/pagination.ts) | 受控页码和每页数量、总数及翻页 |
| [Steps](src/entries/steps.ts) | 当前步骤、状态、方向和可点击步骤 |
| [Tabs](src/entries/tabs.ts) | 受控或非受控选择、禁用标签、横纵布局及对应方向键切换 |

## 数据录入（18）

| Ant Design 组件 | Atelier 已提供的功能 |
| --- | --- |
| [AutoComplete](src/entries/auto-complete.ts) | 搜索和选中回调、受控弹层、过滤、高亮与自定义候选项 |
| [Cascader](src/entries/cascader.ts) | 单路径或多路径选择、点选中间节点、路径搜索及显示定制 |
| [Checkbox](src/entries/checkbox.ts) | 独立或分组、受控和非受控、全选和半选 |
| [ColorPicker](src/entries/color-picker.ts) | 纯色、预设、透明度、HEX/RGB/HSL，以及可添加、调色、移动和移除色标的线性渐变编辑器 |
| [DatePicker](src/entries/date-picker.ts) | 原生日期、月份、周和本地日期时间，范围起止联动，多日期面板支持自定义日期单元格及禁选日期 |
| [Form](src/entries/form.ts) | useForm、Controller、动态字段数组、字段订阅、异步校验及 resolver |
| [Input](src/entries/input.ts) | 前后缀、清除、计数和外观，独立提供搜索、密码、验证码与自动增高文本域 |
| [InputNumber](src/entries/input-number.ts) | 范围、步长、精度、键盘调整、格式化与解析 |
| [Mentions](src/entries/mentions.ts) | 多前缀、搜索、过滤、自定义候选项及文本框自适应高度 |
| [Radio](src/entries/radio.ts) | 原生单选语义、独立使用、分组、禁用及受控值 |
| [Rate](src/entries/rate.ts) | 半星、清除、自定义符号、悬停提示和回调 |
| [Select](src/entries/select.ts) | 单选、多选、分组、搜索、限选、自建选项、定制弹层和标签 |
| [Slider](src/entries/slider.ts) | 双端范围、刻度、方向、提示、连续变更和操作完成回调 |
| [Switch](src/entries/switch.ts) | 开关值、开关文字、禁用及加载期间阻止重复切换 |
| [TimePicker](src/entries/time-picker.ts) | 时分秒、步长、禁选区间、确认后提交、起止时间联动和弹层控制 |
| [Transfer](src/entries/transfer.ts) | 可控目标与选中项、搜索、单向移动、底部和条目定制 |
| [TreeSelect](src/entries/tree-select.ts) | 树形多选、分支级联勾选、搜索、标签折叠和弹层虚拟滚动 |
| [Upload](src/entries/upload.ts) | 文件过滤、拖放、目录选择、粘贴、缩略图预览、数量限制、异步上传适配、进度、重试和取消 |

## 数据展示（21）

| Ant Design 组件 | Atelier 已提供的功能 |
| --- | --- |
| [Avatar](src/entries/avatar.ts) | 图片加载失败回退为名称，支持圆形及方形 |
| [Badge](src/entries/badge.ts) | 数量溢出、零值、状态文字及小圆点 |
| [Calendar](src/entries/calendar.ts) | 月年面板、单元格与页头定制、禁选日期和可选范围 |
| [Card](src/entries/card.ts) | 标题、额外操作、封面、底部操作区和加载占位 |
| [Carousel](src/entries/carousel.ts) | 受控索引、自动播放、悬停暂停、拖动、切换回调和淡入效果 |
| [Collapse](src/entries/collapse.ts) | 受控或非受控面板、手风琴和面板切换回调 |
| [Descriptions](src/entries/descriptions.ts) | 描述项、列数、标题和边框 |
| [Empty](src/entries/empty.ts) | 自定义插画、说明和操作区 |
| [Image](src/entries/image.ts) | 占位、失败回退、图片预览和受控预览组 |
| [List](src/entries/list.ts) | 分页、网格、加载占位、无限加载和自定义渲染 |
| [Listy](src/entries/listy.ts) | 动态行高、虚拟窗口、预渲染、触底与可见范围回调 |
| [Popover](src/entries/popover.ts) | 标题和内容插槽、触发方式、受控状态与定位 |
| [QRCode](src/entries/qrcode.ts) | SVG 或 Canvas 输出、纠错等级、内嵌图标、扫码状态与刷新 |
| [Segmented](src/entries/segmented.ts) | 动态选项、禁用项、纵向布局、形状及填满容器 |
| [Statistic](src/entries/statistic.ts) | 数字精度、格式化、前后缀、趋势、倒计时和完成回调 |
| [Table](src/entries/table.ts) | 客户端或服务端分页、排序过滤、选择行、展开行、固定列、固定及分组表头、合并单元格、定高行虚拟滚动 |
| [Tag](src/entries/tag.ts) | 语义色、内容插槽、关闭及关闭回调 |
| [Timeline](src/entries/timeline.ts) | 节点、标签、自定义节点色与待办项 |
| [Tooltip](src/entries/tooltip.ts) | 四向定位、边界避让、受控开关、状态回调和 Escape 收起 |
| [Tour](src/entries/tour.ts) | 步骤目标、遮罩、定位、滚动、指示器及完成回调 |
| [Tree](src/entries/tree.ts) | 级联或独立勾选、搜索高亮、异步加载、键盘导航、节点重排和可视节点虚拟滚动 |

## 反馈（11）

| Ant Design 组件 | Atelier 已提供的功能 |
| --- | --- |
| [Alert](src/entries/alert.ts) | 信息等级、标题、说明、关闭回调和内嵌操作按钮 |
| [Drawer](src/entries/drawer.ts) | 四个方向、宽高、遮罩和 Esc 关闭、焦点归还 |
| [Message](src/entries/message.ts) | 等级、停留时间、关闭、命令式调用及上下文语言和主题 |
| [Modal](src/entries/modal.ts) | 受控弹窗、遮罩及 Esc、异步确认、操作区与上下文确认框 |
| [Notification](src/entries/notification.ts) | 标题、正文、类型、四角位置、定时及手动关闭 |
| [Popconfirm](src/entries/popconfirm.ts) | 受控弹层、自定义按钮、异步确认和失败提示 |
| [Progress](src/entries/progress.ts) | 条形、环形及仪表盘，百分比、完成状态、进度色和标签 |
| [Result](src/entries/result.ts) | 结果状态、标题、说明和自定义后续操作 |
| [Skeleton](src/entries/skeleton.ts) | 头像、标题、段落、动效，加载完成后展示子内容 |
| [Spin](src/entries/spin.ts) | 独立或覆盖内容的加载指示器、尺寸和提示 |
| [Watermark](src/entries/watermark.ts) | 文本、多行文字或图片，旋转、间距、偏移及全屏覆盖 |

## 其他（4）

| Ant Design 组件 | Atelier 已提供的功能 |
| --- | --- |
| [Affix](src/entries/affix.ts) | 指定滚动容器，固定在顶部或底部，订阅固定状态 |
| [App](src/entries/app.ts) | 子树内调用消息、通知、确认框，设置默认停留时间及通知位置 |
| [BorderBeam](src/entries/border-beam.ts) | 自定义边框光束颜色、周期和暂停 |
| [ConfigProvider](src/entries/config-provider.ts) | 嵌套配置、方向、语言包、配色及 CSS 主题变量 |

## 使用边界

| 组件 | 当前边界 |
| --- | --- |
| Table | 定高行可以虚拟滚动。活动的展开行或自定义单元格跨行配置使用完整分页布局，保障行之间的关联。 |
| Tree、TreeSelect | Tree 支持异步加载，TreeSelect 可展示调用方更新的数据。组件均可开启定高虚拟滚动；应按条目内容设置行高。 |
| DatePicker、TimePicker | 日期类输入使用浏览器面板，外观和支持的粒度受浏览器影响。MultiplePicker 使用 Atelier 的日历面板，可自定义日期内容和禁选条件。 |

覆盖范围以表中的功能为准。每个目录项均已核对公开入口，Ant Design 的属性组合及跨浏览器行为仍需按具体场景复验。
