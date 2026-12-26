import { Element, Frame } from '@craftjs/core'
import type { TemplateId } from '../components/editor/Topbar'
import {
  BadgeBlock,
  ButtonBlock,
  CardCanvas,
  Container,
  Heading,
  ImageBlock,
  MetricCard,
  Spacer,
  TextBlock,
} from '../user-components'

function SaasTemplate() {
  return (
    <Frame>
      <Element
        is={Container}
        canvas
        paddingTop={32}
        paddingRight={36}
        paddingBottom={48}
        paddingLeft={36}
        gap={28}
        background="#ffffff"
        minHeight={680}
      >
        {/* Top Navigation Row */}
        <Element
          id="saas-nav"
          is={Container}
          canvas
          direction="row"
          justify="space-between"
          align="center"
          paddingTop={6}
          paddingRight={4}
          paddingBottom={14}
          paddingLeft={4}
          minHeight={42}
        >
          <Heading text="Craft Studio" tag="h3" fontSize={18} fontWeight={800} />
          <Element
            id="saas-nav-actions"
            is={Container}
            canvas
            direction="row"
            justify="flex-end"
            align="center"
            gap={10}
            width="auto"
            paddingTop={0}
            paddingRight={0}
            paddingBottom={0}
            paddingLeft={0}
            minHeight={30}
          >
            <BadgeBlock text="MIT 开源" bgColor="#f2f1ec" textColor="#4e5460" />
            <ButtonBlock label="开始构建" size="sm" bgColor="#16181d" />
          </Element>
        </Element>

        {/* Hero Section */}
        <Element
          id="saas-hero"
          is={Container}
          canvas
          direction="row"
          align="center"
          gap={32}
          paddingTop={28}
          paddingRight={28}
          paddingBottom={28}
          paddingLeft={28}
          background="#f6f5f1"
          borderRadius={18}
        >
          <Element
            id="saas-hero-copy"
            is={Container}
            canvas
            gap={14}
            paddingTop={0}
            paddingRight={0}
            paddingBottom={0}
            paddingLeft={0}
            width="100%"
          >
            <BadgeBlock text="高自由度 React 可视化引擎" bgColor="#f4e6e1" textColor="#bd4322" />
            <Heading
              text="每一个像素与容器，都可以自由嵌套和重塑"
              tag="h1"
              fontSize={38}
              lineHeight={1.16}
            />
            <TextBlock
              text="不同于受限的固定积木模板，Craft.js 将 Flex 布局、栅格分栏、圆角阴影与双击改字完全开放给创作者，支持一键导出静态 HTML 或 JSON。"
              fontSize={15}
            />
            <Element
              id="saas-hero-btns"
              is={Container}
              canvas
              direction="row"
              align="center"
              gap={10}
              paddingTop={6}
              paddingRight={0}
              paddingBottom={0}
              paddingLeft={0}
              minHeight={36}
            >
              <ButtonBlock label="免费体验画布" size="md" bgColor="#d9532f" />
              <ButtonBlock label="查看图层结构" size="md" variant="outline" bgColor="#16181d" />
            </Element>
          </Element>

          <Element
            id="saas-hero-media"
            is={Container}
            canvas
            paddingTop={0}
            paddingRight={0}
            paddingBottom={0}
            paddingLeft={0}
            width="100%"
          >
            <ImageBlock
              src="assets/studio-workspace.jpg"
              alt="建筑工作室桌面"
              aspectRatio="16/9"
              borderRadius={14}
              shadow="md"
              caption="任意点击画布元素，右侧即刻调整布局与视觉参数"
            />
          </Element>
        </Element>

        {/* Metrics Strip */}
        <Element
          id="saas-metrics-row"
          is={Container}
          canvas
          direction="row"
          gap={16}
          paddingTop={0}
          paddingRight={0}
          paddingBottom={0}
          paddingLeft={0}
          minHeight={80}
        >
          <MetricCard
            value="10+"
            label="可组合底层原子组件"
            trend="支持无限层级嵌套"
            accentColor="#0f766e"
          />
          <MetricCard
            value="0 锁定"
            label="完整 JSON 节点树"
            trend="支持随时导入 / 导出"
            accentColor="#d9532f"
          />
          <MetricCard
            value="100%"
            label="独立 HTML 导出"
            trend="开箱即用无框架依赖"
            accentColor="#1d4ed8"
          />
        </Element>

        <Spacer height={18} showLine lineColor="#e6e4de" />

        {/* Feature Cards Grid */}
        <Element
          id="saas-feature-head"
          is={Container}
          canvas
          align="center"
          gap={8}
          paddingTop={0}
          paddingRight={0}
          paddingBottom={0}
          paddingLeft={0}
          minHeight={40}
        >
          <Heading text="专为深度定制打造的自由画布" tag="h2" fontSize={28} textAlign="center" />
          <TextBlock
            text="选中以下任意卡片，你可以继续向卡片内拖入按钮、指标或新的分栏容器。"
            textAlign="center"
            maxWidth="560px"
          />
        </Element>

        <Element
          id="saas-cards-row"
          is={Container}
          canvas
          direction="row"
          gap={18}
          paddingTop={0}
          paddingRight={0}
          paddingBottom={0}
          paddingLeft={0}
        >
          <Element id="saas-card-1" is={CardCanvas} canvas padding={22} gap={12} shadow="sm">
            <BadgeBlock text="01 · 嵌套布局" bgColor="#e6f4f1" textColor="#0f766e" />
            <Heading text="Flex 与多栏随意套" tag="h3" fontSize={19} />
            <TextBlock
              text="每个容器都是独立画布，轻松搭出卡片套双栏、左右图文等复杂排版。"
              fontSize={13.5}
            />
          </Element>

          <Element id="saas-card-2" is={CardCanvas} canvas padding={22} gap={12} shadow="sm">
            <BadgeBlock text="02 · 图层树" bgColor="#f4e6e1" textColor="#bd4322" />
            <Heading text="复杂页面也能精准定位" tag="h3" fontSize={19} />
            <TextBlock
              text="左侧内置中文图层树与悬浮父级跳转，再深的嵌套结构也能一键选中。"
              fontSize={13.5}
            />
          </Element>

          <Element id="saas-card-3" is={CardCanvas} canvas padding={22} gap={12} shadow="sm">
            <BadgeBlock text="03 · 实时调参" bgColor="#eaf0fb" textColor="#1d4ed8" />
            <Heading text="细颗粒度 CSS 控制" tag="h3" fontSize={19} />
            <TextBlock
              text="四向边距、边框圆角、阴影层级、不透明度与字体行高全部实时预览。"
              fontSize={13.5}
            />
          </Element>
        </Element>
      </Element>
    </Frame>
  )
}

