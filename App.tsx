import { useEffect, useRef, useState, type ReactNode } from "react";

const LINE = "https://line.me/ti/p/nzyn3LD2FN";
const FACEBOOK = "https://www.facebook.com/Jingmeitianlong";
const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("台北市文山區樟新街9號1樓")}`;
const LOGO_SRC = "/images/tian-long-logo.webp";

function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    book: (
      <>
        <path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14" />
        <path d="M6 9h3m6 0h3" />
      </>
    ),
    chat: (
      <>
        <path d="M21 11a9 9 0 0 1-9 9H3l1.5-4A9 9 0 1 1 21 11Z" />
        <path d="M8 11h.01M12 11h.01M16 11h.01" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <path d="m12 12 8-8" />
      </>
    ),
    heart: <path d="m12 20-8-8C-2 5 7-1 12 6c5-7 14-1 8 6Z" />,
    spark: <path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z" />,
    cap: (
      <>
        <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v7" />
      </>
    ),
    person: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    chart: (
      <>
        <path d="M4 3v17h17M8 15l4-5 4 2 5-7" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M7 3v4m10-4v4M3 11h18m-13 5h2m4 0h2" />
      </>
    ),
    phone: <path d="m7 3 3 5-3 3c2 3 3 4 6 6l3-3 5 3c-1 7-7 4-11 1C5 15-1 6 7 3Z" />,
    facebook: <path d="M14 22V13h3l1-4h-4V6c0-1 1-2 2-2h2V1h-3c-4 0-5 2-5 5v3H7v4h3v9" />,
    image: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8" cy="8" r="1.5" />
        <path d="m3 17 6-6 4 4 3-3 5 5" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || paths.spark}
    </svg>
  );
}

function ExternalLink({
  href = LINE,
  className = "",
  children,
}: {
  href?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only">（另開新視窗）</span>
    </a>
  );
}

function Brand() {
  return (
    <a href="#home" className="brand" aria-label="景美天龍，回到首頁">
      <img
        className="original-logo"
        src={LOGO_SRC}
        alt="景美天龍 LOGO"
        width="1414"
        height="2000"
      />
      <span className="brand-name">
        景美天龍<span>國高中專業升學輔導</span>
      </span>
    </a>
  );
}

const features = [
  {
    icon: "person",
    title: "上台老師親自授課",
    text: "絕對了解學生需求，非大學生授課。一對一就是一對一，而非一對三。",
  },
  {
    icon: "book",
    title: "專屬學習規劃",
    text: "從學生目前的學習程度與目標出發，規劃合適的教學內容，不必完全受限於團體課程進度。",
  },
  {
    icon: "target",
    title: "精準找出學習弱點",
    text: "透過課堂互動、題目練習及錯誤分析，了解學生容易卡住的觀念，針對問題進行補強。",
  },
  {
    icon: "chat",
    title: "充分互動，即時解惑",
    text: "在一對一的學習環境中，學生能更自在地提出疑問，老師也能依照理解狀況即時調整說明方式。",
  },
  {
    icon: "chart",
    title: "追蹤學習狀況，持續調整",
    text: "透過練習成果與學習表現，檢視觀念是否真正理解，並依照學生的進步狀況調整後續學習方向。",
  },
  {
    icon: "calendar",
    title: "課程不綁約，學習安排更有彈性",
    subtitle: "學習由你決定，不被長期合約限制。",
    text: "景美天龍重視每位學生不同階段的學習需求，因此一對一課程採不綁約方式，讓學生能依照自己的學習目標、課業狀況及時間安排，彈性規劃學習。",
    extra: "無論是短期段考加強、特定章節補強，或持續性的學科輔導，都能找到適合自己的學習節奏。",
  },
];
const suitable = [
  "基礎較弱，希望重新建立完整觀念的學生",
  "學校進度較快，需要額外協助的學生",
  "有特定章節或題型需要加強的學生",
  "希望針對段考進行重點準備的學生",
  "已有一定基礎，希望挑戰進階題型的學生",
  "在團體課程中比較不敢發問的學生",
];
const faqs = [
  [
    "景美天龍提供哪些課程？",
    "主要提供國中與高中階段的英文、數學及自然等學科課程，詳細開班資訊可透過 LINE 洽詢。",
  ],
  [
    "一對一教學和一般團體班有什麼不同？",
    "一對一教學可以依學生的程度、學習需求與目標，更有彈性地安排課程內容，將重點放在個人需要加強的部分。",
  ],
  [
    "如果不知道自己適合哪種課程怎麼辦？",
    "可以先與我們聯絡，說明目前年級、學習情況及希望改善的問題，再進一步討論合適的學習安排。",
  ],
  [
    "如何了解一對一教學的時間與費用？",
    "歡迎透過官方 LINE 或電話詢問，實際課程安排與收費依諮詢內容說明。",
  ],
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.06 },
    );
    root.current?.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={root}>
      <a href="#main" className="skip-link">
        跳至主要內容
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav
            id="main-navigation"
            className={`navigation ${menuOpen ? "open" : ""}`}
            aria-label="主要導覽"
            onKeyDown={(event) => {
              if (event.key === "Escape") setMenuOpen(false);
            }}
          >
            {[
              ["關於天龍", "#about"],
              ["國中部", "#junior"],
              ["高中部", "#senior"],
              ["一對一教學", "#individual"],
              ["常見問題", "#faq"],
              ["聯絡我們", "#contact"],
            ].map(([text, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {text}
              </a>
            ))}
          </nav>
          <ExternalLink className="button button-primary header-cta">
            <Icon name="chat" size={17} /> 課程諮詢
          </ExternalLink>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "關閉選單" : "開啟選單"}
            aria-controls="main-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow">
                <span /> 在景美，找到適合自己的學習步調
              </div>
              <h1>
                每個學生，
                <br />
                都值得擁有
                <br />
                <span>最適合自己的</span>
                <br />
                學習方式。
              </h1>
              <p>
                從基礎建立到進階突破，景美天龍陪伴每位學生找到適合自己的學習節奏，讓努力更有方向，讓進步逐漸看得見。
              </p>
              <div className="actions">
                <a className="button button-primary" href="#courses">
                  了解我們的課程 <Icon name="arrow" size={18} />
                </a>
                <ExternalLink className="button button-white">
                  <Icon name="chat" size={19} /> LINE 預約課程諮詢
                </ExternalLink>
              </div>
              <div className="hero-note">
                <Icon name="check" size={15} /> 國中・高中・一對一個別化教學
              </div>
            </div>
            <div className="hero-visual">
              <div className="visual-caption">EVERY STUDENT. THEIR OWN WAY.</div>
              <div className="school-photo hero-photo">
                <img
                  src="/images/students.webp"
                  alt="三位學生在明亮教室中一起討論課業"
                  width="1200"
                  height="896"
                  fetchPriority="high"
                />
              </div>
              <div className="visual-note">
                <span>
                  <Icon name="heart" />
                </span>
                <div>
                  理解每個不同，
                  <br />
                  <strong>陪伴每一步成長。</strong>
                </div>
              </div>
              <div className="one-badge">
                <strong>
                  1<span>：</span>1
                </strong>
                <span>以你為中心的學習</span>
              </div>
              <span className="visual-spark">
                <Icon name="spark" size={48} />
              </span>
            </div>
          </div>
          <div className="container values-strip">
            {[
              ["book", "觀念先行", "理解，比記住答案更重要"],
              ["target", "適性教學", "讓努力用在真正需要的地方"],
              ["heart", "用心陪伴", "看見每個學生的成長節奏"],
            ].map(([icon, title, text]) => (
              <div key={title}>
                <span className="value-icon">
                  <Icon name={icon} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-grid" data-reveal>
            <div>
              <div className="kicker">01 / ABOUT TIAN LONG</div>
              <h2>
                不只是補習，
                <br />
                更在乎每一步的<span className="pink-underline">成長。</span>
              </h2>
              <div className="about-signature">
                在地陪伴，用心教學。
                <Icon name="spark" size={20} />
              </div>
            </div>
            <div className="prose">
              <p>景美天龍位於台北市文山區，專注於國中與高中階段的學科教育及升學輔導。</p>
              <p>
                我們相信，學習不該只是反覆練習與追趕進度，而是讓學生真正理解知識、建立觀念，並逐步培養獨立思考與解決問題的能力。
              </p>
              <p>
                每個學生都有不同的學習方式與成長節奏。景美天龍重視師生互動、學習過程及個別需求，透過有系統的教學安排、觀念建立與題型練習，協助學生面對不同階段的學習挑戰。
              </p>
              <p>
                我們希望每位來到天龍的學生，不只是為了下一次考試做準備，更能建立長期受用的學習能力。
              </p>
            </div>
          </div>
        </section>

        <section className="section courses-section" id="courses">
          <div className="container" data-reveal>
            <div className="section-heading">
              <div>
                <div className="kicker">02 / FIND YOUR PATH</div>
                <h2>
                  不同階段，<span>同樣用心。</span>
                </h2>
              </div>
              <p>
                從打穩基礎到進階突破，
                <br />
                每一段學習，都有適合的起點。
              </p>
            </div>
            <div className="course-grid">
              <article className="course-card blue" id="junior">
                <div className="card-top">
                  <span className="icon-tile">
                    <Icon name="book" size={29} />
                  </span>
                  <span>JUNIOR HIGH</span>
                </div>
                <h3>國中部課程</h3>
                <p className="course-lead">把觀念打穩，讓學習更有自信。</p>
                <p>
                  以英文、數學及自然等學科為核心，從基礎觀念、校內段考到會考準備，循序建立理解與解題能力。
                </p>
                <div className="tags">
                  <span>國一・國二・國三</span>
                  <span>基礎建立</span>
                  <span>會考準備</span>
                </div>
                <ul className="course-points">
                  <li>理解觀念，不只反覆記憶答案</li>
                  <li>結合題型練習與錯誤檢討</li>
                  <li>依年級與程度討論合適安排</li>
                </ul>
                <ExternalLink className="card-link">
                  諮詢國中部課程 <Icon name="arrow" size={18} />
                </ExternalLink>
              </article>
              <article className="course-card pink" id="senior">
                <div className="card-top">
                  <span className="icon-tile">
                    <Icon name="cap" size={29} />
                  </span>
                  <span>SENIOR HIGH</span>
                </div>
                <h3>高中部課程</h3>
                <p className="course-lead">掌握學習方向，為理想踏實準備。</p>
                <p>
                  銜接高中英文、數學及自然等學科的深度，兼顧校內課業與升學準備，逐步培養進階思考與整合能力。
                </p>
                <div className="tags">
                  <span>高一・高二・高三</span>
                  <span>高中課業輔導</span>
                  <span>升學準備</span>
                </div>
                <ul className="course-points">
                  <li>觀念統整，銜接進階題型</li>
                  <li>針對段考與升學目標規劃準備方向</li>
                  <li>景美女中數學專班資訊歡迎洽詢</li>
                </ul>
                <ExternalLink className="card-link">
                  諮詢高中部課程 <Icon name="arrow" size={18} />
                </ExternalLink>
              </article>
            </div>
            <p className="section-footnote">實際開班科目、時段與費用，請透過官方 LINE 洽詢。</p>
          </div>
        </section>

        <section className="section individual-section" id="individual">
          <div className="container">
            <div className="individual-heading" data-reveal>
              <div className="kicker">03 / ONE STUDENT. ONE UNIQUE PATH.</div>
              <span className="section-pill">一對一個別化教學</span>
              <h2>
                <span className="sr-only">一對一個別化教學｜</span>讓教學，
                <br className="mobile-only" />
                真正回到<span className="pink-underline">學生身上。</span>
              </h2>
              <p>
                不必勉強自己追上別人的速度，
                <br className="mobile-only" />
                找到適合自己的方法，才能走得更穩、更遠。
              </p>
            </div>
            <div className="individual-intro" data-reveal>
              <div className="teaching-visual">
                <div className="school-photo">
                  <img
                    src="/images/one-on-one.webp"
                    alt="老師與學生面對面進行一對一課業指導"
                    width="1448"
                    height="1086"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="teaching-label">
                  <Icon name="person" size={22} />
                  <span>
                    真正的一對一<strong>上台老師親自授課</strong>
                  </span>
                </div>
              </div>
              <div className="prose">
                <p>
                  在團體課程中，學生經常需要配合共同的教學進度，但每位學生的理解能力、基礎程度與學習困難都不相同。
                </p>
                <p>
                  有人需要重新建立基礎，有人已經掌握觀念，卻難以突破進階題型；也有人需要針對特定章節、段考範圍或個人弱點進行加強。
                </p>
                <p>因此，景美天龍規劃一對一個別化教學，讓教學內容更貼近學生的實際需求。</p>
                <p>
                  透過個別學習狀況了解、專屬課程安排、觀念解析與練習檢討，將學習時間集中在最需要改善的地方。
                </p>
                <p className="emphasis">
                  一對一教學不是單純增加上課時間，而是希望讓每一次學習都更有方向。
                </p>
                <ExternalLink className="text-link">
                  聊聊適合你的一對一課程 <Icon name="arrow" size={18} />
                </ExternalLink>
              </div>
            </div>
            <div className="features-heading" data-reveal>
              <span>六個用心，為一個獨一無二的你。</span>
              <span>THE DIFFERENCE IS PERSONAL</span>
            </div>
            <div className="feature-grid">
              {features.map((feature, index) => (
                <article
                  className={`feature-card feature-${index + 1}`}
                  key={feature.title}
                  data-reveal
                >
                  <div className="feature-top">
                    <span className="icon-tile">
                      <Icon name={feature.icon} size={25} />
                    </span>
                    <span>特色 {String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{feature.title}</h3>
                  {feature.subtitle && <p className="feature-subtitle">{feature.subtitle}</p>}
                  <p>{feature.text}</p>
                  {feature.extra && <p>{feature.extra}</p>}
                </article>
              ))}
            </div>
            <div className="suitable-panel" data-reveal>
              <div>
                <div className="kicker">IS THIS FOR YOU?</div>
                <h3>
                  誰適合
                  <br className="desktop-only" />
                  一對一教學？
                </h3>
                <p>
                  不需要先變得更好，
                  <br />
                  只需要找到適合的方法。
                </p>
              </div>
              <ul>
                {suitable.map((text) => (
                  <li key={text}>
                    <span>
                      <Icon name="check" size={14} />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="individual-cta" data-reveal>
              <Icon name="spark" size={26} />
              <h3>
                同樣的學習時間，
                <br className="mobile-only" />
                找到更適合自己的學習方向。
              </h3>
              <ExternalLink className="button button-primary">
                <Icon name="chat" size={20} /> 諮詢一對一課程 <Icon name="arrow" size={18} />
              </ExternalLink>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container faq-layout" data-reveal>
            <div>
              <div className="kicker">04 / GOOD QUESTIONS</div>
              <h2>
                你的疑問，
                <br />
                我們放在心上。
              </h2>
              <p>常見問題 FAQ</p>
              <ExternalLink className="text-link">
                還有其他問題？歡迎聊聊 <Icon name="arrow" size={17} />
              </ExternalLink>
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer], index) => (
                <details key={question}>
                  <summary>
                    <span className="question-number">Q{index + 1}</span>
                    <span>{question}</span>
                    <span className="faq-plus">
                      <Icon name="plus" size={18} />
                    </span>
                  </summary>
                  <div className="faq-answer">
                    <p>{answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="container contact-grid" data-reveal>
            <div className="contact-intro">
              <div className="kicker">05 / LET’S TAKE THE NEXT STEP</div>
              <h2>
                你的下一步，
                <br />
                <span>從這裡開始。</span>
              </h2>
              <p>
                不論是想打穩基礎、突破學習瓶頸，或尋找更適合自己的教學方式，都歡迎與景美天龍聯絡，讓我們一起找出適合的學習方向。
              </p>
              <ExternalLink className="button button-primary">
                <Icon name="chat" size={20} /> LINE 課程諮詢 <Icon name="arrow" size={18} />
              </ExternalLink>
              <span className="contact-small">先聊聊學習需求，再一起找到方向。</span>
            </div>
            <div className="contact-card">
              <span className="contact-tag">你的鄰里學習夥伴</span>
              <h3>景美天龍</h3>
              <p className="institution">天龍教育機構景美教室</p>
              <address>
                <div>
                  <Icon name="pin" size={20} />
                  <ExternalLink href={MAP}>台北市文山區樟新街9號1樓</ExternalLink>
                </div>
                <div>
                  <Icon name="phone" size={19} />
                  <a href="tel:0286615550">02-8661-5550</a>
                </div>
              </address>
              <div className="contact-buttons">
                <ExternalLink className="contact-button">
                  <Icon name="chat" size={18} /> LINE 課程諮詢
                </ExternalLink>
                <a className="contact-button" href="tel:0286615550">
                  <Icon name="phone" size={18} /> 電話聯絡
                </a>
                <ExternalLink href={MAP} className="contact-button">
                  <Icon name="pin" size={18} /> Google 地圖導航
                </ExternalLink>
                <ExternalLink href={FACEBOOK} className="contact-button">
                  <Icon name="facebook" size={18} /> Facebook 粉絲專頁
                </ExternalLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="container footer-main">
          <Brand />
          <p>理解每個不同，陪伴每一步成長。</p>
          <a href="#home">回到頂端 ↑</a>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} 景美天龍・天龍教育機構景美教室</span>
          <span>
            台北市文山區樟新街9號1樓 <a href="tel:0286615550">02-8661-5550</a>
          </span>
        </div>
      </footer>
      <div className="mobile-actions">
        <a href="tel:0286615550" aria-label="電話聯絡景美天龍">
          <Icon name="phone" size={20} />
        </a>
        <ExternalLink>
          <Icon name="chat" size={20} /> LINE 預約課程諮詢 <Icon name="arrow" size={17} />
        </ExternalLink>
      </div>
    </div>
  );
}
