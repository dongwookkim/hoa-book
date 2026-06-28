// ============================================================
// 그림책 리스트 + 상세
// ============================================================

const BooksList = ({ openBook }) => {
  const [filter, setFilter] = useState("전체");

  const filtered = useMemo(() => {
    if (filter === "전체") return BOOKS;
    return BOOKS.filter(b => b.age.includes(filter));
  }, [filter]);

  // chunk into rows of 6
  const rows = [];
  for (let i = 0; i < filtered.length; i += 6) rows.push(filtered.slice(i, i + 6));

  return (
    <div className="page">
      <header className="page-header container">
        <span className="eyebrow">책장</span>
        <h1>한 권 한 권, 정성껏 골랐어요</h1>
        <p className="handnote" style={{marginTop:8, fontSize:20}}>
          연령대를 골라 책장을 둘러보세요. 표지를 누르면 책이 살짝 떠올라요.
        </p>

        <div className="filter-row">
          {FILTERS.map(f => (
            <button key={f} className={`chip ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </header>

      <section className="container bookshelf">
        {rows.length === 0 && (
          <p style={{textAlign:'center', padding:'60px 0', fontFamily:'var(--font-hand)', fontSize:24, color:'var(--ink-soft)'}}>
            이 연령에는 아직 책이 없어요. 곧 들어올게요 :)
          </p>
        )}
        {rows.map((row, ri) => (
          <React.Fragment key={ri}>
            <div className="shelf-row">
              {row.map((b, i) => {
                const baseRot = [-2, 1, -1, 2, -0.5, 1.5][i % 6];
                return (
                  <div key={b.id} className="shelf-book"
                    style={{
                      '--delay': `${i * 0.3}s`,
                      '--baseRot': `${baseRot}deg`,
                      transform: `rotate(${baseRot}deg)`
                    }}
                    onClick={() => openBook(b.id)}>
                    <BookCover book={b} />
                    <div style={{textAlign:'center', marginTop:14, fontFamily:'var(--font-display)', fontSize:15, color:'var(--ink)'}}>
                      {b.title}
                    </div>
                    <div style={{textAlign:'center', fontFamily:'var(--font-body)', fontSize:12, color:'var(--ink-faint)', marginTop:2}}>
                      {b.author}
                    </div>
                  </div>
                );
              })}
              {/* pad empties so shelf board still spans */}
              {Array.from({length: 6 - row.length}).map((_, i) => <div key={`pad-${i}`}></div>)}
            </div>
            <div className="shelf-board"></div>
          </React.Fragment>
        ))}
      </section>
    </div>
  );
};

// ---------- 상세 ----------
const BookDetail = ({ id, back }) => {
  const book = BOOKS.find(b => b.id === id) || BOOKS[0];

  return (
    <div className="page">
      <section className="container book-detail">
        <div className="back-link" onClick={back}>
          ← 책장으로 돌아가기
        </div>

        <div className="detail-grid">
          <div className="detail-cover-wrap">
            <div className="detail-cover">
              <BookCover book={book} />
            </div>
            <div style={{
              marginTop: 28, padding:'16px 20px',
              background:'var(--bg-card)', borderRadius:18,
              boxShadow:'var(--shadow-soft)',
              fontFamily:'var(--font-hand)', fontSize:18, color:'var(--ink-soft)',
              textAlign:'center', lineHeight:1.5
            }}>
              <span style={{display:'block', fontSize:14, color:'var(--ink-faint)', letterSpacing:2, marginBottom:6}}>READ&nbsp;WITH&nbsp;US</span>
              부모 247명이 이 책을<br/>잠자리 책으로 골랐어요
            </div>
          </div>

          <div className="detail">
            <div className="detail-tag-row">
              {book.age.map((a, i) => (
                <span key={i} className={`detail-tag age-${a.startsWith('0') ? 0 : a.startsWith('3') ? 3 : a.startsWith('5') ? 5 : 7}`}>{a}</span>
              ))}
              <span className="detail-tag" style={{background:'var(--bg-soft)', color:'var(--accent-deep)'}}>#{book.theme}</span>
            </div>
            <h1>{book.title}</h1>
            <p className="author">글·그림 {book.author}</p>

            {/* 줄거리 */}
            <div className="section-block">
              <h3><span className="ic">✎</span>줄거리</h3>
              <p className="synopsis">
                <span className="lead">"{book.synopsis.lead}"</span>
                {book.synopsis.body}
              </p>
            </div>

            {/* 추천 페이지 */}
            <div className="section-block">
              <h3><span className="ic">✦</span>이 책의 한 장면</h3>
              <p className="handnote" style={{marginBottom:18}}>마음에 오래 남는 페이지들을 모아봤어요.</p>
              <div className="pages-strip">
                {book.pages.map((p, i) => (
                  <div key={i} className="page-card" style={{
                    animation: `idleBook ${5 + i}s ease-in-out infinite`,
                    animationDelay: `${i * 0.4}s`
                  }}>
                    <img src={p.img} alt={p.caption} loading="lazy" />
                    <div className="pcaption">{p.caption}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 매력 */}
            <div className="section-block">
              <h3><span className="ic">♥</span>이 책의 매력</h3>
              <ul className="charm-list">
                {book.charms.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>

            {/* 부모 팁 */}
            <div className="tip-card">
              <h3>읽어주는 어른에게</h3>
              <p>{book.tip}</p>
            </div>

            {/* 다음 책 추천 */}
            <div className="section-block">
              <h3><span className="ic">→</span>이 책을 읽었다면</h3>
              <p className="handnote" style={{marginBottom:18}}>비슷한 결의 책을 골라봤어요.</p>
              <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:18}}>
                {BOOKS.filter(b => b.id !== book.id).slice(0, 4).map(b => (
                  <div key={b.id} className="shelf-book" style={{cursor:'pointer'}}
                    onClick={() => { back(); setTimeout(() => window.__openBook?.(b.id), 100); }}>
                    <BookCover book={b} />
                    <div style={{textAlign:'center', marginTop:10, fontFamily:'var(--font-display)', fontSize:14}}>{b.title}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

Object.assign(window, { BooksList, BookDetail });
