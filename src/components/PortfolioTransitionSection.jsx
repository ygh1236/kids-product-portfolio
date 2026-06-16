import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AboutMeSection from './AboutMeSection.jsx'
import WaterBlasterCase from './WaterBlasterCase.jsx'

gsap.registerPlugin(ScrollTrigger)

const CASE_01_TIMELINE_TIME = 1.4
const CASE_SLIDE_COUNT = 6
const CASE_CARD_PHASE_START = 1.5
const CASE_CARD_STEP_DURATION = 1
const CASE_CARD_TRANSITION_DURATION = 0.45
const WATER_SLIDE_COUNT = 6
const WATER_CARD_PHASE_START = 7.45
const WATER_CARD_STEP_DURATION = 1
const WATER_CARD_TRANSITION_DURATION = 0.45
const ABOUT_TRANSITION_START = 12.45
const ABOUT_TRANSITION_DURATION = 0.9
const PORTFOLIO_TIMELINE_DURATION = 13.9
const TIMELINE_NAVIGATION_EPSILON = 0.001

const clampSlideIndex = (index, slideCount) =>
  Math.min(slideCount - 1, Math.max(0, index))

const getWaterSlideTimelineTime = (index) =>
  index === 0
    ? WATER_CARD_PHASE_START
    : WATER_CARD_PHASE_START +
      (index - 1) * WATER_CARD_STEP_DURATION +
      WATER_CARD_TRANSITION_DURATION +
      TIMELINE_NAVIGATION_EPSILON

const getCaseSlideTimelineTime = (index) =>
  index === 0
    ? CASE_01_TIMELINE_TIME
    : CASE_CARD_PHASE_START +
      (index - 1) * CASE_CARD_STEP_DURATION +
      CASE_CARD_TRANSITION_DURATION +
      TIMELINE_NAVIGATION_EPSILON

const lifestyleGalleryImages = [
  {
    src: '/images/case-camera/lifestyle-02.png',
  },
  {
    src: '/images/case-camera/lifestyle-01.png',
  },
  {
    src: '/images/case-camera/lifestyle-04.png',
  },
  {
    src: '/images/case-camera/lifestyle-campaign-extra.png',
  },
]

const caseSectionConfig = [
  {
    id: '01',
    theme: 'cream',
    variant: 'hero',
  },
  {
    id: '02',
    theme: 'mint',
    variant: 'angles',
  },
  {
    id: '03',
    theme: 'yellow',
    variant: 'features',
  },
  {
    id: '04',
    theme: 'peach',
    variant: 'lifestyle',
  },
  {
    id: '05',
    theme: 'orange',
    variant: 'gift',
  },
  {
    id: '06',
    theme: 'sage',
    variant: 'accessories',
  },
]

const translations = {
  zh: {
    accessibility: {
      section: '作品集介绍与儿童相机案例',
      primaryNavigation: '主导航',
      caseNavigation: '案例章节',
      switchLanguage: '切换为英文',
      cameraAlt: '暖色儿童产品场景中的黄色 CoolSnap 儿童相机',
    },
    nav: {
      home: '首页',
      portfolio: '作品集',
      about: '关于',
      contact: '联系',
    },
    hero: {
      badge: 'AI驱动视觉设计',
      contact: '一起合作',
      titleLines: [
        { text: '用 AI 视觉' },
        { accent: '打造', suffix: '儿童产品' },
        { text: '商业故事', tone: 'mint' },
      ],
      description:
        '为儿童相机、玩具与礼品品牌，创建从产品展示、电商视觉到社交媒体内容的完整商业视觉方案。',
      cta: '查看作品集',
      scroll: '向下滚动探索',
      features: [
        {
          id: 'commerce',
          title: '电商视觉',
          description: '提升产品吸引力并促进销售',
          icon: 'bag',
        },
        {
          id: 'campaign',
          title: '营销主视觉',
          description: '用故事建立连接并推动转化',
          icon: 'megaphone',
        },
        {
          id: 'social',
          title: '社交媒体素材',
          description: '为各平台打造吸睛内容',
          icon: 'social',
        },
      ],
      services: [
        { id: 'commerce', title: '电商视觉', description: '产品页面' },
        { id: 'campaign', title: '营销主视觉', description: '品牌活动' },
        {
          id: 'social',
          title: '社交媒体素材',
          description: '平台内容',
        },
      ],
    },
    caseStudy: {
      kicker: '案例 01',
      title: ['儿童相机', '静态视觉系统'],
      subtitle:
        'CoolSnap 是一个为儿童产品视觉作品集创建的 AI 概念产品。',
      description:
        '本项目重点不只是生成单张产品图，而是围绕同一个产品外观，建立稳定的视觉识别，并将其延展到国内电商活动图、海外 Amazon A+、生活方式广告图、产品包装概念和独立站页面设计中。',
      categories:
        '产品精修 / 电商视觉 / 生活方式营销 / 社交媒体素材 / AI 工作流',
      features: [
        { label: '安全材质', icon: 'shield' },
        { label: '简单易用', icon: 'smile' },
        { label: '趣味拍摄', icon: 'camera' },
      ],
      visualLabels: {
        angles: ['正面', '侧面', '背面'],
        specs: ['IPS 屏幕', '视频录制', '清晰照片'],
        lifestyle: ['捕捉', '小小冒险'],
        gift: ['礼品营销', '快乐，精心包装。'],
        accessories: ['柔软挂绳', '存储卡', 'USB 数据线'],
      },
      sections: [
        {
          title: '产品主视觉',
          headline: '为小小探索家而设计',
          description:
            '一个由 AI 从 0 到 1 创建的儿童相机概念品牌，并进一步延展为产品展示、使用场景、国内电商、Amazon A+ 和独立站页面的完整商业视觉系统。',
        },
        {
          title: '多角度展示',
          headline: '每个角度，清晰呈现',
          description:
            '清晰的多视图系统，让家庭一眼了解每一处贴心设计。',
        },
        {
          title: '多平台商业视觉',
          headline: '小相机，大可能',
          description: '适配不同平台的内容语言',
          note:
            '基于同一产品外观，分别输出电商主图、社媒种草封面与礼物场景 KV，展示 AI 视觉在商业平台中的落地能力。',
        },
        {
          title: '生活方式场景',
          headline: '为日常冒险而生',
          description:
            '温暖的生活方式视觉，让相机自然融入充满欢乐的探索时刻。',
          tags: ['旅行探索', '家庭时光', '日常携带', '创意时刻'],
          note:
            '覆盖旅行、家庭、日常携带与创意玩乐场景的生活方式视觉展示。',
          consistencyNote:
            '展示同一商品在不同使用场景中的强一致性',
        },
        {
          title: '亚马逊A+图',
          headline: '装下美好回忆的小礼物',
          description:
            '轻快的节日视觉，让相机更显特别、贴心，也更适合分享。',
        },
        {
          title: '配件布局',
          headline: '探索所需，一应俱全',
          description:
            '有序的配件展示，清楚传达完整且易于使用的创意套装。',
        },
      ],
    },
  },
  en: {
    accessibility: {
      section: 'Portfolio introduction and Kids Camera case study',
      primaryNavigation: 'Primary navigation',
      caseNavigation: 'Case study sections',
      switchLanguage: 'Switch to Simplified Chinese',
      cameraAlt:
        "Yellow CoolSnap children's camera in a warm product scene",
    },
    nav: {
      home: 'Home',
      portfolio: 'Portfolio',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      badge: 'AI-POWERED VISUAL DESIGN',
      contact: "Let's Work Together",
      titleLines: [
        { text: 'Playful Visual' },
        { accent: 'Stories', suffix: ' for' },
        { text: 'Kids Products', tone: 'mint' },
      ],
      description:
        'We craft joyful, engaging and conversion-driven visuals that help children’s brands stand out and grow.',
      cta: 'View Portfolio',
      scroll: 'Scroll to discover',
      features: [
        {
          id: 'commerce',
          title: 'E-commerce Visuals',
          description: 'Boost product appeal & drive sales',
          icon: 'bag',
        },
        {
          id: 'campaign',
          title: 'Campaign KV',
          description: 'Tell stories that connect & convert',
          icon: 'megaphone',
        },
        {
          id: 'social',
          title: 'Social Content',
          description: 'Scroll-stopping content for every platform',
          icon: 'social',
        },
      ],
      services: [
        {
          id: 'commerce',
          title: 'E-commerce Visuals',
          description: 'Product pages',
        },
        {
          id: 'campaign',
          title: 'Campaign Key Visuals',
          description: 'Brand campaigns',
        },
        {
          id: 'social',
          title: 'Social Media Assets',
          description: 'Platform content',
        },
      ],
    },
    caseStudy: {
      kicker: 'Case 01',
      title: ['Kids Camera', 'Static Visual System'],
      subtitle:
        "A complete AI-assisted visual package for a children's digital camera",
      description:
        'From product display to e-commerce visuals, lifestyle campaign images and short-form content assets.',
      categories:
        'Product Retouching / E-commerce Visuals / Lifestyle Campaign / Social Media Assets / AI Workflow',
      features: [
        { label: 'Safe Materials', icon: 'shield' },
        { label: 'Easy To Use', icon: 'smile' },
        { label: 'Fun To Capture', icon: 'camera' },
      ],
      visualLabels: {
        angles: ['Front', 'Side', 'Back'],
        specs: ['IPS Screen', 'Video Recording', 'Clear Photos'],
        lifestyle: ['CAPTURE', 'Little Adventures'],
        gift: ['GIFT CAMPAIGN', 'Joy, wrapped up.'],
        accessories: ['Soft Strap', 'Memory Card', 'USB Cable'],
      },
      sections: [
        {
          title: 'Product Hero',
          headline: 'Designed for Little Explorers',
          description:
            "An AI-created children's camera concept brand built from zero to one, then extended into a complete commercial visual system spanning product presentation, usage scenarios, domestic e-commerce, Amazon A+, and standalone website pages.",
        },
        {
          title: 'Multi-angle Display',
          headline: 'Every Angle, Clearly Presented',
          description:
            'A clean multi-view system helps families understand every thoughtful detail at a glance.',
        },
        {
          title: 'Feature Breakdown',
          headline: 'Small Camera, Big Possibilities',
          description:
            'Friendly feature storytelling turns technical details into simple, parent-ready benefits.',
          note:
            'A campaign visual system spanning product launch, social content and gifting scenarios.',
        },
        {
          title: 'Lifestyle Scene',
          headline: 'Made for Everyday Adventures',
          description:
            'Warm lifestyle art direction places the camera inside joyful moments of play and discovery.',
          tags: [
            'Travel Adventures',
            'Family Moments',
            'Daily Carry',
            'Creative Time',
          ],
          note:
            'A lifestyle campaign board covering travel, family, daily carry and creative play scenarios.',
          consistencyNote:
            'This module highlights the strong visual consistency of one product across different usage scenarios.',
        },
        {
          title: 'Gift Campaign',
          headline: 'A Little Gift of Big Memories',
          description:
            'A cheerful seasonal campaign makes the camera feel special, thoughtful and ready to share.',
        },
        {
          title: 'Accessory Layout',
          headline: 'Everything They Need to Explore',
          description:
            'An organized accessory layout communicates a complete, easy-to-use creative kit.',
        },
      ],
    },
  },
}

