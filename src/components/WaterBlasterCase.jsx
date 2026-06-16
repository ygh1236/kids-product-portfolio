import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'

const waterBlasterSlides = [
  {
    id: '01',
    variant: 'hero',
    nav: {
      zh: '产品主视觉',
      en: 'Hero Visual',
    },
    title: {
      zh: '为夏日玩乐打造的水枪主视觉',
      en: 'Designed for Summer Splash Play',
    },
    description: {
      zh: '以清透水花、户外阳光和产品高光建立发布级主视觉，让概念水枪从第一眼就具备完整的夏日 Campaign 氛围。',
      en: 'A launch-ready hero direction built around crisp splashes, outdoor light and a clear product silhouette.',
    },
    image: '/images/water-blaster/hero-splash.png',
  },
  {
    id: '02',
    variant: 'product',
    nav: {
      zh: '白底产品图',
      en: 'Product Display',
    },
    title: {
      zh: '稳定产品识别与电商展示',
      en: 'Clean Product Display Assets',
    },
    description: {
      zh: '在纯白商品图与水花氛围图之间保持造型、配色和关键结构一致，为电商详情页建立可信赖的产品识别。',
      en: 'Consistent form, color and details across clean catalog imagery and expressive splash-background assets.',
    },
    items: [
      {
        label: 'White Background',
        image: '/images/water-blaster/product-white.png',
        alt: 'Sqiang toy water blaster white background product image',
        fit: 'contain',
      },
      {
        label: 'Splash Background',
        image: '/images/water-blaster/product-splash.png',
        alt: 'Sqiang toy water blaster splash background product image',
        fit: 'splash',
      },
    ],
  },
  {
    id: '03',
    variant: 'poster',
    nav: {
      zh: '横屏视频',
      en: 'E-commerce Video',
    },
    title: {
      zh: '轻剧情横版广告',
      en: 'High-impact Horizontal Campaign Video',
    },
    description: {
      zh: '一支以“远离屏幕，回到户外”为创意切入点的玩具水枪横屏广告片，突出产品的玩乐属性与亲子互动价值。',
      en: 'A bold horizontal campaign video direction balancing product focus, feature messaging and platform-ready impact.',
    },
    video: '/videos/water-blaster-desktop.mp4',
    poster: '/images/water-blaster/campaign-poster.png',
  },
  {
    id: '04',
    variant: 'tiktok',
    nav: {
      zh: 'TikTok 视频',
      en: 'TikTok Video',
    },
    title: {
      zh: '适合社媒投放的短视频内容',
      en: 'TikTok-ready Short Video',
    },
    description: {
      zh: '以快速开场、产品动作、功能特写和结尾 CTA 组织竖屏内容，让同一视觉资产自然进入短视频投放链路。',
      en: 'A vertical social sequence structured for fast hooks, product action, feature close-ups and a clear final CTA.',
    },
    video: '/videos/water-blaster-mobile.mp4',
    image: '/images/water-blaster/tiktok-cover.jpg',
    structureLabel: {
      zh: '竖屏内容结构',
      en: 'Vertical Content Structure',
    },
    steps: {
      zh: ['开场钩子', '产品动作', '功能特写', '结尾引导'],
      en: ['Hook', 'Product Action', 'Feature Close-up', 'Final CTA'],
    },
    formatTags: {
      zh: ['9:16', '15 秒', '静音'],
      en: ['9:16', '15 SEC', 'MUTED'],
    },
  },
  {
    id: '05',
    variant: 'motion',
    nav: {
      zh: '动态海报',
      en: 'Motion Poster',
    },
    title: {
      zh: '循环播放的动态产品海报',
      en: 'Loop Motion Poster',
    },
    description: {
      zh: '将漂浮产品、水波和循环水花组合成轻量动态海报，适合社媒封面、站内焦点位和短时广告展示。',
      en: 'A lightweight loop combining a floating product, water ripples, splash motion and a concise CTA ending.',
    },
    video: '/shuiqiang/dongtai.mp4?v=motion-poster-05',
    poster: '/images/water-blaster/motion-poster.png',
    structureLabel: {
      zh: '循环动画系统',
      en: 'Loop Animation System',
    },
    steps: {
      zh: ['产品悬浮', '水波纹', '水花循环', 'CTA 收尾'],
      en: ['Floating Product', 'Water Ripple', 'Splash Loop', 'CTA Ending'],
    },
    formatTags: {
      zh: ['2:3', '循环', '静音'],
      en: ['2:3', 'LOOP', 'MUTED'],
    },
  },
  {
    id: '06',
    variant: 'storyboard',
    nav: {
      zh: '分镜脚本',
      en: 'Storyboard',
    },
    title: {
      zh: '从脚本到画面的短视频分镜',
      en: 'From Script to Storyboard',
    },
    description: {
      zh: '在正式生成和拍摄前先锁定镜头节奏、产品动作与转场关系，让短视频创意能够稳定进入制作流程。',
      en: 'A production-minded storyboard that locks the shot rhythm, product action and transitions before execution.',
    },
    image: '/images/water-blaster/storyboard-board.jpg',
  },
]

