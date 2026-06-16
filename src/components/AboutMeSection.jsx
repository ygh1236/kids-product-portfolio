import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import './AboutMeSection.css'

gsap.registerPlugin(ScrollTrigger)

const aboutTranslations = {
  zh: {
    sectionLabel: '关于与能力',
    switchLanguage: '切换为英文',
    heading: '关于与能力',
    paragraph:
      '我为产品、玩具和生活方式品牌打造AI辅助产品视觉、电商营销内容与短视频素材。我的工作流程融合AI生成、产品精修、视频剪辑、3D渲染与商业版式设计。',
    subtitle:
      '专注儿童产品方向的AI视觉设计，擅长结合AI生成、产品精修、视频剪辑、C4D渲染与商业排版。',
    tags: ['AI视觉', '电商视觉', '短视频'],
    contact: '联系我',
    contactModal: {
      title: '联系沟通',
      close: '关闭联系信息',
      email: '邮箱',
      wechat: '微信',
      location: '地点',
      copyEmail: '复制邮箱',
      copyWechat: '复制微信',
      downloadResume: '下载简历',
      copied: '已复制',
    },
    capabilities: [
      {
        title: 'AI视觉生成',
        description: '产品场景、主视觉、广告与概念探索',
      },
      {
        title: '产品精修',
        description: '抠图、清理、色彩校正与光影优化',
      },
      {
        title: '电商设计',
        description: '主图、卖点图形与详情页视觉设计',
      },
      {
        title: 'AI视频制作',
        description: '分镜、关键帧、短视频与剪辑',
      },
      {
        title: '3D / 渲染',
        description: 'C4D建模、材质、灯光与产品渲染',
      },
      {
        title: '工作流思维',
        description: '提示词系统、迭代、资产组织与复用',
      },
    ],
  },
  en: {
    sectionLabel: 'About and capabilities',
    switchLanguage: 'Switch to Simplified Chinese',
    heading: 'About & Capabilities',
    paragraph:
      'I create AI-assisted product visuals, e-commerce campaigns and short-form video assets for kids products, toys and lifestyle brands. My workflow combines AI image generation, product retouching, video editing, 3D rendering and commercial layout design.',
    subtitle:
      'AI-assisted visual design for kids products, combining image generation, product retouching, video editing, C4D rendering and commercial layout design.',
    tags: ['AI Visual', 'E-commerce', 'Short-form Video'],
    contact: 'Contact Me',
    contactModal: {
      title: 'Contact Me',
      close: 'Close contact information',
      email: 'Email',
      wechat: 'WeChat',
      location: 'Location',
      copyEmail: 'Copy Email',
      copyWechat: 'Copy WeChat',
      downloadResume: 'Download Resume',
      copied: 'Copied',
    },
    capabilities: [
      {
        title: 'AI Visual Generation',
        description: 'Product scenes, key visuals, ads and concept exploration',
      },
      {
        title: 'Product Retouching',
        description: 'Cutout, cleanup, color correction and lighting polish',
      },
      {
        title: 'E-commerce Design',
        description: 'Hero images, selling-point graphics and detail visuals',
      },
      {
        title: 'AI Video Production',
        description: 'Storyboards, keyframes, short videos and editing',
      },
      {
        title: '3D / Rendering',
        description: 'C4D modeling, materials, lighting and product render',
      },
      {
        title: 'Workflow Thinking',
        description: 'Prompt systems, iteration, asset organization and reuse',
      },
    ],
  },
}

const decorativeImages = [
  {
    className: 'about-decoration-moon',
    src: '/images/about/decoration-moon.png',
    fromX: -180,
    fromY: -80,
    fromRotate: -12,
  },
  {
    className: 'about-decoration-object',
    src: '/images/about/decoration-object.png',
    fromX: -180,
    fromY: 120,
    fromRotate: -10,
  },
  {
    className: 'about-decoration-lego',
    src: '/images/about/decoration-lego.png',
    fromX: 180,
    fromY: -80,
    fromRotate: 12,
  },
  {
    className: 'about-decoration-group',
    src: '/images/about/decoration-group.png',
    fromX: 180,
    fromY: 120,
    fromRotate: 10,
  },
]

function ScrollDrivenDecoration({ image, scrollProgress }) {
  const reducedMotion = useReducedMotion()
  const x = useTransform(scrollProgress, [0, 1], [image.fromX, 0])
  const y = useTransform(scrollProgress, [0, 1], [image.fromY, 0])
  const rotate = useTransform(
    scrollProgress,
    [0, 1],
    [image.fromRotate, 0],
  )
  const scale = useTransform(scrollProgress, [0, 1], [0.85, 1])
  const opacity = useTransform(
    scrollProgress,
    [0, 0.35, 1],
    [0, 0.65, 1],
  )

  return (
    <motion.div
      className={`about-decoration ${image.className}`}
      style={
        reducedMotion
          ? { opacity: 1, rotate: 0, scale: 1, x: 0, y: 0 }
          : { opacity, rotate, scale, x, y }
      }
    >
      <img src={image.src} alt="" aria-hidden="true" draggable="false" />
    </motion.div>
  )
}

