// ============================================================
// 책장너머 - 루트 앱
// ============================================================

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "cream",
  "font": "rounded",
  "particles": true
}/*EDITMODE-END*/;

const PALETTE_OPTIONS = [
  ["#FBF4E6", "#E48A5E", "#94B084", "#A9C5D8"],   // cream
  ["#F2EAF5", "#C58FD8", "#B6C8E0", "#E9C16A"],   // lavender
  ["#EDF6EE", "#6FB07F", "#A6CCD4", "#E4C36C"],   // mint
  ["#FCEDE3", "#ED7E5C", "#B4CCDA", "#F0B85A"],   // peach
];
const PALETTE_KEYS = ["cream", "lavender", "mint", "peach"];
const PALETTE_LABELS = ["크림", "라벤더", "민트", "피치"];

const FONT_OPTIONS = ["rounded", "handy", "storybook", "bouncy"];
const FONT_LABELS = ["둥글둥글", "손글씨", "동화책", "통통이"];

const App = () => {
  // ---- routing ----
  // routes: home | books | book/:id | columns | column/:id
  const [route, setRoute] = useState({ name: "home" });
  const [washKey, setWashKey] = useState(0);
  const tweaks = (typeof useTweaks === 'function') ? useTweaks(TWEAK_DEFAULTS) : { tweaks: TWEAK_DEFAULTS, setTweak: () => {} };
  const t = tweaks.tweaks || TWEAK_DEFAULTS;
  const setTweak = tweaks.setTweak;

  // ---- apply palette / font to body ----
  useEffect(() => {
    document.body.dataset.palette = t.palette;
    document.body.dataset.font = t.font;
  }, [t.palette, t.font]);

  // ---- nav with smooth page-turn ----
  const navigate = (next) => {
    // start wash early so it overlaps the swap
    setWashKey(k => k + 1);
    // brief delay before route swap so wash covers the moment of swap
    setTimeout(() => {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 160);
  };

  const go = (name) => navigate({ name });
  const openBook = (id) => navigate({ name: "book", id });
  const openColumn = (id) => navigate({ name: "column", id });
  const openPost = (id) => navigate({ name: "post", id });
  const openWrite = () => navigate({ name: "write" });

  window.__openBook = openBook;
  window.__openColumn = openColumn;

  // ---- screen labels for context ----
  const screenLabel =
    route.name === "home" ? "01 홈" :
    route.name === "books" ? "02 그림책 목록" :
    route.name === "book" ? "03 그림책 상세" :
    route.name === "columns" ? "04 컬럼 목록" :
    route.name === "column" ? "05 컬럼 상세" :
    route.name === "board" ? "06 게시판" :
    route.name === "post" ? "07 게시글 상세" :
    route.name === "write" ? "08 글쓰기" : "";

  return (
    <div className="app-shell">
      {t.particles && route.name === "home" && <Particles count={16} />}

      {/* page-turn transition layers (mount-and-replay via key) */}
      <div key={`leaf-${washKey}`} className={washKey ? "page-leaf run" : "page-leaf"}></div>
      <div key={`wash-${washKey}`} className={washKey ? "page-wash run" : "page-wash"}></div>

      <Nav current={
        route.name === "book" ? "books" :
        route.name === "column" ? "columns" :
        (route.name === "post" || route.name === "write") ? "board" :
        route.name
      } go={go} />

      <div className="page-wrap" data-screen-label={screenLabel} key={route.name + (route.id || '')}>
        {route.name === "home" && <Home go={go} openBook={openBook} openColumn={openColumn} />}
        {route.name === "books" && <BooksList openBook={openBook} />}
        {route.name === "book" && <BookDetail id={route.id} back={() => go("books")} />}
        {route.name === "columns" && <ColumnsList openColumn={openColumn} />}
        {route.name === "column" && <ColumnDetail id={route.id} back={() => go("columns")} openColumn={openColumn} />}
        {route.name === "board" && <BoardList openPost={openPost} openWrite={openWrite} />}
        {route.name === "post" && <PostDetail id={route.id} back={() => go("board")} />}
        {route.name === "write" && <BoardWrite back={() => go("board")} onSubmit={() => go("board")} />}
      </div>

      <Footer go={go} />

      {/* Tweaks Panel */}
      {typeof TweaksPanel !== 'undefined' && (
        <TweaksPanel title="Tweaks">
          <TweakSection title="색감">
            <TweakColor
              label="팔레트"
              value={PALETTE_OPTIONS[PALETTE_KEYS.indexOf(t.palette)]}
              options={PALETTE_OPTIONS}
              onChange={(v) => {
                const idx = PALETTE_OPTIONS.findIndex(p => p[0] === v[0]);
                setTweak('palette', PALETTE_KEYS[idx] || 'cream');
              }}
            />
            <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:6, marginTop:8}}>
              {PALETTE_KEYS.map((k, i) => (
                <button key={k} onClick={() => setTweak('palette', k)}
                  style={{
                    padding:'8px 4px', borderRadius:8,
                    border: t.palette === k ? '2px solid #4A382B' : '1px solid #C9C2B6',
                    background: t.palette === k ? '#FBF4E6' : '#FFFFFF',
                    fontFamily:'system-ui', fontSize:12, color:'#4A382B',
                    cursor:'pointer'
                  }}>{PALETTE_LABELS[i]}</button>
              ))}
            </div>
          </TweakSection>

          <TweakSection title="폰트">
            <div style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:6}}>
              {FONT_OPTIONS.map((k, i) => (
                <button key={k} onClick={() => setTweak('font', k)}
                  style={{
                    padding:'10px 8px', borderRadius:8,
                    border: t.font === k ? '2px solid #4A382B' : '1px solid #C9C2B6',
                    background: t.font === k ? '#FBF4E6' : '#FFFFFF',
                    fontFamily: ['Gaegu','Hi Melody','Gowun Batang','Dongle'][i],
                    fontSize: ['16px','18px','16px','22px'][i],
                    color:'#4A382B',
                    cursor:'pointer'
                  }}>{FONT_LABELS[i]}</button>
              ))}
            </div>
          </TweakSection>

          <TweakSection title="효과">
            <TweakToggle label="떨어지는 꽃잎" value={t.particles} onChange={(v) => setTweak('particles', v)} />
          </TweakSection>
        </TweaksPanel>
      )}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