function HeroFeatureIcon({ type }) {
  if (type === 'bag') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5.5 8.5h13l1 12h-15l1-12Z" />
        <path d="M9 9V6.7a3 3 0 0 1 6 0V9" />
      </svg>
    )
  }

  if (type === 'megaphone') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 11v3a2 2 0 0 0 2 2h2l7 4V5L8 9H6a2 2 0 0 0-2 2Z" />
        <path d="m8 16 1 4M18 9c1.3 1.4 1.3 3.6 0 5" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="6" y="3" width="12" height="18" rx="3" />
      <path d="M10 7h4M10 17h2" />
      <path d="m15.5 11.2.8 1.5 1.7.3-1.2 1.2.3 1.7-1.6-.8-1.5.8.3-1.7-1.2-1.2 1.7-.3.7-1.5Z" />
    </svg>
  )
}

function FeatureIcon({ type }) {
  if (type === 'shield') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 19 6v5c0 4.6-2.8 8-7 10-4.2-2-7-5.4-7-10V6l7-3Z" />
        <path d="m9.5 12 1.7 1.7 3.6-4" />
      </svg>
    )
  }

  if (type === 'smile') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M9 10h.01M15 10h.01M9 14c1.7 1.5 4.3 1.5 6 0" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 8h3l1.2-2h5.6L16 8h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" />
      <circle cx="12" cy="13" r="3.2" />
    </svg>
  )
}

function ArrowIcon({ direction }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={direction === 'left' ? 'arrow-left' : undefined}
    >
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  )
}

function CaseControls({
  activeIndex,
  className,
  language,
  onSelectSlide,
}) {
  const previousLabel = language === 'zh' ? '上一页' : 'Previous slide'
  const nextLabel = language === 'zh' ? '下一页' : 'Next slide'

  return (
    <div className={`camera-controls${className ? ` ${className}` : ''}`}>
      <div className="arrow-buttons">
        <button
          className="arrow-button arrow-button-muted"
          type="button"
          aria-label={previousLabel}
          disabled={activeIndex === 0}
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            onSelectSlide((currentIndex) => currentIndex - 1)
          }}
        >
          <ArrowIcon direction="left" />
        </button>
        <button
          className="arrow-button arrow-button-active"
          type="button"
          aria-label={nextLabel}
          disabled={activeIndex === caseSectionConfig.length - 1}
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            onSelectSlide((currentIndex) => currentIndex + 1)
          }}
        >
          <ArrowIcon direction="right" />
        </button>
      </div>
      <div className="pagination-dots" aria-label={nextLabel}>
        {caseSectionConfig.map((section, dotIndex) => (
          <button
            className={dotIndex === activeIndex ? 'is-current' : undefined}
            type="button"
            aria-label={`${dotIndex + 1} / ${caseSectionConfig.length}`}
            aria-current={dotIndex === activeIndex ? 'step' : undefined}
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              onSelectSlide(dotIndex)
            }}
            key={section.id}
          />
        ))}
      </div>
    </div>
  )
}

function LongCasePreview({ language, onOpen }) {
  const previewRef = useRef(null)
  const imageRef = useRef(null)

  useLayoutEffect(() => {
    const preview = previewRef.current
    const image = imageRef.current

    if (!preview || !image) {
      return undefined
    }

    const updateDistance = () => {
      const maximumDistance = Math.max(
        0,
        image.getBoundingClientRect().height - preview.clientHeight,
      )

      preview.style.setProperty(
        '--long-preview-distance',
        `${Math.round(maximumDistance * 0.72)}px`,
      )
    }

    const resizeObserver = new ResizeObserver(updateDistance)
    resizeObserver.observe(preview)
    resizeObserver.observe(image)
    image.addEventListener('load', updateDistance)
    updateDistance()

    return () => {
      resizeObserver.disconnect()
      image.removeEventListener('load', updateDistance)
    }
  }, [])

  return (
    <figure className="long-case-preview" ref={previewRef}>
      <img
        ref={imageRef}
        src="/images/case-camera/01-product-hero-long.png"
        alt="CoolSnap children's camera full e-commerce page preview"
        draggable="false"
      />
      <span className="long-case-preview-fade" aria-hidden="true" />
      <button
        className="long-case-preview-label"
        type="button"
        onClick={onOpen}
      >
        {language === 'zh' ? '查看完整详情页' : 'Full E-commerce Page'}
      </button>
    </figure>
  )
}

