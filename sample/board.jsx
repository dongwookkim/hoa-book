// ============================================================
// 사용자 게시판 — 리스트 + 글쓰기 + 상세
// ============================================================

const CAT_COLORS = {
  "추천해요": { bg: "#FCD9CB", fg: "#A1492A" },
  "고민이에요": { bg: "#E2D5EE", fg: "#5B3F77" },
  "함께읽기": { bg: "#DDEACB", fg: "#4B6E32" },
  "오늘의기록": { bg: "#CDE2EE", fg: "#2E5A75" },
};

const CatPill = ({ cat, size = "md" }) => {
  const c = CAT_COLORS[cat] || { bg: "var(--bg-soft)", fg: "var(--ink-soft)" };
  return (
    <span className="cat-pill" style={{
      background: c.bg, color: c.fg,
      fontSize: size === "sm" ? 11 : 13,
      padding: size === "sm" ? "3px 10px" : "5px 14px",
    }}>{cat}</span>
  );
};

const Avatar = ({ post, size = 44 }) => (
  <div className="avatar" style={{
    width: size, height: size, background: post.avatarBg, fontSize: size * 0.5,
  }}>{post.avatar}</div>
);

// ---------- 리스트 ----------
const BoardList = ({ openPost, openWrite }) => {
  const [cat, setCat] = useState("전체");
  const [sort, setSort] = useState("최신순");

  const filtered = useMemo(() => {
    let arr = cat === "전체" ? [...POSTS] : POSTS.filter(p => p.category === cat);
    if (sort === "인기순") arr.sort((a, b) => b.likes - a.likes);
    // pinned always on top
    return arr.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  }, [cat, sort]);

  return (
    <div className="page">
      <header className="page-header container">
        <span className="eyebrow">함께 나누는 책 이야기</span>
        <h1>그림책 사랑방</h1>
        <p className="handnote" style={{marginTop:8, fontSize:20}}>
          오늘 읽은 책, 잠 못 드는 밤의 고민, 작은 기쁨까지. 부모들이 모여 도란도란.
        </p>
      </header>

      <section className="container" style={{paddingBottom: 80}}>
        {/* 통계 + 글쓰기 */}
        <div className="board-bar">
          <div className="board-stats">
            <div className="bstat"><strong>{POSTS.length * 7 + 4}</strong><span>오늘의 글</span></div>
            <div className="bstat-div"></div>
            <div className="bstat"><strong>3,284</strong><span>함께하는 부모</span></div>
            <div className="bstat-div"></div>
            <div className="bstat"><strong>12,907</strong><span>나눈 이야기</span></div>
          </div>
          <button className="btn-primary" onClick={openWrite}>
            <span style={{fontSize:22, lineHeight:1}}>✎</span> 글쓰기
          </button>
        </div>

        {/* 필터 + 정렬 */}
        <div className="board-controls">
          <div className="filter-row" style={{margin:0, justifyContent:'flex-start'}}>
            {BOARD_CATEGORIES.map(c => (
              <button key={c} className={`chip ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <div className="sort-toggle">
            {["최신순", "인기순"].map(s => (
              <button key={s} className={sort === s ? "active" : ""} onClick={() => setSort(s)}>{s}</button>
            ))}
          </div>
        </div>

        {/* 글 목록 */}
        <div className="post-list">
          {filtered.map((p, i) => (
            <article key={p.id} className="post-row" style={{animationDelay: `${i * 60}ms`}} onClick={() => openPost(p.id)}>
              {p.pinned && <div className="pin-flag">📌 고정</div>}
              <Avatar post={p} />
              <div className="post-main">
                <div className="post-row-top">
                  <CatPill cat={p.category} size="sm" />
                  {p.bookTag && <span className="book-tag">📚 {p.bookTag}</span>}
                </div>
                <h3 className="post-title">{p.title}</h3>
                <p className="post-excerpt">{p.body}</p>
                <div className="post-meta">
                  <span className="pm-author">{p.author}</span>
                  <span>·</span>
                  <span>{p.date}</span>
                </div>
              </div>
              <div className="post-counts">
                <div className="pc"><span className="pc-ic">♥</span>{p.likes}</div>
                <div className="pc"><span className="pc-ic">💬</span>{p.comments}</div>
                <div className="pc pc-views"><span className="pc-ic">👁</span>{p.views}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

// ---------- 상세 ----------
const PostDetail = ({ id, back }) => {
  const post = POSTS.find(p => p.id === id) || POSTS[0];
  const [liked, setLiked] = useState(false);
  const [draft, setDraft] = useState("");
  const [extraComments, setExtraComments] = useState([]);

  const submitComment = () => {
    if (!draft.trim()) return;
    setExtraComments(prev => [...prev, {
      author: "나", avatar: "🙂", avatarBg: "#E8B65A",
      body: draft.trim(), date: "방금", likes: 0
    }]);
    setDraft("");
  };

  const allComments = [...post.comments_list, ...extraComments];

  return (
    <div className="page">
      <section className="container post-detail">
        <div className="back-link" onClick={back}>← 사랑방으로 돌아가기</div>

        <div className="pd-card">
          <div className="pd-head">
            <div className="post-row-top" style={{marginBottom:14}}>
              <CatPill cat={post.category} />
              {post.bookTag && <span className="book-tag">📚 {post.bookTag}</span>}
            </div>
            <h1 className="pd-title">{post.title}</h1>
            <div className="pd-author-row">
              <Avatar post={post} size={48} />
              <div>
                <div className="pd-author-name">{post.author}</div>
                <div className="pd-author-meta">{post.date} · 조회 {post.views}</div>
              </div>
            </div>
          </div>

          <div className="pd-body">{post.body}</div>

          <div className="pd-actions">
            <button className={`like-btn ${liked ? "on" : ""}`} onClick={() => setLiked(!liked)}>
              <span className="lb-heart">♥</span> 공감 {post.likes + (liked ? 1 : 0)}
            </button>
            <button className="share-btn">🔖 스크랩</button>
            <button className="share-btn">↗ 공유</button>
          </div>
        </div>

        {/* 댓글 */}
        <div className="comments-block">
          <h3 className="comments-title">댓글 <span>{allComments.length}</span></h3>

          <div className="comment-list">
            {allComments.map((c, i) => (
              <div key={i} className="comment" style={{animationDelay: `${i*50}ms`}}>
                <div className="avatar" style={{width:40, height:40, background:c.avatarBg, fontSize:20}}>{c.avatar}</div>
                <div className="comment-main">
                  <div className="comment-top">
                    <span className="comment-author">{c.author}</span>
                    <span className="comment-date">{c.date}</span>
                  </div>
                  <p className="comment-body">{c.body}</p>
                  <div className="comment-foot">
                    <span className="cf-like">♡ {c.likes}</span>
                    <span className="cf-reply">답글</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 입력 */}
          <div className="comment-write">
            <div className="avatar" style={{width:40, height:40, background:"#E8B65A", fontSize:20}}>🙂</div>
            <div className="cw-field">
              <textarea
                placeholder="따뜻한 댓글을 남겨주세요…"
                value={draft}
                onChange={e => setDraft(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submitComment(); }}
              ></textarea>
              <div className="cw-foot">
                <span className="cw-hint">⌘+Enter 로 등록</span>
                <button className="cw-submit" onClick={submitComment}>등록</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// ---------- 글쓰기 ----------
const BoardWrite = ({ back, onSubmit }) => {
  const [cat, setCat] = useState("추천해요");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [bookTag, setBookTag] = useState("");
  const cats = BOARD_CATEGORIES.filter(c => c !== "전체");

  const canSubmit = title.trim() && body.trim();

  return (
    <div className="page">
      <section className="container write-page">
        <div className="back-link" onClick={back}>← 쓰지 않고 돌아가기</div>

        <div className="write-card">
          <h1 className="write-h1">새 이야기 쓰기</h1>
          <p className="handnote" style={{marginBottom:28}}>오늘 펼친 책 한 권의 이야기를 들려주세요.</p>

          <label className="write-label">어떤 이야기인가요?</label>
          <div className="filter-row" style={{margin:'10px 0 28px', justifyContent:'flex-start'}}>
            {cats.map(c => (
              <button key={c} type="button" className={`chip ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>

          <label className="write-label">제목</label>
          <input className="write-input" placeholder="제목을 입력해주세요" value={title} onChange={e => setTitle(e.target.value)} />

          <label className="write-label">관련 그림책 (선택)</label>
          <input className="write-input" placeholder="예: 구름빵" value={bookTag} onChange={e => setBookTag(e.target.value)} />

          <label className="write-label">내용</label>
          <textarea className="write-textarea" placeholder="자유롭게 이야기를 적어주세요…" value={body} onChange={e => setBody(e.target.value)}></textarea>

          <div className="write-actions">
            <button className="btn-ghost" onClick={back}>취소</button>
            <button className="btn-primary" disabled={!canSubmit} style={{opacity: canSubmit ? 1 : 0.45, cursor: canSubmit ? 'pointer' : 'not-allowed'}}
              onClick={() => canSubmit && onSubmit({ cat, title, body, bookTag })}>
              올리기 →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

Object.assign(window, { BoardList, PostDetail, BoardWrite });
