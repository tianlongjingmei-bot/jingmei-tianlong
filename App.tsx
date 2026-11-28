import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode, type WheelEvent as ReactWheelEvent } from 'react'



const stages = [
  { number: '01', title: '了解目前程度', description: '先從學生目前的學習狀況與課業困難開始，釐清需要協助的地方。', detail: '看見起點' },
  { number: '02', title: '分析學習弱點', description: '依照學生的問題與需求，找出觀念、題型或學習節奏上的加強重點。', detail: '找到關鍵' },
  { number: '03', title: '規劃個人內容', description: '依學生程度安排教學內容，搭配老師自編講義，讓學習更聚焦。', detail: '安排方向' },
  { number: '04', title: '一對一教學調整', description: '由老師親自教學，依課堂理解情況即時回應問題並調整進度。', detail: '即時回應' },
  { number: '05', title: '追蹤與檢視進步', description: '持續留意學習狀況，檢視理解與練習成果，再討論後續安排。', detail: '持續前進' },
]

function LearningJourney() {
  const [active, setActive] = useState(0)
  const stepsRef = useRef<Array<HTMLElement | null>>([])

  useEffect(() => {
    const elements = stepsRef.current.filter((element): element is HTMLElement => element !== null)
    if (!('IntersectionObserver' in window) || elements.length === 0) return

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => Math.abs(a.boundingClientRect.top - window.innerHeight * 0.5) - Math.abs(b.boundingClientRect.top - window.innerHeight * 0.5))[0]
      if (visible) setActive(Number(visible.target.getAttribute('data-stage')))
    }, { rootMargin: '-38% 0px -42% 0px', threshold: 0 })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="journey-section" id="learning-journey" aria-labelledby="journey-title">
      <div className="container">
        <div className="journey-heading">
          <span className="eyebrow"><span /> 個人化教學流程</span>
          <h2 id="journey-title">從理解需求開始，<em>一步步陪學生前進</em></h2>
          <p>每位學生的起點不同，教學安排也會依照實際學習需求調整。</p>
        </div>
        <div className="journey-layout">
          <aside className="journey-visual" aria-live="polite">
            <div className="journey-visual-top"><span>學習階段</span><span>0{active + 1} / 05</span></div>
            <div className="journey-orbit" aria-hidden="true">
              <span className="orbit-ring ring-one" />
              <span className="orbit-ring ring-two" />
              <span className="orbit-dot" />
              <strong>{stages[active].number}</strong>
            </div>
            <p className="journey-detail">{stages[active].title}</p>
            <span className="journey-detail-caption">{stages[active].detail}</span>
            <div className="journey-progress" aria-label={`目前第 ${active + 1} 階段，共五階段`}>
              {stages.map((stage, index) => <span className={index <= active ? 'is-active' : ''} key={stage.number} />)}
            </div>
          </aside>
          <div className="journey-steps">
            {stages.map((stage, index) => (
              <article
                aria-current={index === active ? 'step' : undefined}
                className={`journey-step ${index === active ? 'is-active' : ''}`}
                data-stage={index}
                key={stage.number}
                ref={(element) => { stepsRef.current[index] = element }}
              >
                <span className="journey-step-number">{stage.number}</span>
                <div><h3>{stage.title}</h3><p>{stage.description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}



type CarouselImage = {
  src: string
  alt: string
  caption: string
}

type ParallaxCarouselProps = {
  images: CarouselImage[]
  imageWidth?: number
  imageHeight?: number
  borderRadius?: number | string
  gap?: number
  parallaxIntensity?: number
  dragSensitivity?: number
  wheelSensitivity?: number
  loop?: boolean
  autoplaySpeed?: number
  pauseOnHover?: boolean
  showProgress?: boolean
  className?: string
}

function ParallaxCarousel({
  images,
  imageWidth = 430,
  imageHeight = 500,
  borderRadius = '2px 40px 2px 40px',
  gap = 18,
  parallaxIntensity = 18,
  dragSensitivity = 1,
  wheelSensitivity = 1,
  loop = true,
  autoplaySpeed = 0,
  pauseOnHover = true,
  showProgress = true,
  className = '',
}: ParallaxCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, lastX: 0, lastTime: 0, velocity: 0 })
  const frameRef = useRef<number | null>(null)
  const inertiaRef = useRef<number | null>(null)
  const imageRefs = useRef<Array<HTMLImageElement | null>>([])
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let frame = 0
    const updateParallax = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        if (reducedMotion.matches) {
          imageRefs.current.forEach((image) => { if (image) image.style.transform = 'none' })
          frame = 0
          return
        }
        const center = track.scrollLeft + track.clientWidth / 2
        imageRefs.current.forEach((image) => {
          const card = image?.parentElement
          if (!image || !card) return
          const delta = (card.offsetLeft + card.offsetWidth / 2 - center) / track.clientWidth
          image.style.transform = `scale(1.08) translate3d(${Math.max(-1, Math.min(1, delta)) * parallaxIntensity}px, 0, 0)`
        })
        frame = 0
      })
    }

    track.addEventListener('scroll', updateParallax, { passive: true })
    reducedMotion.addEventListener('change', updateParallax)
    updateParallax()
    return () => {
      track.removeEventListener('scroll', updateParallax)
      reducedMotion.removeEventListener('change', updateParallax)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [images, parallaxIntensity])

  useEffect(() => () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    if (inertiaRef.current !== null) cancelAnimationFrame(inertiaRef.current)
  }, [])

  useEffect(() => {
    if (autoplaySpeed <= 0 || images.length < 2) return
    const track = trackRef.current
    if (!track) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const timer = window.setInterval(() => {
      if (reducedMotion.matches || (pauseOnHover && track.matches(':hover')) || dragRef.current.active) return
      const max = track.scrollWidth - track.clientWidth
      if (loop && track.scrollLeft >= max - 4) track.scrollTo({ left: 0, behavior: 'smooth' })
      else track.scrollBy({ left: imageWidth + gap, behavior: 'smooth' })
    }, autoplaySpeed)
    return () => window.clearInterval(timer)
  }, [autoplaySpeed, gap, imageWidth, images.length, loop, pauseOnHover])

  const scheduleProgress = () => {
    if (frameRef.current !== null) return
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null
      const track = trackRef.current
      if (track) setProgress(track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth))
    })
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    if (inertiaRef.current !== null) cancelAnimationFrame(inertiaRef.current)
    dragRef.current = { active: true, startX: event.clientX, startScroll: event.currentTarget.scrollLeft, lastX: event.clientX, lastTime: performance.now(), velocity: 0 }
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.classList.add('is-dragging')
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return
    const now = performance.now()
    const elapsed = Math.max(1, now - dragRef.current.lastTime)
    dragRef.current.velocity = (dragRef.current.lastX - event.clientX) * dragSensitivity / elapsed
    dragRef.current.lastX = event.clientX
    dragRef.current.lastTime = now
    event.currentTarget.scrollLeft = dragRef.current.startScroll - (event.clientX - dragRef.current.startX) * dragSensitivity
  }

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragRef.current.active = false
    event.currentTarget.classList.remove('is-dragging')
    let velocity = dragRef.current.velocity * 16
    const track = event.currentTarget
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const coast = () => {
      if (Math.abs(velocity) < 0.35) return
      track.scrollLeft += velocity
      velocity *= 0.94
      inertiaRef.current = requestAnimationFrame(coast)
    }
    if (Math.abs(velocity) >= 0.35) inertiaRef.current = requestAnimationFrame(coast)
  }

  const onWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
    if (!delta) return
    event.preventDefault()
    event.currentTarget.scrollLeft += delta * wheelSensitivity
  }

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const track = event.currentTarget
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      track.scrollBy({ left: (event.key === 'ArrowRight' ? 1 : -1) * (imageWidth + gap), behavior: 'smooth' })
    }
  }

  return (
    <div className={`parallax-carousel ${className}`}>
      <div
        ref={trackRef}
        aria-label="教學環境照片"
        className="parallax-track"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
        onKeyDown={onKeyDown}
        onScroll={scheduleProgress}
        role="region"
        tabIndex={0}
        style={{ gap, '--carousel-radius': borderRadius, '--carousel-width': `${imageWidth}px`, '--carousel-height': `${imageHeight}px` } as CSSProperties}
      >
        {images.map((image, index) => (
          <figure className="parallax-slide" key={image.src}>
            <img
              ref={(element) => { imageRefs.current[index] = element }}
              src={image.src}
              alt={image.alt}
              loading="lazy"
              draggable={false}
            />
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>
      {showProgress && (
        <div className="carousel-progress" aria-hidden="true">
          <span className="carousel-progress-bar" role="progressbar" aria-label="輪播瀏覽進度" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}><span style={{ transform: `scaleX(${Math.min(1, Math.max(0.08, progress || 0.08))})` }} /></span>
          <small>拖曳探索教學現場</small>
        </div>
      )}
    </div>
  )
}


const LINE_URL = 'https://line.me/ti/p/nzyn3LD2FN'
const PHONE_URL = 'tel:0286615550'
const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('台北市文山區樟新街9號1樓')
const FB_URL = 'https://www.facebook.com/Jingmeitianlong'

const teachingImages: CarouselImage[] = [
  { src: '/images/students.jpg', alt: '國高中學生一起專注討論課業', caption: '專注投入，建立學習節奏' },
  { src: '/images/one-on-one.jpg', alt: '老師與學生面對面進行個別教學', caption: '依照學生需求安排一對一教學' },
]

type IconName =
  | 'arrow'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'facebook'
  | 'line'
  | 'map'
  | 'menu'
  | 'phone'
  | 'shield'
  | 'target'
  | 'user'
  | 'x'

function Icon({
  name,
  className = 'size-5',
}: {
  name: IconName
  className?: string
}) {
  const paths: Record<IconName, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    facebook: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M14.5 8.2h-1.2c-1 0-1.3.6-1.3 1.3V12h2.3l-.4 2.4H12V20" />
        <path d="M9.5 12H12" />
      </>
    ),
    line: (
      <>
        <path d="M20 11.4c0 4-3.6 7.2-8 7.2-.8 0-1.5-.1-2.2-.3L5 20l1.3-3.5A6.8 6.8 0 0 1 4 11.4c0-4 3.6-7.2 8-7.2s8 3.2 8 7.2Z" />
        <path d="M8.2 9.5v3.4h1.6M11 12.9V9.5m1.7 3.4V9.5l2.1 3.4V9.5m1.2 0v3.4h2" />
      </>
    ),
    map: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    phone: (
      <path d="M8.5 3.5 6 4.7c-.8.4-1.1 1.3-.8 2.1 2.1 5.4 6.5 9.8 11.9 12 .8.3 1.7 0 2.1-.8l1.2-2.5-4.1-2-1.1 1.8c-2.8-1.3-5.2-3.7-6.5-6.5l1.8-1.1-2-4.2Z" />
    ),
    shield: (
      <>
        <path d="M12 3 5 6v5c0 4.6 2.8 8 7 10 4.2-2 7-5.4 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="m14 10 6-6M16 4h4v4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.8 21a7.2 7.2 0 0 1 14.4 0" />
      </>
    ),
    x: <path d="m5 5 14 14M19 5 5 19" />,
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  )
}

