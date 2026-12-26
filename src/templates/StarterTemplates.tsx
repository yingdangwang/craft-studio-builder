import { Element, Frame } from '@craftjs/core'
import type { TemplateId } from '../components/editor/Topbar'
import {
  BadgeBlock,
  ButtonBlock,
  CardCanvas,
  Container,
  Heading,
  ImageBlock,
  MarqueeBlock,
  MetricCard,
  ShapeButton,
  Spacer,
  TextBlock,
} from '../user-components'
import { STICKER_BUTTON_PRESETS } from '../utils/motionAndShape'

function CreativeTemplate() {
  return (
    <Frame>
      <Element
        is={Container}
        canvas
        paddingTop={28}
        paddingRight={32}
        paddingBottom={52}
        paddingLeft={32}
        gap={26}
        background="#faf8f4"
        minHeight={720}
      >
        {/* Organic Curved Hero Section */}
        <Element
          id="cr-hero"
          is={Container}
          canvas
          direction="row"
          align="center"
          gap={28}
          paddingTop={30}
          paddingRight={30}
          paddingBottom={30}
          paddingLeft={34}
          background="#f1ede4"
          borderRadius={36}
          custom={{
            motion: {
              entrance: 'fade-up',
              duration: 0.7,
              delay: 0,
              easing: 'spring',
              hover: 'none',
              ambient: 'none',
            },
          }}
        >
          <Element
            id="cr-hero-copy"
            is={Container}
            canvas
            gap={14}
            paddingTop={0}
            paddingRight={0}
            paddingBottom={0}
            paddingLeft={0}
            width="62%"
          >
            <Element
              id="cr-hero-badge"
              is={BadgeBlock}
              text="非方正 · 动效 · 像素级命中"
              bgColor="#16181d"
              textColor="#f5b841"
              custom={{
                shape: { preset: 'pill', rotate: -2 },
                motion: { entrance: 'zoom-in', duration: 0.55, delay: 0.1, easing: 'spring' },
              }}
            />
            <Element
              id="cr-hero-title"
              is={Heading}
              text="告别方方正正，让界面像贴纸一样鲜活灵动"
              tag="h1"
              fontSize={34}
              lineHeight={1.2}
              custom={{
                motion: { entrance: 'fade-up', duration: 0.65, delay: 0.15, easing: 'smooth' },
              }}
            />
            <Element
              id="cr-hero-desc"
              is={TextBlock}
              text="点击任意组件即可切换右侧「样式 / 动效 / 造型」三栏面板；右侧星爆图片按钮启用了透明通道 Alpha 检测，鼠标移到透明角落不会触发点击！"
              fontSize={14}
              custom={{
                motion: { entrance: 'fade-up', duration: 0.65, delay: 0.25, easing: 'smooth' },
              }}
            />
            <Element
              id="cr-hero-btns"
              is={Container}
              canvas
              direction="row"
              align="center"
              wrap="wrap"
              gap={12}
              paddingTop={4}
              paddingRight={0}
              paddingBottom={0}
              paddingLeft={0}
              minHeight={40}
            >
              <Element
                id="cr-btn-sticker-cloud"
                is={ShapeButton}
                mode="image"
                imageSrc={STICKER_BUTTON_PRESETS[1].dataUrl}
                size={156}
                hitThreshold={24}
                align="left"
                clickMessage="命中云朵气泡实体区域！透明角落不会触发。"
                custom={{
                  isCustomShape: true,
                  motion: { entrance: 'zoom-in', duration: 0.6, delay: 0.3, easing: 'spring', ambient: 'float' },
                }}
              />
              <Element
                id="cr-btn-star-pebble"
                is={ShapeButton}
                mode="image"
                imageSrc={STICKER_BUTTON_PRESETS[0].dataUrl}
                size={122}
                hitThreshold={24}
                align="left"
                clickMessage="命中星爆印章实体！透明角自动穿透。"
                custom={{
                  isCustomShape: true,
                  motion: { entrance: 'zoom-in', duration: 0.65, delay: 0.4, easing: 'spring', ambient: 'wiggle' },
                }}
              />
            </Element>
          </Element>

          <Element
            id="cr-hero-media"
            is={Container}
            canvas
            paddingTop={0}
            paddingRight={0}
            paddingBottom={0}
            paddingLeft={0}
            width="38%"
          >
            <Element
              id="cr-hero-arch-img"
              is={ImageBlock}
              src="assets/architecture-gallery.jpg"
              alt="洞石美术馆拱门"
              aspectRatio="3/4"
              borderRadius={0}
              shadow="lg"
              caption=""
              custom={{
                shape: { preset: 'arch', rotate: 2 },
                motion: {
                  entrance: 'fade-up',
                  duration: 0.8,
                  delay: 0.2,
                  easing: 'spring',
                  hover: 'tilt',
                  ambient: 'float',
                },
              }}
            />
          </Element>
        </Element>

        {/* Dynamic Angled Marquee Ribbon */}
        <Element
          id="cr-marquee"
          is={MarqueeBlock}
          itemsText="有机圆斑造型,像素级透明图点击命中,SVG 矢量轮廓按钮,入场 & 悬停动效面板,无缝滚动跑马灯,导出 HTML 保留动画"
          speed={18}
          bgColor="#d9532f"
          textColor="#ffffff"
          fontSize={14.5}
          paddingY={12}
          borderRadius={999}
          custom={{
            shape: { preset: 'pill', rotate: -1 },
          }}
        />

        {/* Shaped Interactive Showcase Row */}
        <Element
          id="cr-cards-row"
          is={Container}
          canvas
          direction="row"
          gap={20}
          paddingTop={4}
          paddingRight={0}
          paddingBottom={0}
          paddingLeft={0}
        >
          <Element
            id="cr-card-1"
            is={CardCanvas}
            canvas
            background="#ffffff"
            padding={32}
            gap={10}
            shadow="md"
            borderRadius={28}
            custom={{
              shape: { preset: 'pebble', rotate: -1 },
              motion: {
                entrance: 'fade-up',
                duration: 0.65,
                delay: 0.1,
                easing: 'spring',
                hover: 'lift',
              },
            }}
          >
            <BadgeBlock text="造型面板" bgColor="#e6f4f1" textColor="#0f766e" />
            <Heading text="12 种有机造型" tag="h3" fontSize={18} />
            <TextBlock
              text="圆斑、拱门、鹅卵石、六边形、八角切角、菱形、斜切、票券与星爆，并同步裁剪可按区域。"
              fontSize={13}
            />
          </Element>

          <Element
            id="cr-card-2"
            is={CardCanvas}
            canvas
            background="#16181d"
            padding={28}
            gap={10}
            shadow="md"
            borderRadius={28}
            borderWidth={0}
            custom={{
              shape: { preset: 'ticket', rotate: 0 },
              motion: {
                entrance: 'fade-up',
                duration: 0.65,
                delay: 0.22,
                easing: 'spring',
                hover: 'shine',
              },
            }}
          >
            <BadgeBlock text="动效面板" bgColor="#f5b841" textColor="#16181d" />
            <Heading text="入场·悬停·循环" tag="h3" fontSize={18} color="#ffffff" />
            <TextBlock
              text="选中任意元素切换右侧「动效」标签，可调时长、延迟、缓动曲线、滚动入视口触发，一键重放预览。"
              fontSize={13}
              color="#c8ccd4"
            />
          </Element>

          <Element
            id="cr-card-3"
            is={CardCanvas}
            canvas
            background="#f4e6e1"
            padding={32}
            gap={8}
            shadow="sm"
            borderRadius={28}
            borderColor="#e9cdc3"
            custom={{
              shape: { preset: 'blob-b', rotate: 1 },
              motion: {
                entrance: 'zoom-in',
                duration: 0.7,
                delay: 0.34,
                easing: 'spring',
                hover: 'bounce',
              },
            }}
          >
            <ShapeButton
              mode="svg"
              svgShape="cloud"
              label="云朵按钮"
              bgColor="#0f766e"
              textColor="#ffffff"
              size={180}
              clickMessage="命中了 SVG 矢量云朵路径区域！"
            />
            <TextBlock
              text="选中图片按钮并在右侧勾选「显示绿色可点击轮廓预览」，即可亲眼确认透明角落不可点击。"
              fontSize={12.5}
              textAlign="center"
            />
          </Element>
        </Element>
      </Element>
    </Frame>
  )
}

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
    case 'creative':
      return <CreativeTemplate />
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
