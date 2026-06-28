// ============================================================
// 컬럼 리스트 + 상세
// ============================================================

const ColumnsList = ({ openColumn }) => {
  const [feat, ...rest] = COLUMNS;
  return (
    <div className="page">
      <header className="page-header container">
        <span className="eyebrow">읽어주는 어른을 위한</span>
        <h1>컬럼</h1>
        <p className="handnote" style={{marginTop:8, fontSize:20}}>
          그림책 곁에서 길어올린 이야기들. 차 한 잔의 시간이면 충분해요.
        </p>
      </header>

      <section className="container">
        <div className="columns-grid">
          <div className="column-card featured" onClick={() => openColumn(feat.id)}>
            <div className="cthumb" style={{backgroundImage:`url(${feat.image})`}}>
              <span className="ctag">⭐ 이번 주 추천 · {feat.category}</span>
            </div>
            <div className="cbody">
              <h3>{feat.title}</h3>
              <p className="cexcerpt">{feat.excerpt}</p>
              <div className="cmeta">
                <span>{feat.author} · {feat.role} · {feat.date}</span>
                <span>{feat.readTime}</span>
              </div>
            </div>
          </div>

          {rest.map(c => (
            <div key={c.id} className="column-card" onClick={() => openColumn(c.id)}>
              <div className="cthumb" style={{backgroundImage:`url(${c.image})`}}>
                <span className="ctag">{c.category}</span>
              </div>
              <div className="cbody">
                <h3>{c.title}</h3>
                <p className="cexcerpt">{c.excerpt}</p>
                <div className="cmeta">
                  <span>{c.author} · {c.date}</span>
                  <span>{c.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const ColumnDetail = ({ id, back, openColumn }) => {
  const col = COLUMNS.find(c => c.id === id) || COLUMNS[0];
  const related = COLUMNS.filter(c => c.id !== col.id).slice(0, 3);

  return (
    <div className="page">
      <article className="container column-detail">
        <div className="back-link" onClick={back}>← 컬럼 목록</div>

        <span className="eyebrow">{col.category}</span>
        <h1 className="ctitle">{col.title}</h1>
        <div className="cmeta-row">
          <span>{col.author} · {col.role}</span>
          <span>·</span>
          <span>{col.date}</span>
          <span>·</span>
          <span>{col.readTime} 분량</span>
        </div>

        <div className="chero" style={{backgroundImage:`url(${col.image})`}}></div>

        <div className="cbody-text">
          {col.body.map((block, i) => {
            if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
            if (block.type === "blockquote") return <blockquote key={i}>{block.text}</blockquote>;
            return <p key={i}>{block.text}</p>;
          })}
        </div>

        {/* 작가 박스 */}
        <div className="tip-card" style={{marginTop:48}}>
          <h3>글쓴이</h3>
          <p style={{fontSize:18, fontFamily:'var(--font-body)'}}>
            <strong style={{fontFamily:'var(--font-display)', fontSize:22, color:'var(--ink)', marginRight:8}}>{col.author}</strong>
            {col.role}. 부모와 아이의 독서 시간을 가까이서 관찰하며 글을 씁니다.
          </p>
        </div>

        {/* 관련 컬럼 */}
        <div style={{marginTop:60}}>
          <h2 style={{fontFamily:'var(--font-display)', fontSize:32, marginBottom:24}}>이 글을 읽었다면</h2>
          <div className="columns-grid" style={{padding:0}}>
            {related.map(c => (
              <div key={c.id} className="column-card" onClick={() => openColumn(c.id)}>
                <div className="cthumb" style={{backgroundImage:`url(${c.image})`, aspectRatio:'16/9'}}>
                  <span className="ctag">{c.category}</span>
                </div>
                <div className="cbody">
                  <h3 style={{fontSize:20}}>{c.title}</h3>
                  <div className="cmeta" style={{marginTop:8}}>
                    <span>{c.author}</span>
                    <span>{c.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

Object.assign(window, { ColumnsList, ColumnDetail });