const navItems = [
  ['6大優勢對比', '#compare'],
  ['一對一教學', '#one-on-one'],
  ['國高中課程', '#courses'],
  ['常見問題', '#faq'],
  ['聯絡我們', '#contact'],
]

const comparisons = [
  {
    title: '教學比例',
    icon: 'user' as IconName,
    ours: '100% 一對一教學，老師全程專注於單一學生',
    theirs: '名為個別指導，實際上卻是 1 對 3，老師需要輪流指導不同學生',
  },
  {
    title: '有效教學時間',
    icon: 'clock' as IconName,
    ours: '完整個人教學時間，遇到問題能即時提問與解答',
    theirs: '實際教學時間僅約三分之一，其餘時間多半需要自行寫題目',
  },
  {
    title: '師資背景',
    icon: 'shield' as IconName,
    ours: '專業上台老師親授，熟悉國高中課程與命題趨勢',
    theirs: '兼職大學生授課，師資流動率較高，教學品質較難維持一致',
  },
  {
    title: '教材規劃',
    icon: 'target' as IconName,
    ours: '老師獨家自編講義，依照學生弱點安排教學內容',
    theirs: '使用市售參考書或學校講義，較缺乏個別化教材規劃',
  },
  {
    title: '合約收費',
    icon: 'check' as IconName,
    ours: '不綁約、不強迫買斷堂數，依照實際需求彈性安排',
    theirs: '通常需要預先購買較多堂數，課程與退費彈性較低',
  },
  {
    title: '學習環境',
    icon: 'shield' as IconName,
    ours: '專為國高中學生規劃的學習空間，環境單純安靜',
    theirs: '國小安親班與國高中課程共用空間，學生年齡層較多，環境較容易受到干擾',
  },
]

