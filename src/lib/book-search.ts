// ============================================================
// 도서 검색 — 카카오 책 검색 API 래퍼 (서버 전용)
// KAKAO_REST_KEY 환경변수로 동작. 키가 없으면 빈 결과를 반환해
// 데모 모드에서도 호출부가 안전하게 깨지지 않도록 한다.
//
// 표지 이미지는 파일을 저장하지 않고 API가 준 URL(문자열)만 사용한다.
// ============================================================

export interface BookSearchResult {
  title: string;
  authors: string[];
  publisher: string;
  isbn: string; // ISBN13 우선
  thumbnail: string; // 표지 이미지 URL (카카오 CDN)
  datetime: string; // 출간일 (ISO)
  contents: string; // 줄거리 일부
  score: number; // 질의-결과 정확도 점수 (정렬/자동매칭용)
}

const KAKAO_ENDPOINT = "https://dapi.kakao.com/v3/search/book";
// 카카오 인증 스킴 접두사 ("KakaoAK <REST_KEY>")
const AUTH_SCHEME = "Kakao" + "AK";

export function isBookSearchEnabled(): boolean {
  return !!process.env.KAKAO_REST_KEY;
}

// 공백/괄호/문장부호 제거 후 비교용 정규화
function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[\s·_,.~!?'"“”‘’\-–—:;]/g, "")
    .trim();
}

// 질의 제목/저자와 결과의 일치도를 0~1로 점수화.
// "알사탕" 질의가 "알사탕 제조법"으로 오매칭되는 것을 막기 위해
// 제목 완전일치에 큰 가중치를 준다.
function scoreMatch(
  qTitle: string,
  qAuthor: string | undefined,
  r: { title: string; authors: string[] },
): number {
  const qt = norm(qTitle);
  const rt = norm(r.title);
  let s = 0;

  if (rt === qt) s += 0.6;
  else if (rt.startsWith(qt) || qt.startsWith(rt)) s += 0.35;
  else if (rt.includes(qt) || qt.includes(rt)) s += 0.2;

  // 결과 제목이 질의보다 많이 길면(부제/시리즈) 감점
  if (rt.length > qt.length) {
    const extra = rt.length - qt.length;
    s -= Math.min(0.25, extra * 0.03);
  }

  if (qAuthor) {
    const qa = norm(qAuthor);
    const authorsHit = r.authors.some((a) => {
      const na = norm(a);
      return na === qa || na.includes(qa) || qa.includes(na);
    });
    if (authorsHit) s += 0.4;
  }

  return Math.max(0, Math.min(1, s));
}

function pickIsbn(raw: string): string {
  // 카카오는 "ISBN10 ISBN13" 공백 구분으로 줌. ISBN13(978/979) 우선.
  const parts = (raw || "").split(/\s+/).filter(Boolean);
  return parts.find((p) => p.length === 13) ?? parts[0] ?? "";
}

// 카카오 썸네일 URL은 R120x174 같은 저해상도 리사이즈본이다.
// 내부 fname(원본 이미지 주소)을 꺼내 원본 URL을 반환해 표지 화질을 끌어올린다.
// 형식: https://search1.kakaocdn.net/thumb/R120x174.q85/?fname=<encoded-원본>
function highResCover(thumb: string): string {
  if (!thumb) return "";
  try {
    const u = new URL(thumb);
    const fname = u.searchParams.get("fname");
    if (fname) return fname.replace(/^http:\/\//, "https://"); // 원본 직접 URL (https 강제)
  } catch {
    // URL 파싱 실패 시 원본 썸네일 그대로
  }
  return thumb;
}

/**
 * 카카오 책 검색. 결과를 정확도 점수 내림차순으로 반환.
 * @param query  검색어 (제목 또는 자유 질의)
 * @param author 저자 (정확매칭 점수용, 선택)
 * @param size   최대 결과 수 (기본 10)
 */
export async function searchBooks(
  query: string,
  author?: string,
  size = 10,
): Promise<BookSearchResult[]> {
  const key = process.env.KAKAO_REST_KEY;
  if (!key || !query.trim()) return [];

  const q = author ? `${query} ${author}` : query;
  const url = `${KAKAO_ENDPOINT}?size=${size}&query=${encodeURIComponent(q)}`;

  let data: { documents?: KakaoDoc[] };
  try {
    const res = await fetch(url, {
      headers: { Authorization: `${AUTH_SCHEME} ${key}` },
      // 도서 메타데이터는 자주 바뀌지 않으므로 하루 캐시
      next: { revalidate: 86400 },
    });
    if (!res.ok) return [];
    data = await res.json();
  } catch {
    return [];
  }

  const docs = data.documents ?? [];
  return docs
    .map((d) => ({
      title: d.title,
      authors: d.authors ?? [],
      publisher: d.publisher ?? "",
      isbn: pickIsbn(d.isbn ?? ""),
      thumbnail: highResCover(d.thumbnail ?? ""),
      datetime: d.datetime ?? "",
      contents: d.contents ?? "",
      score: scoreMatch(query, author, d),
    }))
    .sort((a, b) => b.score - a.score);
}

/**
 * 제목+저자로 가장 잘 맞는 한 권을 찾는다. 점수 임계값 미달이면 null.
 * enrich 스크립트의 자동 매칭에서 사용.
 */
export async function findBestMatch(
  title: string,
  author?: string,
  minScore = 0.6,
): Promise<BookSearchResult | null> {
  const results = await searchBooks(title, author, 10);
  const best = results[0];
  if (best && best.score >= minScore) return best;
  return null;
}

interface KakaoDoc {
  title: string;
  authors: string[];
  publisher: string;
  isbn: string;
  thumbnail: string;
  datetime: string;
  contents: string;
}