function EcommerceTemplate() {
  return (
    <Frame>
      <Element
        is={Container}
        canvas
        paddingTop={32}
        paddingRight={36}
        paddingBottom={48}
        paddingLeft={36}
        gap={24}
        background="#faf9f6"
        minHeight={680}
      >
        <Element
          id="eco-hero"
          is={Container}
          canvas
          align="center"
          gap={12}
          paddingTop={30}
          paddingRight={24}
          paddingBottom={30}
          paddingLeft={24}
          background="#16181d"
          borderRadius={18}
        >
          <BadgeBlock text="2026 器物美学系列" bgColor="#d9532f" textColor="#ffffff" align="center" />
          <Heading
            text="把建筑感与好声音带回书桌"
            tag="h1"
            fontSize={36}
            color="#ffffff"
            textAlign="center"
          />
          <TextBlock
            text="阳极氧化铝、北美胡桃木与头层植鞣革——点击任意商品卡片即可自由调整文案、图片与布局。"
            color="#c8ccd4"
            textAlign="center"
            maxWidth="540px"
          />
          <ButtonBlock label="探索本季新品" bgColor="#d9532f" align="center" />
        </Element>

        <Element
          id="eco-grid"
          is={Container}
          canvas
          direction="row"
          gap={20}
          paddingTop={0}
          paddingRight={0}
          paddingBottom={0}
          paddingLeft={0}
        >
          <Element id="eco-card-1" is={CardCanvas} canvas padding={18} gap={12} shadow="md">
            <ImageBlock
              src="assets/product-speaker.jpg"
              alt="胡桃木无线音箱"
              aspectRatio="4/3"
              borderRadius={10}
              shadow="none"
            />
            <BadgeBlock text="现货发售" bgColor="#e6f4f1" textColor="#0f766e" />
            <Heading text="S1 胡桃木无线音箱" tag="h3" fontSize={20} />
            <TextBlock text="360° 全向声场调校，支持 AirPlay 2 与多房间联动。" fontSize={13.5} />
            <Element
              id="eco-buy-1"
              is={Container}
              canvas
              direction="row"
              justify="space-between"
              align="center"
              paddingTop={6}
              paddingRight={0}
              paddingBottom={0}
              paddingLeft={0}
              minHeight={36}
            >
              <Heading text="¥ 2,499" tag="h3" fontSize={22} color="#d9532f" />
              <ButtonBlock label="加入购物袋" size="sm" bgColor="#16181d" align="right" />
            </Element>
          </Element>

          <Element id="eco-card-2" is={CardCanvas} canvas padding={18} gap={12} shadow="md">
            <ImageBlock
              src="assets/product-camera.jpg"
              alt="复古旁轴相机"
              aspectRatio="4/3"
              borderRadius={10}
              shadow="none"
            />
            <BadgeBlock text="限量编号" bgColor="#f4e6e1" textColor="#bd4322" />
            <Heading text="M4 复古旁轴相机" tag="h3" fontSize={20} />
            <TextBlock text="全金属机械拨盘与焦糖色皮革握柄，重新找回按快门的仪式感。" fontSize={13.5} />
            <Element
              id="eco-buy-2"
              is={Container}
              canvas
              direction="row"
              justify="space-between"
              align="center"
              paddingTop={6}
              paddingRight={0}
              paddingBottom={0}
              paddingLeft={0}
              minHeight={36}
            >
              <Heading text="¥ 6,890" tag="h3" fontSize={22} color="#d9532f" />
              <ButtonBlock label="立即预订" size="sm" bgColor="#16181d" align="right" />
            </Element>
          </Element>
        </Element>
      </Element>
    </Frame>
  )
}

