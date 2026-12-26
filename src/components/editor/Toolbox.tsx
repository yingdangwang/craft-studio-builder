import type { ReactElement } from 'react'
import { Element, ROOT_NODE, useEditor } from '@craftjs/core'
import {
  BarChart3,
  Box,
  Columns3,
  Heading2,
  Image as ImageIcon,
  Minus,
  MousePointerClick,
  Repeat2,
  Sparkles,
  SquareStack,
  Tag,
  Type,
} from 'lucide-react'
import {
  BadgeBlock,
  ButtonBlock,
  CardCanvas,
  Columns,
  Container,
  Heading,
  ImageBlock,
  MarqueeBlock,
  MetricCard,
  ShapeButton,
  Spacer,
  TextBlock,
} from '../../user-components'

interface ToolboxEntry {
  key: string
  label: string
  sub: string
  isContainer?: boolean
  icon: ReactElement
  createNode: () => ReactElement
}

const GROUPS: { title: string; items: ToolboxEntry[] }[] = [
  {
    title: '创意异形与动效',
    items: [
      {
        key: 'shape-button',
        label: '异形图片按钮',
        sub: '透明角不可点',
        icon: <Sparkles size={15} />,
        createNode: () => <ShapeButton mode="image" size={180} />,
      },
      {
        key: 'marquee',
        label: '无缝跑马灯',
        sub: '滚动字幕条',
        icon: <Repeat2 size={15} />,
        createNode: () => <MarqueeBlock speed={18} />,
      },
    ],
  },
  {
    title: '布局与容器（支持自由嵌套）',
    items: [
      {
        key: 'container',
        label: '自由容器',
        sub: 'Flex 任意排布',
        isContainer: true,
        icon: <Box size={15} />,
        createNode: () => (
          <Element
            is={Container}
            canvas
            paddingTop={20}
            paddingRight={20}
            paddingBottom={20}
            paddingLeft={20}
            background="#f6f5f1"
            borderRadius={12}
          />
        ),
      },
      {
        key: 'columns',
        label: '多栏栅格',
        sub: '2 / 3 / 4 栏',
        isContainer: true,
        icon: <Columns3 size={15} />,
        createNode: () => <Columns columns={2} ratio="equal" gap={18} />,
      },
      {
        key: 'card',
        label: '可嵌套卡片',
        sub: '阴影圆角容器',
        isContainer: true,
        icon: <SquareStack size={15} />,
        createNode: () => (
          <Element
            is={CardCanvas}
            canvas
            padding={20}
            gap={12}
            borderRadius={14}
            shadow="sm"
          >
            <Heading text="可嵌套卡片标题" tag="h3" fontSize={19} />
            <TextBlock text="你可以继续拖入图片、按钮或分栏到这里。" fontSize={14} />
          </Element>
        ),
      },
      {
        key: 'spacer',
        label: '留白分割',
        sub: '间距 / 线条',
        icon: <Minus size={15} />,
        createNode: () => <Spacer height={24} showLine lineStyle="solid" />,
      },
    ],
  },
  {
    title: '排版与交互',
    items: [
      {
        key: 'heading',
        label: '标题文本',
        sub: '双击直接改字',
        icon: <Heading2 size={15} />,
        createNode: () => <Heading text="新标题模块" tag="h2" fontSize={28} />,
      },
      {
        key: 'text',
        label: '段落文字',
        sub: '双击直接改字',
        icon: <Type size={15} />,
        createNode: () => (
          <TextBlock text="这是一段可自由编辑的正文内容，支持在画布双击或右侧调整字号、行高与颜色。" />
        ),
      },
      {
        key: 'button',
        label: '自由按钮',
        sub: '填充 / 描边',
        icon: <MousePointerClick size={15} />,
        createNode: () => <ButtonBlock label="立即行动" />,
      },
      {
        key: 'badge',
        label: '标签胶囊',
        sub: '眉标 / 徽章',
        icon: <Tag size={15} />,
        createNode: () => <BadgeBlock text="精选推荐" />,
      },
    ],
  },
  {
    title: '媒体与数据',
    items: [
      {
        key: 'image',
        label: '自由图片',
        sub: '上传 / 比例',
        icon: <ImageIcon size={15} />,
        createNode: () => (
          <ImageBlock
            src="assets/studio-workspace.jpg"
            alt="工作室桌面"
            aspectRatio="16/9"
            borderRadius={12}
          />
        ),
      },
      {
        key: 'metric',
        label: '数据指标卡',
        sub: 'KPI 数值展示',
        icon: <BarChart3 size={15} />,
        createNode: () => (
          <MetricCard value="98.4%" label="组件复用率" trend="本月 +12.6%" />
        ),
      },
    ],
  },
]

export function Toolbox({ onInserted }: { onInserted?: (label: string) => void }) {
  const { connectors, actions, query } = useEditor()

  const handleQuickAppend = (entry: ToolboxEntry) => {
    try {
      const selectedIds = query.getEvent('selected').all()
      let targetParentId = ROOT_NODE
      if (selectedIds.length > 0) {
        const currentId = selectedIds[0]
        const currentNode = query.node(currentId).get()
        if (currentNode?.data.isCanvas) {
          targetParentId = currentId
        } else if (currentNode?.data.parent) {
          targetParentId = currentNode.data.parent
        }
      }
      const tree = query.parseReactElement(entry.createNode()).toNodeTree()
      actions.addNodeTree(tree, targetParentId)
      actions.selectNode(tree.rootNodeId)
      onInserted?.(entry.label)
    } catch {
      // Fallback safely to ROOT if parent rejects insertion
    }
  }

  return (
    <div>
      <div className="cs-toolbox-hint">
        <strong>拖拽</strong>任意组件到画布或容器内部，或<strong>直接点击</strong>快速插入到当前选中的容器。
      </div>

      {GROUPS.map((group) => (
        <div key={group.title} className="cs-toolbox-group">
          <div className="cs-toolbox-group-title">{group.title}</div>
          <div className="cs-toolbox-grid">
            {group.items.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`cs-toolbox-item ${item.isContainer ? 'cs-toolbox-item--container' : ''}`}
                ref={(ref) => {
                  if (ref) {
                    connectors.create(ref, item.createNode())
                  }
                }}
                onClick={() => handleQuickAppend(item)}
              >
                <span className="cs-toolbox-icon">{item.icon}</span>
                <span className="cs-toolbox-item-label">{item.label}</span>
                <span className="cs-toolbox-item-sub">{item.sub}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