const suitableFor = [
  '大班上課跟不上老師進度',
  '在其他補習班上課，卻缺乏個別指導',
  '國中理化或高中數學觀念不扎實',
  '段考前需要加強弱點',
  '希望透過自主編排講義提升成績',
  '不敢在大班課堂上主動發問',
]

const faqs = [
  {
    question: '景美天龍提供哪些課程？',
    answer: '主要提供國中與高中階段的英文、數學及自然等學科課程，詳細開班資訊可透過 LINE 洽詢。',
  },
  {
    question: '一對一教學和一般團體班有什麼不同？',
    answer: '一對一教學可以依學生的程度、學習需求與目標，更有彈性地安排課程內容，將重點放在個人需要加強的部分。',
  },
  {
    question: '如果不知道自己適合哪種課程怎麼辦？',
    answer: '可以先與我們聯絡，說明目前年級、學習情況及希望改善的問題，再進一步討論合適的學習安排。',
  },
  {
    question: '如何了解一對一教學的時間與費用？',
    answer: '歡迎透過官方 LINE 或電話詢問，實際課程安排與收費依諮詢內容說明。',
  },
]

function Brand() {
  return (
    <a aria-label="景美天龍首頁" className="brand" href="#top">
      <span className="brand-mark">天龍</span>
      <span className="brand-copy">
        <strong>景美天龍</strong>
      </span>
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-[#faf8f3] text-[#1f2937]">
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav aria-label="主要導覽" className="desktop-nav">
            {navItems.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href={LINE_URL} rel="noreferrer" target="_blank">
            <Icon name="line" />
            LINE 諮詢
          </a>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? '關閉選單' : '開啟選單'}
            className="menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            type="button"
          >
            <Icon name={menuOpen ? 'x' : 'menu'} className="size-7" />
          </button>
        </div>
        {menuOpen && (
          <nav aria-label="手機導覽" className="mobile-nav">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
                <Icon name="arrow" />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="hero">
          <div className="hero-glow" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>
                別花一對一的錢<br />
                只買到 <em>1/3</em> 的時間
              </h1>
              <p className="hero-lead">
                不派大學生、不綁約、不混國小生，專業上台老師親授，搭配獨家自編講義，專為國高中學生規劃個別指導課程
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={LINE_URL} rel="noreferrer" target="_blank">
                  <Icon name="line" />
                  LINE 預約免費弱點診斷
                  <Icon name="arrow" />
                </a>
                <a className="button button-outline" href="#compare">
                  了解教學特色
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <ParallaxCarousel
                images={teachingImages}
                imageWidth={450}
                imageHeight={500}
                gap={16}
                parallaxIntensity={14}
                dragSensitivity={1.1}
                wheelSensitivity={0.8}
                autoplaySpeed={6000}
                loop
                pauseOnHover
                showProgress
                className="hero-carousel"
              />
            </div>
          </div>
        </section>

        <section id="compare" className="section compare-section">
          <div className="container">
            <div className="section-heading centered">
              <h2>一對一教學，差別在哪裡</h2>
            </div>

            <div className="compare-table">
              <div className="compare-header">
                <div className="compare-label">比較項目</div>
                <div className="ours-head">
                  <span className="head-icon">
                    <Icon name="check" />
                  </span>
                  <span>景美天龍</span>
                </div>
                <div className="theirs-head">
                  <span>坊間常見</span>
                </div>
              </div>
              {comparisons.map((item, index) => (
                <div className="compare-row" key={item.title}>
                  <div className="row-title">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <i>
                      <Icon name={item.icon} />
                    </i>
                    <strong>{item.title}</strong>
                  </div>
                  <div className="ours-cell">
                    <span className="mobile-cell-label">景美天龍</span>
                    <i>
                      <Icon name="check" className="size-4" />
                    </i>
                    <strong>{item.ours}</strong>
                  </div>
                  <div className="theirs-cell">
                    <span className="mobile-cell-label">坊間常見</span>
                    <b>×</b>
                    <span>{item.theirs}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="compare-note">「坊間常見」欄為部分補習方式的整理，各機構實際師生比例、教材與收費安排仍請以現場說明為準。</p>
          </div>
        </section>

        <section id="one-on-one" className="section one-section">
          <div className="container one-grid">
            <div className="one-visual">
              <div className="one-image-frame">
                <img
                  alt="老師與學生面對面進行個別教學"
                  src="/images/one-on-one.jpg"
                />
              </div>
              <div className="image-number">1:1</div>
            </div>

            <div className="one-copy">
              <h2>什麼樣的學生，適合一對一教學？</h2>
              <p className="one-intro">把時間與學費花在真正能提升成績的地方。透過個別教學，讓課堂時間更聚焦在孩子需要加強的地方。</p>
              <div className="tags">
                {suitableFor.map((item) => (
                  <span key={item}>
                    <Icon name="check" className="size-4" />
                    {item}
                  </span>
                ))}
              </div>
              <div className="promise">
                <span className="promise-icon">
                  <Icon name="shield" />
                </span>
                <div>
                  <p>
                    不綁約、不強迫買斷堂數。無論短期衝刺或長期輔導，都能依照學生實際需求彈性安排。
                  </p>
                </div>
              </div>
              <a className="button button-primary" href={LINE_URL} rel="noreferrer" target="_blank">
                <Icon name="line" />
                LINE 諮詢一對一
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </section>

        <LearningJourney />

        <section id="courses" className="section courses-section">
          <div className="container">
            <div className="section-heading centered">
              <h2>國高中課程</h2>
            </div>
            <div className="course-grid">
              <article className="course-card junior">
                <div className="course-top">
                  <b>國中部</b>
                </div>
                <div className="course-body">
                  <div className="subjects">
                    {['數學', '英文', '自然'].map((subject) => (
                      <span key={subject}>{subject}</span>
                    ))}
                  </div>
                  <ul>
                    {[
                      '理解觀念，不只反覆記憶答案',
                      '結合題型練習與錯誤檢討',
                      '依年級與程度討論合適安排',
                    ].map((item) => (
                      <li key={item}>
                        <Icon name="check" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
              <article className="course-card senior">
                <div className="course-top">
                  <b>高中部</b>
                </div>
                <div className="course-body">
                  <div className="subjects">
                    {['數學', '英文', '自然'].map((subject) => (
                      <span key={subject}>{subject}</span>
                    ))}
                  </div>
                  <ul>
                    {[
                      '觀念統整，銜接進階題型',
                      '針對段考與升學目標規劃準備方向',
                      '景美女中數學專班資訊歡迎洽詢',
                    ].map((item) => (
                      <li key={item}>
                        <Icon name="check" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="faq" className="section faq-section">
          <div className="container faq-grid">
            <div className="faq-copy">
              <h2>常見問題</h2>
            </div>
            <div className="accordion">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <div className={`faq-item ${isOpen ? 'open' : ''}`} key={faq.question}>
                    <button
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      type="button"
                    >
                      <span>Q{index + 1}</span>
                      <strong>{faq.question}</strong>
                      <i>
                        <Icon name="chevron" />
                      </i>
                    </button>
                    {isOpen && (
                      <div className="faq-answer">
                        <span>A</span>
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-pattern" />
          <div className="container contact-inner">
            <div className="contact-copy">
              <h2>聯絡我們</h2>
              <h4>別等到發成績單，才開始找方法</h4>
              <div className="contact-actions">
                <a className="button button-light" href={LINE_URL} rel="noreferrer" target="_blank">
                  <Icon name="line" />
                  LINE 諮詢
                </a>
                <a className="button button-ghost" href={PHONE_URL}>
                  <Icon name="phone" />
                  電話聯絡
                </a>
                <a className="button button-ghost" href={MAP_URL} rel="noreferrer" target="_blank">
                  <Icon name="map" />
                  Google 地圖導航
                </a>
                <a className="button button-ghost" href={FB_URL} rel="noreferrer" target="_blank">
                  <Icon name="facebook" />
                  FB 粉專
                </a>
              </div>
            </div>
            <div className="contact-card">
              <Brand />
              <div className="contact-divider" />
              <div className="contact-detail">
                <span><Icon name="map" /></span>
                <div>
                  <small>教室地址</small>
                  <strong>台北市文山區樟新街9號1樓</strong>
                </div>
              </div>
              <a className="contact-detail" href={PHONE_URL}>
                <span><Icon name="phone" /></span>
                <div>
                  <small>聯絡電話</small>
                  <strong>02-8661-5550</strong>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p><strong>景美天龍</strong>／天龍教育機構景美教室</p>
        </div>
      </footer>

      <div className="mobile-sticky" aria-label="快速聯絡">
        <a href={PHONE_URL}>
          <Icon name="phone" />
          <span>電話聯絡</span>
        </a>
        <a href={LINE_URL} rel="noreferrer" target="_blank">
          <Icon name="line" />
          <span>LINE 諮詢</span>
        </a>
      </div>
    </div>
  )
}

export default App