function FadeIn({
  as: Component = 'div',
  children,
  className = '',
  delay = 0,
  disabled = false,
  duration = 0.7,
  style,
  x = 0,
  y = 30,
  ...componentProps
}) {
  const elementRef = useRef(null)

  useLayoutEffect(() => {
    const element = elementRef.current

    if (!element) {
      return undefined
    }

    if (disabled) {
      gsap.set(element, { clearProps: 'all' })
      return undefined
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const animation = gsap.fromTo(
      element,
      {
        autoAlpha: 0,
        x: reducedMotion ? 0 : x,
        y: reducedMotion ? 0 : y,
      },
      {
        autoAlpha: 1,
        delay: reducedMotion ? 0 : delay,
        duration: reducedMotion ? 0.01 : duration,
        ease: 'power2.out',
        x: 0,
        y: 0,
        scrollTrigger: {
          trigger: element,
          start: 'top bottom-=50px',
          toggleActions: 'play none none none',
        },
      },
    )

    return () => animation.kill()
  }, [delay, disabled, duration, x, y])

  return (
    <Component
      className={className}
      ref={elementRef}
      style={style}
      {...componentProps}
    >
      {children}
    </Component>
  )
}

function AnimatedParagraph({ animateOnScroll = true, language, text }) {
  const paragraphRef = useRef(null)
  const textTokens = text.split(/(\s+)/).map((token, tokenIndex, tokens) => ({
    startIndex: tokens.slice(0, tokenIndex).join('').length,
    token,
  }))

  useLayoutEffect(() => {
    const paragraph = paragraphRef.current

    if (!paragraph) {
      return undefined
    }

    const characters = Array.from(
      paragraph.querySelectorAll('.about-character-visible'),
    )
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reducedMotion || !animateOnScroll) {
      gsap.set(characters, { opacity: 1 })
      return undefined
    }

    const trigger = ScrollTrigger.create({
      trigger: paragraph,
      start: 'top 80%',
      end: 'bottom 20%',
      scrub: true,
      onUpdate: ({ progress }) => {
        const totalCharacters = Math.max(1, characters.length)

        characters.forEach((character, index) => {
          const characterProgress = index / totalCharacters
          const start = Math.max(0, characterProgress - 0.1)
          const end = Math.min(1, characterProgress + 0.05)
          const opacityProgress = gsap.utils.clamp(
            0,
            1,
            (progress - start) / Math.max(0.001, end - start),
          )

          character.style.opacity = String(0.2 + opacityProgress * 0.8)
        })
      },
    })

    return () => trigger.kill()
  }, [animateOnScroll, text])

  return (
    <p
      className="about-paragraph"
      ref={paragraphRef}
      aria-label={text}
    >
      {textTokens.map(({ startIndex, token }, tokenIndex) => {
        if (/^\s+$/.test(token)) {
          return (
            <span
              className="about-character about-character-gap"
              aria-hidden="true"
              key={`space-${startIndex}`}
            >
              <span className="about-character-space">{'\u00a0'}</span>
              <span className="about-character-visible">{'\u00a0'}</span>
            </span>
          )
        }

        return (
          <span
            className={`about-word${
              language === 'zh' ? ' about-word-chinese' : ''
            }`}
            aria-hidden="true"
            key={`${token}-${tokenIndex}`}
          >
            {Array.from(token).map((character, characterOffset) => (
              <span
                className="about-character"
                key={`${character}-${startIndex + characterOffset}`}
              >
                <span className="about-character-space">{character}</span>
                <span className="about-character-visible">{character}</span>
              </span>
            ))}
          </span>
        )
      })}
    </p>
  )
}