function LongCaseModal({ language, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  const title =
    language === 'zh' ? '完整电商长图' : 'Full E-commerce Page'
  const closeLabel =
    language === 'zh' ? '关闭完整电商长图' : 'Close full e-commerce page'

  return createPortal(
    <div
      className="long-case-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <section
        className="long-case-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="long-case-modal-title"
      >
        <header className="long-case-modal-header">
          <div>
            <span>CoolSnap Case 01</span>
            <h2 id="long-case-modal-title">{title}</h2>
          </div>
          <button
            className="long-case-modal-close"
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            ref={closeButtonRef}
          >
            <span aria-hidden="true">×</span>
          </button>
        </header>
        <div className="long-case-modal-scroll">
          <img
            src="/images/case-camera/01-product-hero-long.png"
            alt={title}
            draggable="false"
          />
        </div>
      </section>
    </div>,
    document.body,
  )
}

function LifestyleGallery({ language, onOpen }) {
  const viewLabel = language === 'zh' ? '点击查看大图' : 'View Image'

  return (
    <figure className="lifestyle-board lifestyle-editorial-board lifestyle-gallery">
      {lifestyleGalleryImages.map((image, index) => (
        <button
          className="lifestyle-gallery-item"
          type="button"
          aria-label={`${viewLabel} ${index + 1}`}
          onClick={() => onOpen(index)}
          key={image.src}
        >
          <img
            src={image.src}
            alt={`${viewLabel} ${index + 1}`}
            draggable="false"
          />
          <span className="lifestyle-gallery-overlay" aria-hidden="true">
            {viewLabel}
          </span>
        </button>
      ))}
    </figure>
  )
}

function LifestyleGalleryModal({
  initialIndex,
  language,
  onClose,
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [zoom, setZoom] = useState(1)
  const closeButtonRef = useRef(null)
  const imageShellRef = useRef(null)
  const image = lifestyleGalleryImages[currentIndex]
  const labels =
    language === 'zh'
      ? {
          title: '生活方式场景大图',
          close: '关闭大图查看器',
          previous: '上一张',
          next: '下一张',
          zoomOut: '缩小图片',
          resetZoom: '恢复原始大小',
          zoomIn: '放大图片',
        }
      : {
          title: 'Lifestyle Image',
          close: 'Close image viewer',
          previous: 'Previous image',
          next: 'Next image',
          zoomOut: 'Zoom out',
          resetZoom: 'Reset zoom',
          zoomIn: 'Zoom in',
        }

  const showPrevious = () => {
    setZoom(1)
    setCurrentIndex(
      (current) =>
        (current - 1 + lifestyleGalleryImages.length) %
        lifestyleGalleryImages.length,
    )
  }

  const showNext = () => {
    setZoom(1)
    setCurrentIndex(
      (current) => (current + 1) % lifestyleGalleryImages.length,
    )
  }

  const zoomOut = () => {
    setZoom((current) => Math.max(1, current - 0.25))
  }

  const zoomIn = () => {
    setZoom((current) => Math.min(3, current + 0.25))
  }

  useEffect(() => {
    const imageShell = imageShellRef.current

    if (!imageShell) {
      return undefined
    }

    const updateScrollPosition = window.setTimeout(() => {
      if (zoom === 1) {
        imageShell.scrollTo({ top: 0, left: 0 })
        return
      }

      imageShell.scrollTo({
        top: (imageShell.scrollHeight - imageShell.clientHeight) / 2,
        left: (imageShell.scrollWidth - imageShell.clientWidth) / 2,
      })
    }, 400)

    return () => window.clearTimeout(updateScrollPosition)
  }, [currentIndex, zoom])

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        showNext()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        showPrevious()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  return createPortal(
    <div
      className="lifestyle-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <section
        className="lifestyle-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lifestyle-modal-title"
      >
        <h2 id="lifestyle-modal-title" className="lifestyle-modal-title">
          {labels.title}
        </h2>
        <button
          className="lifestyle-modal-close"
          type="button"
          aria-label={labels.close}
          onClick={onClose}
          ref={closeButtonRef}
        >
          <span aria-hidden="true">×</span>
        </button>

        <div
          className={`lifestyle-modal-image-shell${zoom > 1 ? ' is-zoomed' : ''}`}
          ref={imageShellRef}
        >
          <div
            className="lifestyle-modal-zoom-canvas"
            style={{
              width: `${zoom * 100}%`,
              height: `${zoom * 100}%`,
            }}
          >
            <img
              src={image.src}
              alt={`${labels.title} ${currentIndex + 1}`}
              draggable="false"
            />
          </div>
        </div>

        <button
          className="lifestyle-modal-arrow lifestyle-modal-arrow-previous"
          type="button"
          aria-label={labels.previous}
          onClick={showPrevious}
        >
          <ArrowIcon direction="left" />
        </button>
        <button
          className="lifestyle-modal-arrow lifestyle-modal-arrow-next"
          type="button"
          aria-label={labels.next}
          onClick={showNext}
        >
          <ArrowIcon direction="right" />
        </button>

        <p className="lifestyle-modal-counter" aria-live="polite">
          {currentIndex + 1} / {lifestyleGalleryImages.length}
        </p>

        <div className="lifestyle-modal-zoom-controls">
          <button
            type="button"
            aria-label={labels.zoomOut}
            disabled={zoom === 1}
            onClick={zoomOut}
          >
            <span aria-hidden="true">−</span>
          </button>
          <button
            className="lifestyle-modal-zoom-level"
            type="button"
            aria-label={labels.resetZoom}
            disabled={zoom === 1}
            onClick={() => setZoom(1)}
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            aria-label={labels.zoomIn}
            disabled={zoom === 3}
            onClick={zoomIn}
          >
            <span aria-hidden="true">+</span>
          </button>
        </div>
      </section>
    </div>,
    document.body,
  )
}

function CaseCardVisual({
  cameraAlt,
  language,
  onOpenLongCase,
  variant,
}) {
  if (variant === 'angles') {
    return (
      <div className="case-card-visual visual-angles">
        <img
          className="angles-hero-image"
              src="/images/case-camera/camera-multi-angle-hero.png"
          alt=""
          draggable="false"
        />
      </div>
    )
  }

  if (variant === 'gift') {
    return (
      <div className="case-card-visual visual-gift">
        <LongCasePreview language={language} onOpen={onOpenLongCase} />
      </div>
    )
  }

  if (variant === 'accessories') {
    return (
      <div className="case-card-visual visual-accessories">
        <figure className="accessories-board">
          <img
            src="/images/case-camera/gift-packaging-system.jpg"
            alt="CoolSnap Gift Packaging System"
            draggable="false"
          />
        </figure>
      </div>
    )
  }

  return (
    <div className="case-card-visual camera-product">
      <div className="camera-glow" />
      <img
        src="/images/case-camera/camera-concept-hero.png"
        alt={cameraAlt}
        draggable="false"
      />
    </div>
  )
}

function CaseCard({
  activeIndex,
  cameraAlt,
  card,
  cardRef,
  featureLabels,
  index,
  language,
  onOpenLongCase,
  onOpenLifestyleImage,
  onSelectSlide,
}) {
  const isEditorial =
    card.variant === 'features' || card.variant === 'lifestyle'
  const editorialContent =
    card.variant === 'features'
      ? {
          editorialClassName: 'campaign-editorial',
          boardClassName: 'campaign-editorial-board',
          image: '/images/case-camera/campaign-visuals-board.jpg',
          tags: null,
          note: card.note,
        }
      : {
          editorialClassName: 'lifestyle-campaign-editorial',
          boardClassName: 'lifestyle-editorial-board',
          image: '/images/case-camera/lifestyle-campaign-board.jpg',
          tags: card.tags,
          note: card.note,
        }

  return (
    <article
      className={`case-card case-card-${card.theme} case-card-${card.variant}${
        index === activeIndex ? ' is-active' : ''
      }`}
      ref={cardRef}
      aria-hidden={index !== activeIndex}
      inert={index !== activeIndex}
    >
      <header className="camera-card-header">
        <div className="slide-chip">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m12 3 2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L12 3Z" />
          </svg>
          <strong>{card.id}</strong>
          <span>/ 06</span>
        </div>

        <div className="feature-list">
          {featureLabels.map((feature) => (
            <div className="feature-item" key={feature.icon}>
              <span className="feature-icon">
                <FeatureIcon type={feature.icon} />
              </span>
              <span>{feature.label}</span>
            </div>
          ))}
        </div>
      </header>

      {isEditorial ? (
        <div
          className={`lifestyle-editorial ${editorialContent.editorialClassName}`}
        >
          {card.variant === 'lifestyle' ? (
            <LifestyleGallery
              language={language}
              onOpen={onOpenLifestyleImage}
            />
          ) : (
            <figure
              className={`lifestyle-board ${editorialContent.boardClassName}`}
            >
              <img
                src={editorialContent.image}
                alt={`${card.title} - ${card.headline}`}
                draggable="false"
              />
            </figure>
          )}

          <div className="lifestyle-info">
            <div className="lifestyle-info-copy">
              <p className="case-card-section-label">
                {card.id} / {card.title}
              </p>
              <h2>{card.headline}</h2>
              <p className="lifestyle-description">{card.description}</p>

              {editorialContent.tags ? (
                <div className="lifestyle-tags" aria-label={card.title}>
                  {editorialContent.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              ) : null}

              <p className="lifestyle-note">{editorialContent.note}</p>
              {card.consistencyNote ? (
                <p className="lifestyle-consistency">
                  {card.consistencyNote}
                </p>
              ) : null}
            </div>

            <CaseControls
              activeIndex={activeIndex}
              className="lifestyle-controls"
              language={language}
              onSelectSlide={onSelectSlide}
            />
          </div>
        </div>
      ) : (
        <>
          <CaseCardVisual
            cameraAlt={cameraAlt}
            language={language}
            onOpenLongCase={onOpenLongCase}
            variant={card.variant}
          />

          <footer className="camera-card-footer">
            <div className="camera-card-copy">
              <p className="case-card-section-label">
                {card.id} / {card.title}
              </p>
              <h2>{card.headline}</h2>
              <p>{card.description}</p>
            </div>

            <CaseControls
              activeIndex={activeIndex}
              language={language}
              onSelectSlide={onSelectSlide}
            />
          </footer>
        </>
      )}
    </article>
  )
}

function HeroTitle({ language, lines }) {
  return (
    <h1 className={`hero-title hero-title-${language}`}>
      {lines.map((line, index) => (
        <span
          className={line.tone === 'mint' ? 'hero-title-mint' : undefined}
          key={`${line.text || line.accent}-${index}`}
        >
          {line.accent ? (
            <>
              <em>{line.accent}</em>
              {line.suffix}
            </>
          ) : (
            line.text
          )}
        </span>
      ))}
    </h1>
  )
}

function PortfolioTransitionSection() {
  const [language, setLanguage] = useState('zh')
  const [isLongCaseOpen, setIsLongCaseOpen] = useState(false)
  const [lifestyleGalleryIndex, setLifestyleGalleryIndex] = useState(null)
  const [caseActiveIndex, setCaseActiveIndex] = useState(0)
  const [waterActiveIndex, setWaterActiveIndex] = useState(0)
  const [isContactOpen, setIsContactOpen] = useState(false)
  const copy = translations[language]
  const caseSections = caseSectionConfig.map((section, index) => ({
    ...section,
    ...copy.caseStudy.sections[index],
  }))
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const heroLayerRef = useRef(null)
  const heroBackgroundRef = useRef(null)
  const heroContentRef = useRef(null)
  const caseLayerRef = useRef(null)
  const sidebarRef = useRef(null)
  const stackRef = useRef(null)
  const cardRefs = useRef([])
  const waterLayerRef = useRef(null)
  const waterIntroRef = useRef(null)
  const waterIndexRef = useRef(null)
  const waterShowcaseRef = useRef(null)
  const waterCardRefs = useRef([])
  const aboutLayerRef = useRef(null)
  const aboutContentRef = useRef(null)
  const transitionTimelineRef = useRef(null)
  const isProgrammaticNavigationRef = useRef(false)
  const navigationReleaseFrameRef = useRef(null)
  const navigationScrollBehaviorRef = useRef(null)
  const caseActiveIndexRef = useRef(0)
  const waterActiveIndexRef = useRef(0)

  const updateCaseActiveIndex = useCallback((nextIndex) => {
    caseActiveIndexRef.current = nextIndex
    setCaseActiveIndex((currentIndex) =>
      currentIndex === nextIndex ? currentIndex : nextIndex,
    )
  }, [])

  const updateWaterActiveIndex = useCallback((nextIndex) => {
    waterActiveIndexRef.current = nextIndex
    setWaterActiveIndex((currentIndex) =>
      currentIndex === nextIndex ? currentIndex : nextIndex,
    )
  }, [])

  const handlePortfolioClick = (event) => {
    event.preventDefault()

    const timeline = transitionTimelineRef.current
    const scrollTrigger = timeline?.scrollTrigger

    if (timeline && scrollTrigger) {
      const targetProgress = CASE_01_TIMELINE_TIME / timeline.duration()
      const targetScroll =
        scrollTrigger.start +
        (scrollTrigger.end - scrollTrigger.start) * targetProgress

      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      })
      return
    }

    document.getElementById('case-01')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  const handleAboutClick = (event) => {
    event.preventDefault()

    const timeline = transitionTimelineRef.current
    const scrollTrigger = timeline?.scrollTrigger
    const html = document.documentElement

    if (navigationScrollBehaviorRef.current === null) {
      navigationScrollBehaviorRef.current = html.style.scrollBehavior
    }
    html.style.scrollBehavior = 'auto'

    if (timeline && scrollTrigger) {
      const targetTime =
        ABOUT_TRANSITION_START +
        ABOUT_TRANSITION_DURATION +
        TIMELINE_NAVIGATION_EPSILON
      const targetProgress = targetTime / timeline.duration()
      const targetScroll =
        scrollTrigger.start +
        (scrollTrigger.end - scrollTrigger.start) * targetProgress

      isProgrammaticNavigationRef.current = true
      updateCaseActiveIndex(CASE_SLIDE_COUNT - 1)
      updateWaterActiveIndex(WATER_SLIDE_COUNT - 1)

      if (navigationReleaseFrameRef.current !== null) {
        window.cancelAnimationFrame(navigationReleaseFrameRef.current)
      }

      scrollTrigger.scroll(targetScroll)
      scrollTrigger.update()
      timeline.time(targetTime, false)

      navigationReleaseFrameRef.current = window.requestAnimationFrame(() => {
        navigationReleaseFrameRef.current = window.requestAnimationFrame(() => {
          html.style.scrollBehavior =
            navigationScrollBehaviorRef.current ?? ''
          navigationScrollBehaviorRef.current = null
          isProgrammaticNavigationRef.current = false
          navigationReleaseFrameRef.current = null
        })
      })
      return
    }

    document.getElementById('about')?.scrollIntoView({
      behavior: 'auto',
      block: 'start',
    })

    window.requestAnimationFrame(() => {
      html.style.scrollBehavior =
        navigationScrollBehaviorRef.current ?? ''
      navigationScrollBehaviorRef.current = null
    })
  }

  const handleContactClick = (event) => {
    handleAboutClick(event)
    setIsContactOpen(true)
  }

  const goToTimelineSlide = useCallback(({
    getTimelineTime,
    nextIndex,
    setActiveIndex,
    slideCount,
    syncRelatedState,
  }) => {
    const timeline = transitionTimelineRef.current
    const scrollTrigger = timeline?.scrollTrigger
    const safeIndex = clampSlideIndex(nextIndex, slideCount)

    setActiveIndex(safeIndex)
    syncRelatedState?.()

    if (!timeline || !scrollTrigger) {
      return
    }

    isProgrammaticNavigationRef.current = true
    if (navigationReleaseFrameRef.current !== null) {
      window.cancelAnimationFrame(navigationReleaseFrameRef.current)
    }

    const targetTime = getTimelineTime(safeIndex)
    const targetProgress = targetTime / timeline.duration()
    const targetScroll =
      scrollTrigger.start +
      (scrollTrigger.end - scrollTrigger.start) * targetProgress

    scrollTrigger.scroll(targetScroll)
    scrollTrigger.update()
    timeline.time(targetTime, false)

    navigationReleaseFrameRef.current = window.requestAnimationFrame(() => {
      navigationReleaseFrameRef.current = window.requestAnimationFrame(() => {
        isProgrammaticNavigationRef.current = false
        navigationReleaseFrameRef.current = null
      })
    })
  }, [])

  const handleWaterSlideSelect = useCallback((nextIndex) => {
    const resolvedIndex =
      typeof nextIndex === 'function'
        ? nextIndex(waterActiveIndexRef.current)
        : nextIndex

    goToTimelineSlide({
      getTimelineTime: getWaterSlideTimelineTime,
      nextIndex: resolvedIndex,
      setActiveIndex: updateWaterActiveIndex,
      slideCount: WATER_SLIDE_COUNT,
      syncRelatedState: () =>
        updateCaseActiveIndex(CASE_SLIDE_COUNT - 1),
    })
  }, [goToTimelineSlide, updateCaseActiveIndex, updateWaterActiveIndex])

  const handleCaseSlideSelect = useCallback((nextIndex) => {
    const resolvedIndex =
      typeof nextIndex === 'function'
        ? nextIndex(caseActiveIndexRef.current)
        : nextIndex

    goToTimelineSlide({
      getTimelineTime: getCaseSlideTimelineTime,
      nextIndex: resolvedIndex,
      setActiveIndex: updateCaseActiveIndex,
      slideCount: CASE_SLIDE_COUNT,
      syncRelatedState: () => updateWaterActiveIndex(0),
    })
  }, [goToTimelineSlide, updateCaseActiveIndex, updateWaterActiveIndex])

  useLayoutEffect(() => {
    if (window.matchMedia('(max-width: 767px)').matches) {
      return undefined
    }

    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      const cards = cardRefs.current.filter(Boolean)
      const waterCards = waterCardRefs.current.filter(Boolean)
      const showcaseWidth =
        stackRef.current?.clientWidth || window.innerWidth
      const waterShowcaseWidth =
        waterShowcaseRef.current?.clientWidth || window.innerWidth
      const stackSpread = Math.min(
        1,
        Math.max(0.42, showcaseWidth / 1100),
      )
      const waterStackSpread = Math.min(
        1,
        Math.max(0.5, waterShowcaseWidth / 1000),
      )
      const compactWaterStack = window.matchMedia(
        '(max-width: 900px)',
      ).matches
      const phaseDuration = CASE_CARD_PHASE_START
      const cardStepDuration = CASE_CARD_STEP_DURATION
      const cardTransitionDuration = CASE_CARD_TRANSITION_DURATION
      const cardApproachDuration = 0.24
      const cardSettleDuration =
        cardTransitionDuration - cardApproachDuration
      const case02TransitionStart = 6.35
      const case02TransitionDuration = 0.9
      const cardFilter = (blur) =>
        blur <= 0 ? 'none' : `blur(${blur}px)`

      const activeCardState = {
        x: 0,
        y: 0,
        z: 0,
        scale: 1,
        opacity: 1,
        blur: 0,
        rotateY: 0,
        zIndex: 70,
      }

      const stackSlots = reducedMotion
        ? [
            { x: 52, y: 10, scale: 0.94, opacity: 0.7, blur: 0.8 },
            { x: 88, y: 18, scale: 0.88, opacity: 0.5, blur: 1.4 },
            { x: 122, y: 26, scale: 0.82, opacity: 0.32, blur: 2 },
          ]
        : [
            {
              x: 130 * stackSpread,
              y: 24,
              scale: 0.91,
              opacity: 0.72,
              blur: 1.4,
            },
            {
              x: 230 * stackSpread,
              y: 44,
              scale: 0.83,
              opacity: 0.52,
              blur: 3,
            },
            {
              x: 320 * stackSpread,
              y: 64,
              scale: 0.75,
              opacity: 0.34,
              blur: 5,
            },
          ]

      const stackedCardState = (stackDepth) => {
        const visibleSlot = stackSlots[
          Math.min(stackDepth - 1, stackSlots.length - 1)
        ]
        const overflowDepth = Math.max(0, stackDepth - stackSlots.length)

        return {
          x:
            visibleSlot.x +
            overflowDepth * (reducedMotion ? 18 : 42 * stackSpread),
          y: visibleSlot.y + overflowDepth * (reducedMotion ? 5 : 12),
          z: reducedMotion ? 0 : -36 - stackDepth * 42,
          scale: Math.max(
            reducedMotion ? 0.74 : 0.64,
            visibleSlot.scale - overflowDepth * 0.055,
          ),
          opacity: Math.max(
            reducedMotion ? 0.16 : 0.12,
            visibleSlot.opacity - overflowDepth * 0.11,
          ),
          blur: visibleSlot.blur + overflowDepth * (reducedMotion ? 0.5 : 1.2),
          rotateY: reducedMotion ? 0 : Math.min(10, 3 + stackDepth * 1.5),
          zIndex: 56 - stackDepth,
        }
      }

      const leavingCardState = {
        x: reducedMotion ? -36 : -90,
        y: reducedMotion ? 8 : 24,
        z: reducedMotion ? 0 : -38,
        scale: reducedMotion ? 0.98 : 0.92,
        opacity: reducedMotion ? 0.78 : 0.72,
        blur: reducedMotion ? 1 : 2,
        rotateY: reducedMotion ? 0 : -6,
      }

      const recycledCardState = (cardIndex) =>
        stackedCardState(cardIndex + 1)

      const enteringCardState = {
        x: reducedMotion ? 24 : 60,
        y: reducedMotion ? 6 : 16,
        z: reducedMotion ? 0 : -34,
        scale: reducedMotion ? 0.97 : 0.94,
        opacity: reducedMotion ? 0.86 : 0.8,
        blur: reducedMotion ? 1 : 2,
        rotateY: reducedMotion ? 0 : 3,
      }

      const waterStackSlots = compactWaterStack
        ? [
            { x: 10, y: 5, scale: 0.985, opacity: 0.72, blur: 0.6 },
            { x: 18, y: 9, scale: 0.97, opacity: 0.5, blur: 1.1 },
            { x: 26, y: 13, scale: 0.955, opacity: 0.3, blur: 1.7 },
          ]
        : [
            {
              x: 48 * waterStackSpread,
              y: 18,
              scale: 0.95,
              opacity: 0.72,
              blur: 1.2,
            },
            {
              x: 78 * waterStackSpread,
              y: 34,
              scale: 0.9,
              opacity: 0.5,
              blur: 2.4,
            },
            {
              x: 106 * waterStackSpread,
              y: 50,
              scale: 0.85,
              opacity: 0.3,
              blur: 4,
            },
          ]

      const waterStackedCardState = (stackDepth) => {
        const visibleSlot =
          waterStackSlots[
            Math.min(stackDepth - 1, waterStackSlots.length - 1)
          ]
        const overflowDepth = Math.max(
          0,
          stackDepth - waterStackSlots.length,
        )

        return {
          x:
            visibleSlot.x +
            overflowDepth *
              (compactWaterStack ? 7 : 24 * waterStackSpread),
          y:
            visibleSlot.y +
            overflowDepth * (compactWaterStack ? 4 : 9),
          z: reducedMotion ? 0 : -34 - stackDepth * 38,
          scale: Math.max(
            compactWaterStack ? 0.9 : 0.72,
            visibleSlot.scale - overflowDepth * 0.045,
          ),
          opacity: Math.max(
            reducedMotion ? 0.16 : 0.1,
            visibleSlot.opacity - overflowDepth * 0.1,
          ),
          blur:
            visibleSlot.blur +
            overflowDepth * (reducedMotion ? 0.45 : 1),
          rotateY: reducedMotion
            ? 0
            : Math.min(8, 2 + stackDepth * 1.25),
          zIndex: 46 - stackDepth,
        }
      }

      const waterLeavingCardState = {
        x: compactWaterStack ? -18 : -72,
        y: compactWaterStack ? 5 : 20,
        z: reducedMotion ? 0 : -34,
        scale: compactWaterStack ? 0.99 : 0.94,
        opacity: reducedMotion ? 0.8 : 0.7,
        blur: reducedMotion ? 0.8 : 1.8,
        rotateY: reducedMotion ? 0 : -5,
      }

      const waterEnteringCardState = {
        x: compactWaterStack ? 8 : 42,
        y: compactWaterStack ? 3 : 13,
        z: reducedMotion ? 0 : -30,
        scale: compactWaterStack ? 0.992 : 0.96,
        opacity: reducedMotion ? 0.88 : 0.82,
        blur: reducedMotion ? 0.8 : 1.6,
        rotateY: reducedMotion ? 0 : 2.5,
      }

      const initialStack = cards.map((_, index) =>
        index === 0 ? activeCardState : stackedCardState(index),
      )
      const waterInitialStack = waterCards.map((_, index) =>
        index === 0
          ? activeCardState
          : waterStackedCardState(index),
      )
      const rearCards = cards.slice(1)
      const transformOpacityElements = [
        heroLayerRef.current,
        heroBackgroundRef.current,
        caseLayerRef.current,
        waterLayerRef.current,
        aboutLayerRef.current,
      ]
      const filteredElements = [
        heroContentRef.current,
        sidebarRef.current,
        stackRef.current,
        waterIntroRef.current,
        waterIndexRef.current,
        waterShowcaseRef.current,
        aboutContentRef.current,
        ...cards,
        ...waterCards,
      ]

      const setWillChange = (active) => {
        gsap.set(transformOpacityElements, {
          willChange: active ? 'transform, opacity' : 'auto',
        })
        gsap.set(filteredElements, {
          willChange: active ? 'transform, opacity, filter' : 'auto',
        })
      }

      gsap.set(caseLayerRef.current, {
        opacity: 0,
        visibility: 'hidden',
      })
      gsap.set(waterLayerRef.current, {
        opacity: 0,
        visibility: 'hidden',
        pointerEvents: 'none',
      })
      gsap.set(aboutLayerRef.current, {
        opacity: 0,
        visibility: 'hidden',
        pointerEvents: 'none',
      })
      gsap.set(sidebarRef.current, {
        x: reducedMotion ? -28 : -120,
        autoAlpha: 0,
        filter: reducedMotion ? 'blur(2px)' : 'blur(8px)',
      })
      gsap.set([waterIntroRef.current, waterIndexRef.current], {
        x: reducedMotion ? -28 : -110,
        autoAlpha: 0,
        filter: reducedMotion ? 'blur(2px)' : 'blur(8px)',
      })
      gsap.set(waterShowcaseRef.current, {
        y: reducedMotion ? 20 : 64,
        scale: reducedMotion ? 0.98 : 0.93,
        autoAlpha: 0,
        filter: reducedMotion ? 'blur(3px)' : 'blur(11px)',
      })
      gsap.set(aboutContentRef.current, {
        y: reducedMotion ? 18 : 72,
        scale: reducedMotion ? 0.99 : 0.95,
        autoAlpha: 0,
        filter: reducedMotion ? 'blur(2px)' : 'blur(10px)',
      })

      waterCards.forEach((card, index) => {
        const state = waterInitialStack[index]
        gsap.set(card, {
          x: state.x,
          y: state.y,
          z: state.z,
          scale: state.scale,
          opacity: state.opacity,
          visibility: 'visible',
          filter: cardFilter(state.blur),
          rotateY: state.rotateY,
          zIndex: state.zIndex,
          transformPerspective: 1400,
          force3D: true,
        })
      })

      cards.forEach((card, index) => {
        const state = initialStack[index]
        gsap.set(card, {
          x: state.x,
          y: state.y,
          scale: state.scale,
          opacity: 0,
          visibility: 'hidden',
          filter: cardFilter(
            reducedMotion ? 2 : Math.max(9, state.blur),
          ),
          z: state.z,
          rotateY: state.rotateY,
          zIndex: state.zIndex,
          transformPerspective: 1400,
          force3D: true,
        })
      })

      gsap.set(cards[0], {
        y: reducedMotion ? 26 : 80,
        scale: reducedMotion ? 0.98 : 0.92,
        filter: reducedMotion ? 'blur(3px)' : 'blur(12px)',
      })

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: () => {
          if (isProgrammaticNavigationRef.current) {
            return
          }

          const time = timeline.time()
          const cardElapsed = Math.max(0, time - phaseDuration)
          const stepIndex = Math.floor(cardElapsed / cardStepDuration)
          const stepProgress =
            cardElapsed - stepIndex * cardStepDuration
          const completedStep =
            stepProgress >= cardTransitionDuration ? 1 : 0
          const nextIndex =
            time < phaseDuration
              ? 0
              : Math.min(cards.length - 1, stepIndex + completedStep)
          updateCaseActiveIndex(nextIndex)

          const waterCardElapsed = Math.max(
            0,
            time - WATER_CARD_PHASE_START,
          )
          const waterStepIndex = Math.floor(
            waterCardElapsed / WATER_CARD_STEP_DURATION,
          )
          const waterStepProgress =
            waterCardElapsed -
            waterStepIndex * WATER_CARD_STEP_DURATION
          const waterCompletedStep =
            waterStepProgress >= WATER_CARD_TRANSITION_DURATION ? 1 : 0
          const nextWaterIndex =
            time < WATER_CARD_PHASE_START
              ? 0
              : Math.min(
                  waterCards.length - 1,
                  waterStepIndex + waterCompletedStep,
                )

          updateWaterActiveIndex(nextWaterIndex)
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: `+=${PORTFOLIO_TIMELINE_DURATION * 100}%`,
          pin: true,
          scrub: reducedMotion ? 0.35 : 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onEnter: () => setWillChange(true),
          onEnterBack: () => setWillChange(true),
          onLeave: () => setWillChange(false),
          onLeaveBack: () => setWillChange(false),
        },
      })

      timeline
        .to(
          heroContentRef.current,
          {
            x: reducedMotion ? -36 : -160,
            autoAlpha: 0,
            filter: reducedMotion ? 'blur(2px)' : 'blur(8px)',
            duration: 0.405,
          },
          0,
        )
        .to(
          heroBackgroundRef.current,
          {
            scale: reducedMotion ? 1.01 : 1.045,
            duration: 0.675,
          },
          0.12,
        )
        .to(
          heroLayerRef.current,
          {
            autoAlpha: 0,
            scale: reducedMotion ? 0.99 : 0.96,
            duration: 0.675,
          },
          0.15,
        )
        .set(
          caseLayerRef.current,
          {
            visibility: 'visible',
            pointerEvents: 'auto',
            attr: { 'aria-hidden': 'false' },
          },
          0.15,
        )
        .to(
          caseLayerRef.current,
          { opacity: 1, duration: 0.525 },
          0.255,
        )
        .to(
          sidebarRef.current,
          {
            x: 0,
            autoAlpha: 1,
            filter: 'blur(0px)',
            duration: 0.51,
          },
          0.42,
        )
        .to(
          rearCards,
          {
            x: (index) => initialStack[index + 1].x,
            y: (index) => initialStack[index + 1].y,
            z: (index) => initialStack[index + 1].z,
            scale: (index) => initialStack[index + 1].scale,
            opacity: (index) => initialStack[index + 1].opacity,
            visibility: 'visible',
            filter: (index) =>
              cardFilter(initialStack[index + 1].blur),
            stagger: 0.09,
            duration: 0.48,
          },
          0.51,
        )
        .to(
          cards[0],
          {
            y: 0,
            scale: 1,
            opacity: 1,
            visibility: 'visible',
            filter: 'none',
            duration: 0.6,
          },
          0.585,
        )

      for (let frontIndex = 1; frontIndex < cards.length; frontIndex += 1) {
        const stepStart =
          phaseDuration + (frontIndex - 1) * cardStepDuration
        const layerSwitch = stepStart + cardApproachDuration
        const transitionEnd = stepStart + cardTransitionDuration
        const outgoingCard = cards[frontIndex - 1]
        const incomingCard = cards[frontIndex]
        const outgoingTarget = recycledCardState(frontIndex - 1)

        timeline
          .set(
            outgoingCard,
            {
              zIndex: activeCardState.zIndex,
              visibility: 'visible',
            },
            stepStart,
          )
          .set(
            incomingCard,
            {
              zIndex: 50,
              visibility: 'visible',
            },
            stepStart,
          )
          .to(
            outgoingCard,
            {
              x: leavingCardState.x,
              y: leavingCardState.y,
              z: leavingCardState.z,
              scale: leavingCardState.scale,
              opacity: leavingCardState.opacity,
              filter: cardFilter(leavingCardState.blur),
              rotateY: leavingCardState.rotateY,
              duration: cardApproachDuration,
            },
            stepStart,
          )
          .to(
            incomingCard,
            {
              x: enteringCardState.x,
              y: enteringCardState.y,
              z: enteringCardState.z,
              scale: enteringCardState.scale,
              opacity: enteringCardState.opacity,
              filter: cardFilter(enteringCardState.blur),
              rotateY: enteringCardState.rotateY,
              duration: cardApproachDuration,
            },
            stepStart,
          )
          .set(
            outgoingCard,
            { zIndex: outgoingTarget.zIndex },
            layerSwitch,
          )
          .set(
            incomingCard,
            { zIndex: activeCardState.zIndex },
            layerSwitch,
          )
          .to(
            outgoingCard,
            {
              x: outgoingTarget.x,
              y: outgoingTarget.y,
              z: outgoingTarget.z,
              scale: outgoingTarget.scale,
              opacity: outgoingTarget.opacity,
              filter: cardFilter(outgoingTarget.blur),
              rotateY: outgoingTarget.rotateY,
              duration: cardSettleDuration,
            },
            layerSwitch,
          )
          .to(
            incomingCard,
            {
              x: activeCardState.x,
              y: activeCardState.y,
              z: activeCardState.z,
              scale: activeCardState.scale,
              opacity: activeCardState.opacity,
              filter: cardFilter(activeCardState.blur),
              rotateY: activeCardState.rotateY,
              duration: cardSettleDuration,
            },
            layerSwitch,
          )
          .to(
            {},
            { duration: cardStepDuration - cardTransitionDuration },
            transitionEnd,
          )
      }

      timeline
        .set(
          waterLayerRef.current,
          {
            visibility: 'visible',
            pointerEvents: 'none',
            attr: { 'aria-hidden': 'false' },
          },
          case02TransitionStart,
        )
        .to(
          waterLayerRef.current,
          {
            opacity: 1,
            duration: case02TransitionDuration * 0.82,
          },
          case02TransitionStart,
        )
        .to(
          sidebarRef.current,
          {
            x: reducedMotion ? -28 : -110,
            autoAlpha: 0,
            filter: reducedMotion ? 'blur(2px)' : 'blur(7px)',
            duration: case02TransitionDuration * 0.62,
          },
          case02TransitionStart,
        )
        .to(
          stackRef.current,
          {
            y: reducedMotion ? 10 : 24,
            scale: reducedMotion ? 0.985 : 0.94,
            autoAlpha: 0,
            filter: reducedMotion ? 'blur(2px)' : 'blur(7px)',
            duration: case02TransitionDuration * 0.72,
          },
          case02TransitionStart + case02TransitionDuration * 0.05,
        )
        .to(
          caseLayerRef.current,
          {
            opacity: 0,
            duration: case02TransitionDuration * 0.72,
          },
          case02TransitionStart + case02TransitionDuration * 0.18,
        )
        .to(
          [waterIntroRef.current, waterIndexRef.current],
          {
            x: 0,
            autoAlpha: 1,
            filter: 'blur(0px)',
            stagger: 0.06,
            duration: case02TransitionDuration * 0.62,
          },
          case02TransitionStart + case02TransitionDuration * 0.2,
        )
        .to(
          waterShowcaseRef.current,
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            filter: 'blur(0px)',
            duration: case02TransitionDuration * 0.72,
          },
          case02TransitionStart + case02TransitionDuration * 0.16,
        )
        .set(
          caseLayerRef.current,
          {
            visibility: 'hidden',
            pointerEvents: 'none',
            attr: { 'aria-hidden': 'true' },
          },
          case02TransitionStart + case02TransitionDuration,
        )
        .set(
          waterLayerRef.current,
          { pointerEvents: 'auto' },
          case02TransitionStart + case02TransitionDuration * 0.55,
        )

      for (
        let frontIndex = 1;
        frontIndex < waterCards.length;
        frontIndex += 1
      ) {
        const stepStart =
          WATER_CARD_PHASE_START +
          (frontIndex - 1) * WATER_CARD_STEP_DURATION
        const layerSwitch = stepStart + cardApproachDuration
        const transitionEnd =
          stepStart + WATER_CARD_TRANSITION_DURATION
        const outgoingCard = waterCards[frontIndex - 1]
        const incomingCard = waterCards[frontIndex]
        const outgoingTarget = waterStackedCardState(frontIndex)

        timeline
          .set(
            outgoingCard,
            {
              zIndex: activeCardState.zIndex,
              visibility: 'visible',
            },
            stepStart,
          )
          .set(
            incomingCard,
            {
              zIndex: 50,
              visibility: 'visible',
            },
            stepStart,
          )
          .to(
            outgoingCard,
            {
              x: waterLeavingCardState.x,
              y: waterLeavingCardState.y,
              z: waterLeavingCardState.z,
              scale: waterLeavingCardState.scale,
              opacity: waterLeavingCardState.opacity,
              filter: cardFilter(waterLeavingCardState.blur),
              rotateY: waterLeavingCardState.rotateY,
              duration: cardApproachDuration,
            },
            stepStart,
          )
          .to(
            incomingCard,
            {
              x: waterEnteringCardState.x,
              y: waterEnteringCardState.y,
              z: waterEnteringCardState.z,
              scale: waterEnteringCardState.scale,
              opacity: waterEnteringCardState.opacity,
              filter: cardFilter(waterEnteringCardState.blur),
              rotateY: waterEnteringCardState.rotateY,
              duration: cardApproachDuration,
            },
            stepStart,
          )
          .set(
            outgoingCard,
            { zIndex: outgoingTarget.zIndex },
            layerSwitch,
          )
          .set(
            incomingCard,
            { zIndex: activeCardState.zIndex },
            layerSwitch,
          )
          .to(
            outgoingCard,
            {
              x: outgoingTarget.x,
              y: outgoingTarget.y,
              z: outgoingTarget.z,
              scale: outgoingTarget.scale,
              opacity: outgoingTarget.opacity,
              filter: cardFilter(outgoingTarget.blur),
              rotateY: outgoingTarget.rotateY,
              duration:
                WATER_CARD_TRANSITION_DURATION -
                cardApproachDuration,
            },
            layerSwitch,
          )
          .to(
            incomingCard,
            {
              x: activeCardState.x,
              y: activeCardState.y,
              z: activeCardState.z,
              scale: activeCardState.scale,
              opacity: activeCardState.opacity,
              filter: cardFilter(activeCardState.blur),
              rotateY: activeCardState.rotateY,
              duration:
                WATER_CARD_TRANSITION_DURATION -
                cardApproachDuration,
            },
            layerSwitch,
          )
          .to(
            {},
            {
              duration:
                WATER_CARD_STEP_DURATION -
                WATER_CARD_TRANSITION_DURATION,
            },
            transitionEnd,
          )
      }

      timeline
        .set(
          aboutLayerRef.current,
          {
            visibility: 'visible',
            pointerEvents: 'none',
            attr: { 'aria-hidden': 'false' },
          },
          ABOUT_TRANSITION_START,
        )
        .to(
          aboutLayerRef.current,
          {
            opacity: 1,
            duration: ABOUT_TRANSITION_DURATION * 0.82,
          },
          ABOUT_TRANSITION_START,
        )
        .to(
          [waterIntroRef.current, waterIndexRef.current],
          {
            x: reducedMotion ? -24 : -96,
            autoAlpha: 0,
            filter: reducedMotion ? 'blur(2px)' : 'blur(7px)',
            stagger: 0.035,
            duration: ABOUT_TRANSITION_DURATION * 0.58,
          },
          ABOUT_TRANSITION_START,
        )
        .to(
          waterShowcaseRef.current,
          {
            y: reducedMotion ? -10 : -34,
            scale: reducedMotion ? 0.985 : 0.94,
            autoAlpha: 0,
            filter: reducedMotion ? 'blur(2px)' : 'blur(8px)',
            duration: ABOUT_TRANSITION_DURATION * 0.72,
          },
          ABOUT_TRANSITION_START + ABOUT_TRANSITION_DURATION * 0.04,
        )
        .to(
          waterLayerRef.current,
          {
            opacity: 0,
            duration: ABOUT_TRANSITION_DURATION * 0.66,
          },
          ABOUT_TRANSITION_START + ABOUT_TRANSITION_DURATION * 0.2,
        )
        .to(
          aboutContentRef.current,
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            filter: 'blur(0px)',
            duration: ABOUT_TRANSITION_DURATION * 0.76,
          },
          ABOUT_TRANSITION_START + ABOUT_TRANSITION_DURATION * 0.16,
        )
        .set(
          waterLayerRef.current,
          {
            visibility: 'hidden',
            pointerEvents: 'none',
            attr: { 'aria-hidden': 'true' },
          },
          ABOUT_TRANSITION_START + ABOUT_TRANSITION_DURATION,
        )
        .set(
          aboutLayerRef.current,
          { pointerEvents: 'auto' },
          ABOUT_TRANSITION_START + ABOUT_TRANSITION_DURATION * 0.58,
        )
        .to({}, { duration: 0 }, PORTFOLIO_TIMELINE_DURATION)
      transitionTimelineRef.current = timeline
      updateCaseActiveIndex(0)
      updateWaterActiveIndex(0)
    }, sectionRef)

    return () => {
      if (navigationReleaseFrameRef.current !== null) {
        window.cancelAnimationFrame(navigationReleaseFrameRef.current)
        navigationReleaseFrameRef.current = null
      }
      if (navigationScrollBehaviorRef.current !== null) {
        document.documentElement.style.scrollBehavior =
          navigationScrollBehaviorRef.current
        navigationScrollBehaviorRef.current = null
      }
      isProgrammaticNavigationRef.current = false
      transitionTimelineRef.current = null
      context.revert()
    }
  }, [updateCaseActiveIndex, updateWaterActiveIndex])

  return (
    <>
      <section
        className="portfolio-transition"
        ref={sectionRef}
        aria-label={copy.accessibility.section}
        lang={language === 'zh' ? 'zh-CN' : 'en'}
      >
        <div className="transition-stage" ref={stageRef}>
          <div className="hero-layer" ref={heroLayerRef}>
          <div className="hero-background" ref={heroBackgroundRef}>
            <img
              src="/images/hero-party-scene.png"
              alt=""
              aria-hidden="true"
              draggable="false"
            />
          </div>
          <div className="hero-gradient" aria-hidden="true" />

          <div className="hero-shell">
            <header className="hero-header">
              <p className="hero-eyebrow hero-header-eyebrow">
                <span aria-hidden="true">✦</span>
                {copy.hero.badge}
              </p>

              <nav
                className="hero-nav"
                aria-label={copy.accessibility.primaryNavigation}
              >
                {['home', 'portfolio', 'about', 'contact'].map(
                  (itemKey, index) => (
                    <a
                      className={index === 0 ? 'is-active' : undefined}
                      href={`#${itemKey}`}
                      key={itemKey}
                      onClick={
                        itemKey === 'about'
                          ? handleAboutClick
                          : itemKey === 'contact'
                            ? handleContactClick
                            : undefined
                      }
                    >
                      {copy.nav[itemKey]}
                    </a>
                  ),
                )}
              </nav>

              <div className="hero-header-actions">
                <button
                  className="language-toggle"
                  type="button"
                  aria-label={copy.accessibility.switchLanguage}
                  aria-pressed={language === 'en'}
                  onClick={() =>
                    setLanguage((current) => (current === 'zh' ? 'en' : 'zh'))
                  }
                >
                  <span className={language === 'zh' ? 'is-active' : undefined}>
                    中
                  </span>
                  <span className="language-toggle-divider" aria-hidden="true">
                    /
                  </span>
                  <span className={language === 'en' ? 'is-active' : undefined}>
                    EN
                  </span>
                </button>

                <a
                  className="hero-contact"
                  href="#contact"
                  onClick={handleContactClick}
                >
                  <span>{copy.hero.contact}</span>
                  <span className="hero-contact-arrow" aria-hidden="true">
                    <ArrowIcon direction="right" />
                  </span>
                </a>
              </div>
            </header>

            <div className="hero-main" ref={heroContentRef}>
              <div className="hero-copy">
                <HeroTitle
                  language={language}
                  lines={copy.hero.titleLines}
                />

                <span className="hero-title-rule" aria-hidden="true" />

                <p className="hero-description">{copy.hero.description}</p>

                <div className="hero-actions">
                  <a
                    className="hero-button hero-button-primary"
                    href="#case-01"
                    onClick={handlePortfolioClick}
                  >
                    <span>{copy.hero.cta}</span>
                    <ArrowIcon direction="right" />
                  </a>
                </div>
              </div>

              <div className="hero-feature-grid">
                {copy.hero.features.map((feature) => (
                  <article className="hero-feature-card" key={feature.id}>
                    <span
                      className={`hero-feature-icon hero-feature-icon-${feature.icon}`}
                    >
                      <HeroFeatureIcon type={feature.icon} />
                    </span>
                    <span className="hero-feature-copy">
                      <strong>{feature.title}</strong>
                      <small>{feature.description}</small>
                    </span>
                  </article>
                ))}
              </div>

              <div className="hero-service-bar">
                {copy.hero.services.map((service) => (
                  <article className="hero-service-item" key={service.id}>
                    <strong>{service.title}</strong>
                    <small>{service.description}</small>
                  </article>
                ))}
              </div>

              <div className="hero-scroll-cue">
                <span className="hero-scroll-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 4v15M7 14l5 5 5-5" />
                  </svg>
                </span>
                <span>{copy.hero.scroll}</span>
              </div>
            </div>
          </div>
        </div>

        <section
          id="case-01"
          className="case-layer"
          ref={caseLayerRef}
          aria-hidden="true"
        >
          <div className="case-ambient case-ambient-one" />
          <div className="case-ambient case-ambient-two" />

          <button
            className="language-toggle case-language-toggle"
            type="button"
            aria-label={copy.accessibility.switchLanguage}
            aria-pressed={language === 'en'}
            onClick={() =>
              setLanguage((current) => (current === 'zh' ? 'en' : 'zh'))
            }
          >
            <span className={language === 'zh' ? 'is-active' : undefined}>
              中
            </span>
            <span className="language-toggle-divider" aria-hidden="true">
              /
            </span>
            <span className={language === 'en' ? 'is-active' : undefined}>
              EN
            </span>
          </button>

          <div className="case-layout">
            <aside className="case-sidebar" ref={sidebarRef}>
              <div className="case-intro">
                <p className="case-kicker">{copy.caseStudy.kicker}</p>
                <h1>
                  {copy.caseStudy.title[0]}
                  <span>{copy.caseStudy.title[1]}</span>
                </h1>
                <p className="case-subtitle">{copy.caseStudy.subtitle}</p>
                <p className="case-description">
                  {copy.caseStudy.description}
                </p>
                <span className="case-rule" />
                <p className="case-categories">{copy.caseStudy.categories}</p>
              </div>

              <nav
                className="case-index"
                aria-label={copy.accessibility.caseNavigation}
              >
                <ol>
                  {caseSections.map((section, index) => (
                    <li
                      className={
                        index === caseActiveIndex ? 'is-active' : undefined
                      }
                      key={section.id}
                      aria-current={
                        index === caseActiveIndex ? 'step' : undefined
                      }
                    >
                      <button
                        className="case-index-button"
                        type="button"
                        onClick={(event) => {
                          event.preventDefault()
                          event.stopPropagation()
                          handleCaseSlideSelect(index)
                        }}
                      >
                        <span className="index-dot" aria-hidden="true" />
                        <span className="index-number">{section.id}</span>
                        <span className="index-label">{section.title}</span>
                        <span className="index-ring" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="case-showcase" ref={stackRef}>
              {caseSections.map((card, index) => (
                <CaseCard
                  activeIndex={caseActiveIndex}
                  cameraAlt={copy.accessibility.cameraAlt}
                  card={card}
                  index={index}
                  key={card.id}
                  featureLabels={copy.caseStudy.features}
                  language={language}
                  onOpenLongCase={() => setIsLongCaseOpen(true)}
                  onOpenLifestyleImage={(imageIndex) =>
                    setLifestyleGalleryIndex(imageIndex)
                  }
                  onSelectSlide={handleCaseSlideSelect}
                  cardRef={(element) => {
                    cardRefs.current[index] = element
                  }}
                />
              ))}
            </div>
          </div>
          </section>
          <WaterBlasterCase
            activeIndex={waterActiveIndex}
            cardRefs={waterCardRefs}
            indexRef={waterIndexRef}
            introRef={waterIntroRef}
            language={language}
            layerRef={waterLayerRef}
            onSelectSlide={handleWaterSlideSelect}
            onToggleLanguage={() =>
              setLanguage((current) => (current === 'zh' ? 'en' : 'zh'))
            }
            showcaseRef={waterShowcaseRef}
          />
          <AboutMeSection
            contentRef={aboutContentRef}
            embedded
            isContactOpen={isContactOpen}
            language={language}
            onCloseContact={() => setIsContactOpen(false)}
            onOpenContact={() => setIsContactOpen(true)}
            onToggleLanguage={() =>
              setLanguage((current) => (current === 'zh' ? 'en' : 'zh'))
            }
            sectionRef={aboutLayerRef}
          />
        </div>
        {isLongCaseOpen ? (
          <LongCaseModal
            language={language}
            onClose={() => setIsLongCaseOpen(false)}
          />
        ) : null}
        {lifestyleGalleryIndex !== null ? (
          <LifestyleGalleryModal
            initialIndex={lifestyleGalleryIndex}
            language={language}
            onClose={() => setLifestyleGalleryIndex(null)}
          />
        ) : null}
      </section>
    </>
  )
}

export default PortfolioTransitionSection
