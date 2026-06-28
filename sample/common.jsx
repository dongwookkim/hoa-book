// ============================================================
// 공통 컴포넌트
// ============================================================
const { useState, useEffect, useRef, useMemo } = React;

// ---------- Book Cover Art (SVG illustrations) ----------
const CoverArt = ({ type, palette }) => {
  switch (type) {
    case "cloud-bread":
      return (
        <svg viewBox="0 0 100 100" style={{width:'100%',height:'100%'}}>
          <circle cx="80" cy="20" r="10" fill="#FFD27A" />
          <ellipse cx="30" cy="40" rx="22" ry="11" fill="#FFFFFF" opacity="0.9"/>
          <ellipse cx="55" cy="50" rx="28" ry="13" fill="#FFFFFF" opacity="0.85"/>
          <ellipse cx="35" cy="60" rx="20" ry="9" fill="#FFFFFF"/>
          <g transform="translate(38 65)">
            <ellipse cx="0" cy="0" rx="8" ry="5" fill="#5C3327"/>
            <circle cx="-3" cy="-3" r="1" fill="#FFF"/>
            <circle cx="3" cy="-3" r="1" fill="#FFF"/>
            <ellipse cx="-7" cy="-2" rx="2" ry="3" fill="#5C3327"/>
            <ellipse cx="7" cy="-2" rx="2" ry="3" fill="#5C3327"/>
          </g>
        </svg>
      );
    case "candy":
      return (
        <svg viewBox="0 0 100 100" style={{width:'100%',height:'100%'}}>
          <circle cx="30" cy="35" r="10" fill="#E26B4F"/>
          <circle cx="55" cy="28" r="8" fill="#6FB07F"/>
          <circle cx="72" cy="42" r="11" fill="#E8B65A"/>
          <circle cx="42" cy="55" r="9" fill="#BC8FA3"/>
          <circle cx="65" cy="65" r="10" fill="#A9C5D8"/>
          <circle cx="28" cy="70" r="7" fill="#D49AB4"/>
          <circle cx="30" cy="35" r="3" fill="#FFF" opacity="0.6"/>
          <circle cx="72" cy="42" r="3" fill="#FFF" opacity="0.6"/>
          <circle cx="55" cy="28" r="2" fill="#FFF" opacity="0.6"/>
        </svg>
      );
    case "doll-poop":
      return (
        <svg viewBox="0 0 100 100" style={{width:'100%',height:'100%'}}>
          <ellipse cx="50" cy="85" rx="40" ry="6" fill="#9BAA7F" opacity="0.4"/>
          <g transform="translate(35 50)">
            <path d="M5,30 Q-5,15 5,5 Q15,-3 22,8 Q32,12 25,25 Q28,32 18,33 Q10,35 5,30Z" fill="#7A5A3A"/>
            <ellipse cx="9" cy="18" rx="1.5" ry="2" fill="#1A1208"/>
            <ellipse cx="20" cy="18" rx="1.5" ry="2" fill="#1A1208"/>
          </g>
          <g transform="translate(60 30)">
            <path d="M0,15 Q-3,8 0,2 Q3,-2 6,2 Q10,5 8,12 Q9,18 4,18 Q-1,18 0,15Z" fill="#F5C84B"/>
            <circle cx="3" cy="8" r="2" fill="#F08F36"/>
          </g>
          <line x1="65" y1="50" x2="65" y2="80" stroke="#5B7A4A" strokeWidth="2"/>
        </svg>
      );
    case "moon-hello":
      return (
        <svg viewBox="0 0 100 100" style={{width:'100%',height:'100%'}}>
          <circle cx="50" cy="40" r="22" fill="#FFE6B8"/>
          <circle cx="44" cy="35" r="3" fill="#FFD27A" opacity="0.6"/>
          <circle cx="55" cy="42" r="2" fill="#FFD27A" opacity="0.6"/>
          <g fill="#FFE6B8">
            <circle cx="15" cy="20" r="0.8"/>
            <circle cx="80" cy="25" r="1"/>
            <circle cx="25" cy="55" r="0.7"/>
            <circle cx="85" cy="60" r="0.9"/>
            <circle cx="10" cy="75" r="0.8"/>
            <circle cx="90" cy="80" r="0.7"/>
          </g>
          <g transform="translate(35 78)" fill="#4A3A6B">
            <rect x="0" y="0" width="30" height="8"/>
            <polygon points="0,0 15,-10 30,0"/>
          </g>
        </svg>
      );
    case "monsters":
      return (
        <svg viewBox="0 0 100 100" style={{width:'100%',height:'100%'}}>
          <g transform="translate(20 30)">
            <ellipse cx="30" cy="35" rx="32" ry="28" fill="#8FAE6B"/>
            <circle cx="20" cy="28" r="6" fill="#FFFDF7"/>
            <circle cx="40" cy="28" r="6" fill="#FFFDF7"/>
            <circle cx="20" cy="28" r="3" fill="#1A1208"/>
            <circle cx="40" cy="28" r="3" fill="#1A1208"/>
            <path d="M15,45 L20,52 L25,45 L30,52 L35,45 L40,52 L45,45" stroke="#1A1208" strokeWidth="2" fill="none"/>
            <path d="M2,15 L8,5 L14,15" fill="#8FAE6B"/>
            <path d="M46,15 L52,5 L58,15" fill="#8FAE6B"/>
          </g>
        </svg>
      );
    case "apple":
      return (
        <svg viewBox="0 0 100 100" style={{width:'100%',height:'100%'}}>
          <path d="M50,30 Q25,30 25,55 Q25,85 50,85 Q75,85 75,55 Q75,30 50,30Z" fill="#D62D2D"/>
          <path d="M50,32 Q35,32 32,50" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.4" strokeLinecap="round"/>
          <path d="M50,30 Q50,22 55,18 Q60,22 58,28" stroke="#5B7A4A" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <ellipse cx="62" cy="22" rx="6" ry="3" fill="#8FAE6B" transform="rotate(30 62 22)"/>
        </svg>
      );
    case "circle":
      return (
        <svg viewBox="0 0 100 100" style={{width:'100%',height:'100%'}}>
          <path d="M50,50 m-30,0 a30,30 0 1,1 60,0 a30,30 0 1,1 -55,12 z" fill="none" stroke="#4A382B" strokeWidth="3"/>
          <path d="M22,62 L42,50" stroke="#4A382B" strokeWidth="2" strokeLinecap="round"/>
          <path d="M77,50 L42,50" stroke="#4A382B" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="50" cy="50" r="1" fill="#4A382B"/>
        </svg>
      );
    case "bear-hunt":
      return (
        <svg viewBox="0 0 100 100" style={{width:'100%',height:'100%'}}>
          <path d="M0,75 Q20,70 30,75 Q45,72 60,75 Q80,70 100,75 L100,100 L0,100 Z" fill="#4F6F87"/>
          <g transform="translate(40 38)">
            <circle cx="10" cy="20" r="14" fill="#3D3024"/>
            <circle cx="3" cy="9" r="6" fill="#3D3024"/>
            <circle cx="17" cy="9" r="6" fill="#3D3024"/>
            <circle cx="6" cy="17" r="2" fill="#FFD27A"/>
            <circle cx="14" cy="17" r="2" fill="#FFD27A"/>
            <ellipse cx="10" cy="25" rx="3" ry="2" fill="#1A1208"/>
          </g>
          <g fill="#FFFDF7" opacity="0.7">
            <circle cx="20" cy="25" r="1"/>
            <circle cx="80" cy="20" r="1.2"/>
            <circle cx="15" cy="45" r="0.8"/>
            <circle cx="85" cy="55" r="0.8"/>
          </g>
        </svg>
      );
    case "cat":
      return (
        <svg viewBox="0 0 100 100" style={{width:'100%',height:'100%'}}>
          <circle cx="80" cy="20" r="8" fill="#FFE6B8" opacity="0.7"/>
          <g transform="translate(30 35)">
            <ellipse cx="20" cy="30" rx="22" ry="18" fill="#3D3024"/>
            <polygon points="5,15 0,3 12,12" fill="#3D3024"/>
            <polygon points="35,15 40,3 28,12" fill="#3D3024"/>
            <ellipse cx="10" cy="25" rx="3" ry="5" fill="#F5C84B"/>
            <ellipse cx="30" cy="25" rx="3" ry="5" fill="#F5C84B"/>
            <circle cx="10" cy="26" r="1" fill="#1A1208"/>
            <circle cx="30" cy="26" r="1" fill="#1A1208"/>
            <path d="M16,35 L20,37 L24,35" stroke="#1A1208" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <path d="M0,30 L-8,28 M0,33 L-8,33 M40,30 L48,28 M40,33 L48,33" stroke="#3D3024" strokeWidth="0.8" strokeLinecap="round"/>
          </g>
        </svg>
      );
    case "caterpillar":
      return (
        <svg viewBox="0 0 100 100" style={{width:'100%',height:'100%'}}>
          <circle cx="80" cy="20" r="6" fill="#FFE6B8"/>
          <g transform="translate(15 50)">
            <circle cx="10" cy="10" r="9" fill="#D62D2D"/>
            <circle cx="22" cy="10" r="9" fill="#5B7A4A"/>
            <circle cx="34" cy="10" r="9" fill="#5B7A4A"/>
            <circle cx="46" cy="10" r="9" fill="#5B7A4A"/>
            <circle cx="58" cy="10" r="9" fill="#5B7A4A"/>
            <circle cx="70" cy="10" r="9" fill="#5B7A4A"/>
            <circle cx="6" cy="8" r="1.5" fill="#FFFFFF"/>
            <circle cx="11" cy="8" r="1.5" fill="#FFFFFF"/>
            <circle cx="6" cy="8" r="0.8" fill="#1A1208"/>
            <circle cx="11" cy="8" r="0.8" fill="#1A1208"/>
            <line x1="6" y1="3" x2="3" y2="-3" stroke="#1A1208" strokeWidth="0.8"/>
            <line x1="11" y1="3" x2="14" y2="-3" stroke="#1A1208" strokeWidth="0.8"/>
            <circle cx="3" cy="-3" r="1.2" fill="#1A1208"/>
            <circle cx="14" cy="-3" r="1.2" fill="#1A1208"/>
          </g>
        </svg>
      );
    case "rabbits":
      return (
        <svg viewBox="0 0 100 100" style={{width:'100%',height:'100%'}}>
          <circle cx="78" cy="22" r="10" fill="#FFFDF7"/>
          <g transform="translate(50 55)" fill="#A98968">
            <ellipse cx="0" cy="0" rx="14" ry="11"/>
            <ellipse cx="-7" cy="-12" rx="2.5" ry="8"/>
            <ellipse cx="-2" cy="-13" rx="2.5" ry="8"/>
            <circle cx="-4" cy="-3" r="1" fill="#1A1208"/>
            <circle cx="3" cy="-3" r="1" fill="#1A1208"/>
            <circle cx="-1" cy="2" r="1" fill="#5C3327"/>
          </g>
          <g transform="translate(28 70)" fill="#D6B898">
            <ellipse cx="0" cy="0" rx="9" ry="7"/>
            <ellipse cx="-4" cy="-8" rx="1.5" ry="5"/>
            <ellipse cx="-1" cy="-9" rx="1.5" ry="5"/>
            <circle cx="-2.5" cy="-2" r="0.7" fill="#1A1208"/>
            <circle cx="2" cy="-2" r="0.7" fill="#1A1208"/>
          </g>
        </svg>
      );
    case "watermelon":
      return (
        <svg viewBox="0 0 100 100" style={{width:'100%',height:'100%'}}>
          <path d="M10,55 A45,45 0 0,1 90,55 Z" fill="#5B7A4A"/>
          <path d="M14,55 A42,42 0 0,1 86,55 Z" fill="#FFFFFF"/>
          <path d="M18,55 A38,38 0 0,1 82,55 Z" fill="#E26B4F"/>
          <g fill="#1A1208">
            <ellipse cx="35" cy="48" rx="1.5" ry="3"/>
            <ellipse cx="50" cy="42" rx="1.5" ry="3"/>
            <ellipse cx="65" cy="48" rx="1.5" ry="3"/>
            <ellipse cx="45" cy="52" rx="1.5" ry="3"/>
            <ellipse cx="60" cy="52" rx="1.5" ry="3"/>
          </g>
          <g transform="translate(50 80)">
            <circle cx="-5" cy="0" r="3" fill="#A9C5D8"/>
            <circle cx="5" cy="0" r="3" fill="#A9C5D8"/>
            <circle cx="0" cy="-4" r="3" fill="#A9C5D8"/>
          </g>
        </svg>
      );
    default:
      return null;
  }
};