const waterBlasterCopy = {
  zh: {
    sectionLabel: '玩具水枪动态视觉系统案例',
    languageLabel: '切换为英文',
    navigationLabel: '玩具水枪案例目录',
    kicker: '案例 02',
    title: ['玩具水枪', '动态视觉系统'],
    subtitle:
      'Sqiang 是一个面向儿童户外玩乐场景的 AI 概念水枪产品。本项目围绕产品主视觉、电商白底图、社媒短视频、动态海报与分镜脚本，构建一套完整的夏日玩具营销视觉方案。',
    description:
      '项目重点不只是生成单张产品图，而是围绕同一个产品外观，建立稳定的视觉识别，并延展到网站首屏、电商展示、TikTok短视频、动态海报和广告分镜中。',
    tags:
      '产品主视觉 / 电商视觉 / TikTok 视频 / 动态海报 / 分镜脚本 / AI 工作流',
    previous: '上一项',
    next: '下一项',
    placeholder: '视觉资源占位',
    campaignLabel: 'Sqiang / 2026 夏日企划',
  },
  en: {
    sectionLabel: 'Toy Splash Dynamic Visual System case study',
    languageLabel: 'Switch to Simplified Chinese',
    navigationLabel: 'Toy splash case navigation',
    kicker: 'Case 02',
    title: ['Toy Splash', 'Dynamic Visual System'],
    subtitle:
      'Sqiang is an AI concept water blaster designed for outdoor summer play. This case builds a complete toy campaign system across product hero visuals, e-commerce assets, TikTok-style video, motion posters and storyboard planning.',
    description:
      'This project focuses not only on generating product images, but also on maintaining a consistent product identity and extending it into commercial campaign assets.',
    tags:
      'Product Hero / E-commerce Visual / TikTok Video / Motion Poster / Storyboard / AI Workflow',
    previous: 'Previous slide',
    next: 'Next slide',
    placeholder: 'Visual Asset Placeholder',
    campaignLabel: 'Sqiang / Summer 2026',
  },
}

function WaterDropIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.2c3.1 4.1 6.2 7.3 6.2 11a6.2 6.2 0 1 1-12.4 0c0-3.7 3.1-6.9 6.2-11Z" />
      <path d="M9.2 15.1c.5 1.5 1.6 2.3 3.3 2.5" />
    </svg>
  )
}

function ImageWithFallback({ alt, className, label, src }) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <div className={`water-media-placeholder ${className || ''}`}>
        <span className="water-placeholder-orb" aria-hidden="true" />
        <WaterDropIcon />
        <strong>{label}</strong>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      draggable="false"
      onError={() => setHasError(true)}
    />
  )
}

function MotionPosterMedia({ label, poster, video }) {
  const [hasVideoError, setHasVideoError] = useState(false)

  return (
    <div className="water-motion-poster">
      {hasVideoError ? (
        <img src={poster} alt={label} draggable="false" />
      ) : (
        <video
          aria-label={label}
          autoPlay
          disablePictureInPicture
          loop
          muted
          playsInline
          poster={poster}
          preload="metadata"
          src={video}
          tabIndex={-1}
          onError={() => setHasVideoError(true)}
        />
      )}
    </div>
  )
}

function DynamicPosterVideo({ label, poster }) {
  const [hasVideoError, setHasVideoError] = useState(false)
  const videoSrc = '/shuiqiang/dongtai.mp4?v=motion-poster-05'

  return (
    <div className="water-motion-poster water-motion-poster-direct">
      {hasVideoError ? (
        <img src={poster} alt={label} draggable="false" />
      ) : (
        <video
          aria-label={label}
          autoPlay
          disablePictureInPicture
          disableRemotePlayback
          loop
          muted
          playsInline
          poster={poster}
          preload="auto"
          src={videoSrc}
          tabIndex={-1}
          onLoadedData={(event) => {
            const element = event.currentTarget
            element
              .play()
              .catch(() => {})
          }}
          onError={() => setHasVideoError(true)}
        />
      )}
    </div>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 6 9 6-9 6V6Z" />
    </svg>
  )
}