function ContactModal({ copy, onClose }) {
  const closeButtonRef = useRef(null)
  const [copiedField, setCopiedField] = useState(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement

    document.body.style.overflow = 'hidden'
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
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  const copyToClipboard = async (field, value) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = value
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        textarea.remove()
      }

      setCopiedField(field)
      window.setTimeout(() => {
        setCopiedField((currentField) =>
          currentField === field ? null : currentField,
        )
      }, 1600)
    } catch {
      setCopiedField(null)
    }
  }

  return (
    <motion.div
      className="contact-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={onClose}
    >
      <motion.div
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 8 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="contact-modal-close"
          type="button"
          aria-label={copy.close}
          onClick={onClose}
          ref={closeButtonRef}
        >
          <span aria-hidden="true">×</span>
        </button>

        <div className="contact-modal-heading">
          <span className="contact-modal-kicker" aria-hidden="true">
            CONTACT
          </span>
          <h2 id="contact-modal-title">{copy.title}</h2>
        </div>

        <div className="contact-modal-body">
          <figure className="contact-modal-portrait">
            <img
              src="/images/about/portrait.png"
              alt=""
            />
          </figure>

          <div className="contact-modal-info">
            <dl className="contact-modal-details">
              <div>
                <dt>{copy.email}</dt>
                <dd>3349807280@qq.com</dd>
              </div>
              <div>
                <dt>{copy.wechat}</dt>
                <dd>y3349807280</dd>
              </div>
              <div>
                <dt>{copy.location}</dt>
                <dd>深圳</dd>
              </div>
            </dl>

            <div className="contact-modal-actions">
              <button
                type="button"
                aria-live="polite"
                onClick={() =>
                  copyToClipboard('email', '3349807280@qq.com')
                }
              >
                {copiedField === 'email' ? copy.copied : copy.copyEmail}
              </button>
              <button
                type="button"
                aria-live="polite"
                onClick={() => copyToClipboard('wechat', 'y3349807280')}
              >
                {copiedField === 'wechat' ? copy.copied : copy.copyWechat}
              </button>
              <a href="/resume.pdf" download>
                {copy.downloadResume}
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function AboutMeSection({
  contentRef,
  embedded = false,
  isContactOpen,
  language,
  onCloseContact,
  onOpenContact,
  onToggleLanguage,
  sectionRef,
}) {
  const copy = aboutTranslations[language]
  const localSectionRef = useRef(null)
  const { scrollY } = useScroll()

  useScroll({
    target: localSectionRef,
    offset: ['start 85%', 'center 45%'],
  })
  const scrollYProgress = useTransform(scrollY, (scrollPosition) => {
    if (typeof window === 'undefined') {
      return 1
    }

    const pinStart =
      localSectionRef.current?.closest('.pin-spacer')?.offsetTop || 0
    const animationStart = pinStart + 12.45 * window.innerHeight
    const animationEnd = pinStart + 13.35 * window.innerHeight

    return Math.min(
      1,
      Math.max(
        0,
        (scrollPosition - animationStart) /
          Math.max(1, animationEnd - animationStart),
      ),
    )
  })

  return (
    <section
      id="about"
      className={`about-section${embedded ? ' about-section-embedded' : ''}`}
      ref={(element) => {
        localSectionRef.current = element
        if (sectionRef) {
          sectionRef.current = element
        }
      }}
      aria-hidden={embedded ? 'true' : undefined}
      aria-label={copy.sectionLabel}
      aria-labelledby="about-title"
      lang={language === 'zh' ? 'zh-CN' : 'en'}
    >
      {decorativeImages.map((image) => (
        <ScrollDrivenDecoration
          image={image}
          key={image.className}
          scrollProgress={scrollYProgress}
        />
      ))}

      <button
        className="language-toggle about-language-toggle"
        type="button"
        aria-label={copy.switchLanguage}
        aria-pressed={language === 'en'}
        onClick={onToggleLanguage}
      >
        <span className={language === 'zh' ? 'is-active' : undefined}>中</span>
        <span className="language-toggle-divider" aria-hidden="true">
          /
        </span>
        <span className={language === 'en' ? 'is-active' : undefined}>EN</span>
      </button>

      <div className="about-content" ref={contentRef}>
        <div className="about-copy-group">
          <FadeIn
            as="h2"
            className="about-heading"
            disabled={embedded}
            id="about-title"
            y={40}
          >
            {copy.heading}
          </FadeIn>
          <div className="about-description">
            <AnimatedParagraph
              animateOnScroll={!embedded}
              language={language}
              text={copy.paragraph}
            />
          </div>
        </div>

        <div className="about-capability-grid" aria-label="Core capabilities">
          {copy.capabilities.map((capability) => (
            <article className="about-capability-card" key={capability.title}>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          ))}
        </div>

        <FadeIn
          className="about-contact-wrap"
          delay={0.3}
          disabled={embedded}
          y={20}
        >
          <button
            className="about-contact-button"
            type="button"
            onClick={onOpenContact}
          >
            {copy.contact}
          </button>
        </FadeIn>
      </div>

      {typeof document !== 'undefined'
        ? createPortal(
            <AnimatePresence>
              {isContactOpen ? (
                <ContactModal
                  copy={copy.contactModal}
                  onClose={onCloseContact}
                />
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </section>
  )
}

export default AboutMeSection
