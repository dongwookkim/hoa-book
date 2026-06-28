import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="brand" style={{ marginBottom: 14, cursor: "default" }}>
            <div className="brand-mark">
              <span className="brand-eyes">
                <span></span>
                <span></span>
              </span>
            </div>
            <div className="brand-text">
              <span>책장너머</span>
              <small>BOOKSHELF&nbsp;BEYOND</small>
            </div>
          </div>
          <p className="handnote" style={{ fontSize: 18, marginTop: 8, maxWidth: 320 }}>
            한 장 한 장, 부모와 아이가 함께 펼치는 책장 너머의 시간.
          </p>
        </div>
        <div>
          <h4>둘러보기</h4>
          <ul>
            <li><Link href="/">홈</Link></li>
            <li><Link href="/columns">컬럼</Link></li>
            <li><Link href="/books">그림책 소개</Link></li>
            <li><Link href="/read">그림책 읽기</Link></li>
            <li><Link href="/board">게시판</Link></li>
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
}