function PortfolioTemplate() {
  return (
    <Frame>
      <Element
        is={Container}
        canvas
        paddingTop={36}
        paddingRight={40}
        paddingBottom={52}
        paddingLeft={40}
        gap={24}
        background="#ffffff"
        minHeight={680}
      >
        <BadgeBlock text="独立建筑与数字空间工作室" bgColor="#f2f1ec" textColor="#4e5460" />
        <Heading
          text="我们用光线、比例与安静的材质，构建耐看的品牌体验。"
          tag="h1"
          fontSize={38}
          lineHeight={1.18}
        />
        <ImageBlock
          src="assets/architecture-gallery.jpg"
          alt="洞石美术馆中庭"
          aspectRatio="16/9"
          borderRadius={16}
          shadow="md"
          caption="代表作品 · 2026 洞石美术馆中庭光影改造"
        />
        <Spacer height={20} showLine lineColor="#e6e4de" />
        <Element
          id="port-info"
          is={Container}
          canvas
          direction="row"
          gap={20}
          paddingTop={0}
          paddingRight={0}
          paddingBottom={0}
          paddingLeft={0}
        >
          <MetricCard value="42" label="已交付空间与品牌项目" trend="跨上海 / 东京 / 台北" />
          <MetricCard value="11 年" label="跨媒介设计实践" trend="建筑 · 视觉 · 交互" accentColor="#d9532f" />
          <Element
            id="port-cta-card"
            is={CardCanvas}
            canvas
            background="#f6f5f1"
            padding={20}
            gap={10}
            shadow="none"
          >
            <Heading text="预约项目沟通" tag="h3" fontSize={18} />
            <TextBlock text="开放 2027 Q1 品牌官网与展览空间设计档期。" fontSize={13.5} />
            <ButtonBlock label="发送邮件咨询" size="sm" bgColor="#16181d" />
          </Element>
        </Element>
      </Element>
    </Frame>
  )
}

function BlankTemplate() {
  return (
    <Frame>
      <Element
        is={Container}
        canvas
        paddingTop={36}
        paddingRight={36}
        paddingBottom={36}
        paddingLeft={36}
        gap={16}
        background="#ffffff"
        minHeight={620}
      >
        <BadgeBlock text="空白自由画布" bgColor="#e6f4f1" textColor="#0f766e" />
        <Heading text="从零搭建你的专属页面" tag="h1" fontSize={32} />
        <TextBlock text="从左侧组件库拖入容器、多栏栅格、卡片、图片与按钮，开启完全自由的嵌套排布。" />
      </Element>
    </Frame>
  )
}

export function StarterTemplateFrame({
  templateId,
  savedJson,
}: {
  templateId: TemplateId
  savedJson: string | null
}) {
  if (savedJson) {
    return <Frame data={savedJson} />
  }
  switch (templateId) {
    case 'ecommerce':
      return <EcommerceTemplate />
    case 'portfolio':
      return <PortfolioTemplate />
    case 'blank':
      return <BlankTemplate />
    case 'saas':
    default:
      return <SaasTemplate />
  }
}
