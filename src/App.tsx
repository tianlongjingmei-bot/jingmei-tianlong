import { useEffect, useRef, useState, type ReactNode } from "react";

const LINE = "https://line.me/ti/p/nzyn3LD2FN";
const FACEBOOK = "https://www.facebook.com/Jingmeitianlong";
const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("台北市文山區樟新街9號1樓")}`;
const LOGO_SRC = "https://tianlongjingmei-bot.github.io/jingmei-tianlong/images/tian-long-logo.webp";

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
  {
    question: "孩子有補習，成績卻沒有明顯進步，是不是應該改成一對一教學？",
    answer: [
      "補習時間長，不一定代表學習效果好。有些學生在團體班中跟不上授課速度，有些學生則因為已經熟悉課程內容，無法獲得更進階的學習刺激。",
      "景美天龍一對一教學以學生個人的學習狀況為出發點，針對國文、英文、數學、自然及社會等學科，依照學生的理解程度、學習習慣及考試目標調整教學內容。讓補習不只是增加學習時間，而是更有方向地解決問題。",
    ],
  },
  {
    question: "台北市文山區、景美及新店地區，哪裡有國高中全科一對一教學？",
    answer: [
      "景美天龍位於台北市文山區樟新街9號1樓，提供國中一年級至高中三年級的一對一客製化課程諮詢。",
      "服務的學習需求包括國中國文、英文、數學、自然、理化、社會，以及高中國文、英文、數學A、數學B、物理、化學、生物、地球科學、歷史、地理與公民等科目。",
      "對於居住在景美、木柵、文山區、新店、寶橋及七張周邊的家庭，景美天龍提供不同於傳統團體班的個別化學習選擇。",
    ],
  },
  {
    question: "孩子數學成績一直不理想，一對一數學教學會比較適合嗎？",
    answer: [
      "數學學習困難可能來自基礎觀念不足、計算錯誤、無法理解題意，或是缺乏跨章節的整合能力。",
      "景美天龍一對一數學教學可依照國中數學、高中數學、數學A、數學B等不同階段的課程需求，從學生不熟悉的觀念開始，搭配基礎練習、段考題型、錯題分析與進階解題訓練。",
      "不論是國中數學跟不上、高一數學適應困難、高二數學觀念不熟悉，或是高三準備學測數學，都可以依個人程度規劃學習方向。",
    ],
  },
  {
    question: "英文單字背不起來、文法不熟、閱讀測驗常常錯，該怎麼加強？",
    answer: [
      "英文成績的提升，需要同時理解單字、文法、句型及文章閱讀，而不是只依靠大量背誦。",
      "景美天龍一對一英文教學可依照學生程度安排國中英文文法、單字、閱讀理解、高中英文長篇閱讀、克漏字、翻譯及英文寫作等學習內容。",
      "無論是準備國中會考英文、高中段考、學測英文，或希望加強英文基礎，都可以針對個人的學習弱點進行課程規劃。",
    ],
  },
  {
    question: "國中自然理化、高中物理與化學太難，有專門的一對一教學嗎？",
    answer: [
      "自然科不只是記憶公式，更需要理解科學原理、實驗概念及題目之間的關聯。",
      "景美天龍可針對國中自然、生物、理化、地球科學，以及高中物理、化學、生物、地球科學等學科需求，安排個別化學習內容。",
      "透過觀念理解、圖表分析、公式應用、計算練習及題型整理，協助學生改善自然科學習困難，並依照段考、會考、學測或分科測驗的目標進行複習。",
    ],
  },
  {
    question: "國文與社會科也需要補習嗎？可以選擇一對一教學嗎？",
    answer: [
      "國文及社會科並不只是背誦科目，也需要閱讀理解、資料判讀、知識整理及邏輯分析能力。",
      "國文課程可針對閱讀測驗、文言文、古文理解、國學常識及寫作等需求進行加強；社會科則可依照歷史、地理、公民等不同學科，安排重點觀念整理、圖表判讀及素養題型練習。",
      "如果學生在國中會考、高中段考、學測或分科測驗中有特定科目的加強需求，也歡迎向景美天龍諮詢一對一課程。",
    ],
  },
  {
    question: "孩子已經是班上前幾名，還有必要參加一對一教學嗎？",
    answer: [
      "一對一教學不只是補救教學，更可以成為高程度學生突破學習瓶頸的方式。",
      "對於成績優秀、校排前段、希望挑戰高難度題型或超前學習的學生，課程可以減少已經熟悉的內容，將更多學習時間投入進階觀念、跨章節整合、解題效率及高層次思考。",
      "無論是國中生以建國中學、北一女中、師大附中等理想高中為目標，或高中生希望爭取繁星推薦、挑戰頂尖大學及理想科系，都可以依照個人能力與目標討論進階學習計畫。",
    ],
  },
  {
    question: "國中升高中、高一課程突然變難，可以提前準備嗎？",
    answer: [
      "國中與高中之間的學習落差，尤其容易出現在英文、數學及自然科。高中課程不僅內容增加，題目也更加重視理解、推理與整合能力。",
      "景美天龍一對一教學可針對國三升高一、高一新生、高二選組及高三升學等不同學習階段，安排銜接課程、先修課程、學科複習或進階學習。",
      "透過提前熟悉高中課程與學習方式，協助學生建立適合自己的讀書節奏，減少升學階段的適應困難。",
    ],
  },
  {
    question: "景美女中學生想提升段考成績、校排及繁星排名，有適合的補習方式嗎？",
    answer: [
      "景美天龍鄰近景美女中，距離學校步行約3分鐘，是景美女中學生可以考慮的課後學習選擇。",
      "除了景美女中相關團體課程，一對一教學也可以依照學生的校內進度、教材版本、段考範圍及個人程度安排學習內容。",
      "無論是高一英文數學、高二數學與自然科、高三學測複習，或希望提升校內成績、維持校排及準備繁星推薦，都可以依照學生的需求討論適合的課程。",
    ],
  },
  {
    question: "萬芳高中、景文高中、新店高中的學生，可以依照自己的學校進度上課嗎？",
    answer: [
      "不同高中與高職的教學進度、教材版本、段考內容及升學方向有所差異，一對一教學的特色，就是能夠依照學生的實際學習需求調整課程。",
      "景美天龍歡迎萬芳高中、景文高中、新店高中及周邊高中職學生，針對學校課程、弱科加強及升學目標進行個別指導課程諮詢。",
      "學生可以提供目前的課本、學校講義、考卷及希望改善的學科，作為討論課程內容的參考。",
    ],
  },
  {
    question: "實踐國中、景美國中、木柵國中的學生，如何規劃段考與會考複習？",
    answer: [
      "國中三年的學習具有連續性。國一需要建立基礎，國二面對課程難度提升，國三則需要同時兼顧學校進度與會考總複習。",
      "景美天龍提供實踐國中、景美國中、木柵國中及周邊國中學生個別化課程諮詢，依照學校段考範圍及學生程度，安排國文、英文、數學、自然與社會科的學習計畫。",
      "無論是希望改善單科成績、維持班排名，還是以國中教育會考5A、理想高中為目標，都可以依照不同需求調整課程方向。",
    ],
  },
  {
    question: "準備會考、學測、分科測驗，可以只補自己需要加強的科目嗎？",
    answer: [
      "可以。一對一教學不必所有科目都採用相同的學習方式，而是可以依照學生的升學目標，選擇需要加強的學科。",
      "例如國三學生針對會考數學、英文及自然科進行加強；高三學生依照目標校系，選擇學測國文、英文、數學A、數學B、自然或社會科；準備分科測驗的學生，則可以依考試採計科目安排相關課程。",
      "將有限的學習時間運用在真正需要加強的科目，是個人化學習的重要價值。",
    ],
  },
  {
    question: "一對一家教、到府家教與補習班個別指導，家長應該如何選擇？",
    answer: [
      "選擇一對一教學時，除了考慮費用，也應該了解課程內容、教學環境、上課時間、學習目標，以及學生是否能適應教學方式。",
      "到府家教具有地點上的便利性，而補習班的一對一教學則提供固定的學習場所及課程諮詢窗口。",
      "如果家長正在比較文山區家教、景美家教、新店家教、一對一補習班或國高中個別指導課程，歡迎先與景美天龍討論孩子目前的學習需求，再選擇適合的方式。",
    ],
  },
  {
    question: "住在新店寶橋、七張捷運站、景美捷運站或木柵附近，如何前往景美天龍？",
    answer: [
      "景美天龍位於台北市文山區樟新街9號1樓，鄰近景美女中及周邊消防局一帶。",
      "對於居住在景美、木柵、實踐國中周邊、新店寶橋及七張地區的學生，可依照日常通勤路線規劃課後前往景美天龍的交通方式。",
      "搭乘台北捷運綠線（松山新店線）的學生，也可以利用景美捷運站或七張捷運站搭配公車等交通方式前往，實際路線及所需時間視出發位置而定。",
      "地址：台北市文山區樟新街9號1樓",
      "電話：(02) 8661-5550",
    ],
  },
  {
    question: "如何開始景美天龍一對一課程？費用與上課時間如何安排？",
    answer: [
      "家長及學生可以先透過景美天龍官方LINE或電話聯繫，提供目前就讀的學校、年級、希望加強的科目、學習狀況及可配合的上課時間。",
      "不論是短期段考加強、長期學科培養、弱科補救、超前學習，或會考、學測與分科測驗準備，都可以進一步討論課程安排。",
      "一對一教學費用會依照年級、科目、課程需求及上課時數有所不同，實際收費與課程時間以諮詢結果為準。",
      "景美天龍相信，學習不應該只有一種標準答案。找到適合自己的方法，才能讓每一份努力更有方向。",
    ],
  },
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
                  src="https://tianlongjingmei-bot.github.io/jingmei-tianlong/images/students.webp"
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
                <a href="https://jingmei-qiyu-english.axialhouse67.chatgpt.site/" target="_blank" rel="noopener noreferrer" style={{color:"#943955",fontWeight:700,textDecoration:"underline",textUnderlineOffset:"4px"}}>景美天龍琦遇英文｜高中英文與學測課程 ↗</a>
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
                    src="https://tianlongjingmei-bot.github.io/jingmei-tianlong/images/one-on-one.webp"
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
          <div className="container" data-reveal>
            <div className="faq-heading">
              <div className="kicker">04 / GOOD QUESTIONS</div>
              <h2>每一種程度，都有適合自己的學習方式。</h2>
              <p>關於學習、成績與升學，你想知道的，我們都在這裡回答。</p>
              <span>景美天龍｜台北市文山區國高中一對一客製化教學</span>
            </div>
            <div className="faq-list">
              {faqs.map(({ question, answer }, index) => (
                <article className="faq-item" key={question}>
                  <div className="faq-question">
                    <span className="question-number">Q{index + 1}</span>
                    <h3>{question}</h3>
                  </div>
                  <div className="faq-answer">
                    {answer.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="faq-cta">
              <p>還有其他學習問題？歡迎直接和我們聊聊。</p>
              <ExternalLink className="button button-primary">
                <Icon name="chat" size={19} /> LINE 課程諮詢 <Icon name="arrow" size={17} />
              </ExternalLink>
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
