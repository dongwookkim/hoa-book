import Link from "next/link";
import type { CSSProperties } from "react";
import BookCover from "@/components/book-cover";
import Particles from "@/components/particles";
import { getBooks, getColumns, getFeaturedColumn } from "@/lib/queries";

const HERO_POSITIONS = [
  { top: 50, left: 20, w: 110, rot: -8 },
  { top: 30, left: 200, w: 130, rot: 4 },
  { top: 200, left: 90, w: 120, rot: -3 },
  { top: 240, left: 280, w: 100, rot: 6 },
  { top: 380, left: 30, w: 130, rot: -2 },
  { top: 360, left: 230, w: 140, rot: 3 },
];
const CURATION_ROT = [-1.5, 0.8, -0.5, 1.2, -0.8];
const AVATARS = ["🐰", "🐻", "🦊", "🌙"];
const AVATAR_BG = ["#F4A88A", "#C7DEE8", "#8FAE6B", "#E8B65A"];

export const revalidate = 60;

export default async function HomePage() {
  const [books, columns, featuredCol] = await Promise.all([
    getBooks(),
    getColumns(),
    getFeaturedColumn(),
  ]);
  const heroBooks = books.slice(0, 6);
  const todays = books.slice(0, 5);
  const otherCols = columns.filter((c) => c.id !== featuredCol.id).slice(0, 3);

  return (
    <div className="page">
      <Particles count={16} />

      {/* ===== HERO ===== */}
      <section className="hero container">
        <div className="hero-grid">
          <div>
            <span className="eyebrow">매일 밤, 한 권의 약속</span>
            <h1>
              오늘은 어떤<br />
              <span className="underline-wave">그림책</span>을<br />
              <span className="swing">펼쳐볼까요?</span>
            </h1>
            <p className="hero-sub">
              부모와 아이가 함께 펼치는 책장 너머의 시간들.<br />
              잠자리 책 한 권부터 마음을 키우는 컬럼까지, 차곡차곡 모아두었어요.
            </p>
            <div className="hero-cta">
              <Link className="btn-primary" href="/books">
                책장 둘러보기{" "}
                <span style={{ display: "inline-block", animation: "swing 2s ease-in-out infinite" }}>→</span>
              </Link>
              <Link className="btn-ghost" href="/columns">
                컬럼 읽기
              </Link>
            </div>
            <div style={{ marginTop: 40, display: "flex", gap: 24, alignItems: "center" }}>
              <div style={{ display: "flex" }}>
                {AVATARS.map((emoji, i) => (
                  <div
                    key={i}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: AVATAR_BG[i],
                      marginLeft: i === 0 ? 0 : -10,
                      border: "2px solid var(--bg)",
                      fontFamily: "var(--font-display)",
                      color: "var(--paper)",
                      display: "grid",
                      placeItems: "center",
                      fontSize: 14,
                    }}
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <div style={{ fontFamily: "var(--font-hand)", fontSize: 18, color: "var(--ink-soft)" }}>
                3,284명의 부모가 함께 읽고 있어요
              </div>
            </div>
          </div>

          {/* hero scene */}
          <div className="hero-scene">
            <div className="moon"></div>
            <div className="cloud c1"></div>
            <div className="cloud c2"></div>
            {heroBooks.map((b, i) => {
              const p = HERO_POSITIONS[i];
              return (
                <Link
                  key={b.id}
                  href={`/books/${b.id}`}
                  className="float-book"
                  style={
                    {
                      top: p.top,
                      left: p.left,
                      width: p.w,
                      height: p.w * 1.4,
                      animationDelay: `${i * 0.7}s`,
                      "--rot": `${p.rot}deg`,
                      transform: `rotate(${p.rot}deg)`,
                    } as CSSProperties
                  }
                >
                  <BookCover book={b} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== MARQUEE ===== */}
      <div className="scroll-marquee">
        <div className="track">
          <span>오늘 잠자리에 어울리는 책</span>
          <span>3-5세 부모가 가장 많이 펼친 책</span>
          <span>이번 주 새로 들어온 컬럼</span>
          <span>감정 어휘를 길러주는 책 6선</span>
          <span>오늘 잠자리에 어울리는 책</span>
          <span>3-5세 부모가 가장 많이 펼친 책</span>
          <span>이번 주 새로 들어온 컬럼</span>
          <span>감정 어휘를 길러주는 책 6선</span>
        </div>
      </div>

      {/* ===== 오늘의 큐레이션 ===== */}
      <section className="container" style={{ padding: "80px 48px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 24 }}>
          <div>
            <span className="eyebrow">오늘의 큐레이션</span>
            <h2 className="section-title">잠자리 전, 작은 다섯 권</h2>
            <p className="handnote" style={{ marginTop: 8 }}>
              포근한 밤에 어울리는 그림책을 골라봤어요. 표지를 펼쳐보세요.
            </p>
          </div>
          <Link className="btn-ghost" href="/books">
            전체 책장 보기 →
          </Link>
        </div>

        <div className="curation-row">
          {todays.map((b, i) => (
            <Link
              key={b.id}
              href={`/books/${b.id}`}
              className="shelf-book"
              style={
                {
                  "--delay": `${i * 0.4}s`,
                  "--baseRot": `${CURATION_ROT[i]}deg`,
                  transform: `rotate(${CURATION_ROT[i]}deg)`,
                } as CSSProperties
              }
            >
              <BookCover book={b} />
              <div
                style={{
                  textAlign: "center",
                  marginTop: 14,
                  fontFamily: "var(--font-hand)",
                  fontSize: 18,
                  color: "var(--ink-soft)",
                }}
              >
                {b.theme}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== FEATURE BLOCK ===== */}
      <section className="container">
        <div className="shelf-feature">
          <div className="ftext">
            <span className="eyebrow">함께 읽기의 깊이</span>
            <h2>
              책의 내용보다,<br />책을 펼치는 시간이 먼저예요.
            </h2>
            <p className="handnote" style={{ marginTop: 18, marginBottom: 24 }}>
              매일 같은 자리, 같은 조명, 같은 목소리.<br />
              그 작은 의식이 아이의 평생 독서 습관이 됩니다.
            </p>
            <Link className="btn-primary" href={`/columns/${featuredCol.id}`}>
              자세히 읽기 →
            </Link>
          </div>
          <div style={{ position: "relative", width: 320, height: 240 }}>
            <div style={{ position: "absolute", bottom: 0, left: 30, width: 60, height: 160, background: "#E48A5E", borderRadius: "4px 6px 6px 4px", boxShadow: "var(--shadow-book)", transform: "rotate(-4deg)" }}></div>
            <div style={{ position: "absolute", bottom: 0, left: 90, width: 50, height: 200, background: "#8FAE6B", borderRadius: "4px 6px 6px 4px", boxShadow: "var(--shadow-book)", transform: "rotate(2deg)" }}></div>
            <div style={{ position: "absolute", bottom: 0, left: 140, width: 70, height: 180, background: "#A9C5D8", borderRadius: "4px 6px 6px 4px", boxShadow: "var(--shadow-book)", transform: "rotate(-2deg)" }}></div>
            <div style={{ position: "absolute", bottom: 0, left: 200, width: 55, height: 140, background: "#BC8FA3", borderRadius: "4px 6px 6px 4px", boxShadow: "var(--shadow-book)", transform: "rotate(5deg)" }}></div>
            <div style={{ position: "absolute", top: 60, right: 0, width: 60, height: 60 }}>
              <div style={{ width: 50, height: 40, background: "#FFFDF7", borderRadius: "4px 4px 24px 24px", boxShadow: "var(--shadow-soft)", position: "relative" }}>
                <div style={{ position: "absolute", right: -12, top: 8, width: 14, height: 18, border: "4px solid #FFFDF7", borderRadius: "0 8px 8px 0", borderLeft: "none" }}></div>
                <div style={{ position: "absolute", top: -12, left: 18, fontSize: 14, color: "var(--ink-faint)", animation: "floaty 3s ease-in-out infinite" }}>～</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 컬럼 미리보기 ===== */}
      <section className="container" style={{ padding: "40px 48px 80px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 32 }}>
          <div>
            <span className="eyebrow">이번 주의 컬럼</span>
            <h2 className="section-title">읽어주는 어른을 위한 이야기</h2>
          </div>
          <Link className="btn-ghost" href="/columns">
            모든 컬럼 →
          </Link>
        </div>

        <div className="columns-grid">
          {otherCols.map((c) => (
            <Link key={c.id} href={`/columns/${c.id}`} className="column-card">
              <div className="cthumb" style={{ backgroundImage: `url(${c.image})` }}>
                <span className="ctag">{c.category}</span>
              </div>
              <div className="cbody">
                <h3>{c.title}</h3>
                <p className="cexcerpt">{c.excerpt}</p>
                <div className="cmeta">
                  <span>
                    {c.author} · {c.role}
                  </span>
                  <span>{c.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