function WaterVideoModal({
  image,
  language,
  onClose,
  orientation = 'portrait',
  title,
  video,
}) {
  const videoRef = useRef(null)
  const closeRef = useRef(null)
  const [hasVideoError, setHasVideoError] = useState(false)
  const closeLabel = language === 'zh' ? '关闭视频' : 'Close video'
  const modalTitle =
    title ||
    (language === 'zh' ? '水枪 TikTok 短视频' : 'Water blaster TikTok video')

  useLayoutEffect(() => {
    const videoElement = videoRef.current
    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    closeRef.current?.focus()
    if (videoElement) {
      videoElement.volume = 0.2
      videoElement.muted = true
      videoElement
        .play()
        .then(() => {
          videoElement.volume = 0.2
          videoElement.muted = false
        })
        .catch(() => {
          videoElement.muted = false
        })
    }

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

      if (videoElement) {
        videoElement.pause()
        videoElement.currentTime = 0
      }
    }
  }, [onClose])

  return createPortal(
    <div
      className="water-video-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <section
        className={`water-video-modal water-video-modal-${orientation}`}
        role="dialog"
        aria-modal="true"
        aria-label={modalTitle}
      >
        <button
          ref={closeRef}
          className="water-video-modal-close"
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
        >
          <span aria-hidden="true">×</span>
        </button>
        {hasVideoError ? (
          <img
            className="water-video-modal-fallback"
            src={image}
            alt={modalTitle}
            draggable="false"
          />
        ) : (
          <video
            ref={videoRef}
            src={video}
            poster={image || undefined}
            controls
            playsInline
            preload="metadata"
            onError={() => setHasVideoError(true)}
          />
        )}
      </section>
    </div>,
    document.body,
  )
}

function CampaignVideoMedia({ language, label, poster, video }) {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)
  const [hasVideoError, setHasVideoError] = useState(false)
  const previewVideo = `${video}#t=0.001`
  const playLabel =
    language === 'zh' ? '播放横版广告视频' : 'Play horizontal campaign video'
  const closeVideoModal = useCallback(() => {
    setIsVideoModalOpen(false)
  }, [])

  return (
    <>
      <button
        className="water-campaign-video-frame water-campaign-video-trigger"
        type="button"
        aria-label={playLabel}
        onClick={() => setIsVideoModalOpen(true)}
      >
        {hasVideoError ? (
          <img
            className="water-campaign-video-preview"
            src={poster}
            alt={label}
            draggable="false"
          />
        ) : (
          <video
            className="water-campaign-video-preview"
            aria-label={label}
            disablePictureInPicture
            muted
            playsInline
            preload="metadata"
            src={previewVideo}
            tabIndex={-1}
            onLoadedMetadata={(event) => {
              if (event.currentTarget.currentTime < 0.001) {
                event.currentTarget.currentTime = 0.001
              }
            }}
            onError={() => setHasVideoError(true)}
          />
        )}
        <span
          className="water-device-play water-campaign-video-play"
          aria-hidden="true"
        >
          <PlayIcon />
        </span>
      </button>
      {isVideoModalOpen ? (
        <WaterVideoModal
          image={poster}
          language={language}
          onClose={closeVideoModal}
          orientation="landscape"
          title={label}
          video={video}
        />
      ) : null}
    </>
  )
}

function TikTokDeviceMedia({ image, language, label, video }) {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)
  const playLabel =
    language === 'zh' ? '播放水枪短视频' : 'Play water blaster short video'
  const closeVideoModal = useCallback(() => {
    setIsVideoModalOpen(false)
  }, [])

  return (
    <>
      <button
        className="water-device water-device-trigger"
        type="button"
        aria-label={playLabel}
        onClick={() => setIsVideoModalOpen(true)}
      >
        <span className="water-device-speaker" aria-hidden="true" />
        <span className="water-device-screen">
          <ImageWithFallback
            src={image}
            alt={label}
            label={label}
            className="water-device-fallback"
          />
          <span className="water-device-play" aria-hidden="true">
            <PlayIcon />
          </span>
          <span className="water-device-overlay" aria-hidden="true">
            <strong>SQIANG</strong>
            <small>MAKE A SPLASH</small>
          </span>
        </span>
        <span className="water-device-home" aria-hidden="true" />
      </button>
      {isVideoModalOpen ? (
        <WaterVideoModal
          image={image}
          language={language}
          onClose={closeVideoModal}
          orientation="portrait"
          title={label}
          video={video}
        />
      ) : null}
    </>
  )
}