// ---------- Book Cover ----------
const BookCover = ({ book, size = "md" }) => {
  return (
    <div className="book-cover" style={{ background: book.cover.bg }}>
      <div className="cover-art-rich">
        <CoverArt type={book.cover.art} />
      </div>
      <div className="cover-title" style={{ color: book.cover.titleColor, position: 'relative', zIndex: 2, marginTop: 'auto' }}>
        {book.title}
      </div>
      <div className="cover-author" style={{ color: book.cover.titleColor, opacity: 0.7, position: 'relative', zIndex: 2 }}>
        {book.author}
      </div>
    </div>
  );
};

// ---------- Particles (떨어지는 꽃잎/별) ----------
const PETAL_GLYPHS = ["✿", "❀", "✦", "❋", "✾"];
const Particles = ({ count = 18 }) => {
  const petals = useMemo(() => Array.from({ length: count }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 12 + Math.random() * 18,
    delay: -Math.random() * 18,
    duration: 14 + Math.random() * 14,
    glyph: PETAL_GLYPHS[i % PETAL_GLYPHS.length],
    color: ["#E48A5E","#BC8FA3","#E8B65A","#94B084","#A9C5D8"][i % 5]
  })), [count]);

  return (
    <div className="particles" aria-hidden="true">
      {petals.map(p => (
        <span key={p.id} className="petal" style={{
          left: `${p.left}%`,
          fontSize: `${p.size}px`,
          color: p.color,
          animationDelay: `${p.delay}s`,
          animationDuration: `${p.duration}s`,
        }}>{p.glyph}</span>
      ))}
    </div>
  );
};