function SequenceList({ items }) {
  return (
    <ol className="water-sequence-list">
      {items.map((item, index) => (
        <li key={item}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <strong>{item}</strong>
        </li>
      ))}
    </ol>
  )
}

function WaterSlideVisual({ language, slide }) {
  const isMotionPosterSlide = slide.id === '05'
  const isStoryboardSlide = slide.id === '06'

  if (slide.variant === 'hero') {
    return (
      <div className="water-hero-visual">
        <ImageWithFallback
          src={slide.image}
          alt={slide.title[language]}
          label="Hero Visual Placeholder"
          className="water-hero-image"
        />
      </div>
    )
  }

  if (slide.variant === 'product') {
    return (
      <div className="water-product-grid">
        {slide.items.map((item) => (
          <figure
            className={`water-product-tile water-product-tile-${item.fit}`}
            key={item.label}
          >
            <figcaption>{item.label}</figcaption>
            <ImageWithFallback
              src={item.image}
              alt={item.alt}
              label={item.label}
              className={`water-product-image water-product-image-${item.fit}`}
            />
          </figure>
        ))}
      </div>
    )
  }

  if (slide.variant === 'poster') {
    return (
      <div className="water-poster-layout">
        <CampaignVideoMedia
          language={language}
          label={slide.title[language]}
          poster={slide.poster}
          video={slide.video}
        />
      </div>
    )
  }

  if (slide.variant === 'tiktok' || isMotionPosterSlide) {
    return (
      <div
        className={`water-device-layout water-device-layout-${
          isMotionPosterSlide ? 'motion' : slide.variant
        }`}
      >
        {!isMotionPosterSlide ? (
          <TikTokDeviceMedia
            image={slide.image}
            language={language}
            label={slide.title[language]}
            video={slide.video}
          />
        ) : (
          <MotionPosterMedia
            label={slide.title[language]}
            poster={slide.poster}
            video={slide.video}
          />
        )}
        <div
          className={`water-device-notes water-device-notes-${
            isMotionPosterSlide ? 'motion' : slide.variant
          }`}
        >
          <p>{slide.structureLabel[language]}</p>
          <SequenceList items={slide.steps[language]} />
          <div className="water-format-tags">
            {slide.formatTags[language].map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (isStoryboardSlide) {
    return (
      <div className="water-storyboard">
        <figure className="water-storyboard-board">
          <ImageWithFallback
            src={slide.image}
            alt={slide.title[language]}
            label="Storyboard Overview"
            className="water-storyboard-board-image"
          />
        </figure>
      </div>
    )
  }

  return (
    <div className="water-storyboard">
      <figure className="water-storyboard-board">
        <ImageWithFallback
          src={slide.image}
          alt={slide.title[language]}
          label="Storyboard Overview"
          className="water-storyboard-board-image"
        />
      </figure>
    </div>
  )
}

function WaterShowcaseCard({
  activeIndex,
  cardRef,
  copy,
  index,
  language,
  onSelectSlide,
  slide,
}) {
  const isMotionPosterSlide = slide.id === '05'
  const goToSlide = (event, nextIndex) => {
    event.preventDefault()
    event.stopPropagation()
    onSelectSlide(nextIndex)
  }

  const cardCopy = (
    <div className="water-card-copy">
      <p>
        {slide.id} / {slide.nav[language]}
      </p>
      <h2>{slide.title[language]}</h2>
      <span>{slide.description[language]}</span>
    </div>
  )

  const controls = (
    <div className="water-controls">
      <div className="water-arrow-buttons">
        <button
          type="button"
          aria-label={copy.previous}
          disabled={activeIndex === 0}
          onClick={(event) =>
            goToSlide(event, (currentIndex) => currentIndex - 1)
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5m5-5-5 5 5 5" />
          </svg>
        </button>
        <button
          className="water-arrow-next"
          type="button"
          aria-label={copy.next}
          disabled={activeIndex === waterBlasterSlides.length - 1}
          onClick={(event) =>
            goToSlide(event, (currentIndex) => currentIndex + 1)
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14m-5-5 5 5-5 5" />
          </svg>
        </button>
      </div>
      <div className="water-pagination" aria-label={copy.navigationLabel}>
        {waterBlasterSlides.map((paginationSlide, paginationIndex) => (
          <button
            className={
              paginationIndex === activeIndex ? 'is-current' : undefined
            }
            type="button"
            aria-label={`${paginationIndex + 1} / ${waterBlasterSlides.length}`}
            aria-current={paginationIndex === activeIndex ? 'step' : undefined}
            onClick={(event) => goToSlide(event, paginationIndex)}
            key={paginationSlide.id}
          />
        ))}
      </div>
    </div>
  )

  return (
    <article
      className={`water-showcase-card water-showcase-card-${slide.variant}${
        index === activeIndex ? ' is-active' : ''
      }`}
      data-slide-id={slide.id}
      ref={cardRef}
      aria-hidden={index !== activeIndex}
      inert={index !== activeIndex}
    >
      <header className="water-card-header">
        <div className="water-slide-chip">
          <WaterDropIcon />
          <strong>{slide.id}</strong>
          <span>/ 06</span>
        </div>
        <div className="water-card-meta">
          <span>{copy.campaignLabel}</span>
          <span className="water-card-meta-icon">
            <WaterDropIcon />
          </span>
        </div>
      </header>

      {isMotionPosterSlide ? (
        <div className="water-motion-editorial">
          <div className="water-motion-media">
            <DynamicPosterVideo
              label={slide.title[language]}
              poster={slide.poster}
            />
          </div>
          <div className="water-motion-details">
            <div className="water-device-notes water-device-notes-motion">
              <p>{slide.structureLabel[language]}</p>
              <SequenceList items={slide.steps[language]} />
              <div className="water-format-tags">
                {slide.formatTags[language].map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            {cardCopy}
            {controls}
          </div>
        </div>
      ) : (
        <>
          <div className={`water-card-visual water-card-visual-${slide.variant}`}>
            <WaterSlideVisual language={language} slide={slide} />
          </div>
          <footer className="water-card-footer">
            {cardCopy}
            {controls}
          </footer>
        </>
      )}
    </article>
  )
}

function WaterBlasterCase({
  activeIndex,
  cardRefs,
  indexRef,
  introRef,
  language,
  layerRef,
  onSelectSlide,
  onToggleLanguage,
  showcaseRef,
}) {
  const copy = waterBlasterCopy[language]

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!layerRef.current?.contains(document.activeElement)) {
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onSelectSlide((index) => index + 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onSelectSlide((index) => index - 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [layerRef, onSelectSlide])

  return (
    <section
      id="case-02"
      className="water-case water-case-layer"
      ref={layerRef}
      aria-label={copy.sectionLabel}
      aria-hidden="true"
      lang={language === 'zh' ? 'zh-CN' : 'en'}
    >
      <div className="water-case-ambient water-case-ambient-one" />
      <div className="water-case-ambient water-case-ambient-two" />
      <div className="water-bubble water-bubble-one" />
      <div className="water-bubble water-bubble-two" />
      <div className="water-bubble water-bubble-three" />

      <button
        className="language-toggle water-language-toggle"
        type="button"
        aria-label={copy.languageLabel}
        aria-pressed={language === 'en'}
        onClick={onToggleLanguage}
      >
        <span className={language === 'zh' ? 'is-active' : undefined}>中</span>
        <span className="language-toggle-divider" aria-hidden="true">
          /
        </span>
        <span className={language === 'en' ? 'is-active' : undefined}>EN</span>
      </button>

      <div className="water-case-layout">
        <aside className="water-case-sidebar">
          <div className="water-case-intro" ref={introRef}>
            <p className="water-case-kicker">{copy.kicker}</p>
            <h1>
              {copy.title[0]}
              <span>{copy.title[1]}</span>
            </h1>
            <p className="water-case-subtitle">{copy.subtitle}</p>
            <p className="water-case-description">{copy.description}</p>
            <span className="water-case-rule" aria-hidden="true" />
            <p className="water-case-tags">{copy.tags}</p>
          </div>

          <nav
            className="water-case-index"
            aria-label={copy.navigationLabel}
            ref={indexRef}
          >
            <ol>
              {waterBlasterSlides.map((slide, index) => (
                <li key={slide.id}>
                  <button
                    className={index === activeIndex ? 'is-active' : undefined}
                    type="button"
                    aria-current={index === activeIndex ? 'step' : undefined}
                    onClick={(event) => {
                      event.preventDefault()
                      event.stopPropagation()
                      onSelectSlide(index)
                    }}
                  >
                    <span className="water-index-dot" aria-hidden="true" />
                    <span className="water-index-number">{slide.id}</span>
                    <span className="water-index-label">
                      {slide.nav[language]}
                    </span>
                    <span className="water-index-ring" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="water-showcase" ref={showcaseRef}>
          {waterBlasterSlides.map((slide, index) => (
            <WaterShowcaseCard
              activeIndex={activeIndex}
              cardRef={(element) => {
                cardRefs.current[index] = element
              }}
              copy={copy}
              index={index}
              language={language}
              onSelectSlide={onSelectSlide}
              slide={slide}
              key={slide.id}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default WaterBlasterCase