// ---------- Nav ----------
const Nav = ({ current, go }) => {
  const items = [
    { key: "home",   label: "홈" },
    { key: "books",  label: "그림책 소개" },
    { key: "columns",label: "컬럼" },
    { key: "board",  label: "게시판" },
  ];
  return (
    <nav className="topnav">
      <div className="brand" onClick={() => go("home")}>
        <div className="brand-mark">
          <span className="brand-eyes"><span></span><span></span></span>
        </div>
        <div className="brand-text">
          <span>책장너머</span>
          <small>BOOKSHELF&nbsp;BEYOND</small>
        </div>
      </div>
      <div className="nav-menu">
        {items.map(it => (
          <button key={it.key}
            className={`nav-item ${current === it.key ? "active" : ""} ${it.soon ? "disabled" : ""}`}
            onClick={() => !it.soon && go(it.key)}>
            {it.label}
            {it.soon && <span className="soon">곧</span>}
          </button>
        ))}
        <button className="nav-cta" onClick={() => go("books")}>
          오늘의 그림책 →
        </button>
      </div>
    </nav>
  );
};

// ---------- Flip Overlay ----------
const FlipOverlay = ({ show }) => {
  if (!show) return null;
  return (
    <div className="flip-overlay">
      <div className="leaf-l"></div>
      <div className="leaf-r"></div>
    </div>
  );
};

// ---------- Footer ----------
const Footer = ({ go }) => (
  <footer className="footer">
    <div className="footer-inner">
      <div>
        <div className="brand" style={{marginBottom:14, cursor:'default'}}>
          <div className="brand-mark"><span className="brand-eyes"><span></span><span></span></span></div>
          <div className="brand-text"><span>책장너머</span><small>BOOKSHELF&nbsp;BEYOND</small></div>
        </div>
        <p className="handnote" style={{fontSize:18, marginTop:8, maxWidth:320}}>
          한 장 한 장, 부모와 아이가 함께 펼치는 책장 너머의 시간.
        </p>
      </div>
      <div>
        <h4>둘러보기</h4>
        <ul>
          <li onClick={() => go("home")}>홈</li>
          <li onClick={() => go("books")}>그림책 소개</li>
          <li onClick={() => go("columns")}>컬럼</li>
          <li onClick={() => go("board")}>게시판</li>
        </ul>
      </div>
      <div>
        <h4>주제별</h4>
        <ul>
          <li>잠자리 책</li>
          <li>감정 책</li>
          <li>모험 책</li>
          <li>0-2세 영아책</li>
        </ul>
      </div>
      <div>
        <h4>함께</h4>
        <ul>
          <li>인스타그램</li>
          <li>뉴스레터 구독</li>
          <li>책 추천 부탁하기</li>
          <li>오탈자 알리기</li>
        </ul>
      </div>
    </div>
    <p className="copy">© 2025 책장너머 · 그림책 한 권의 깊이를 믿습니다.</p>
  </footer>
);

Object.assign(window, { BookCover, CoverArt, Particles, Nav, FlipOverlay, Footer });
