// 게시판 카테고리 배지 (서버 안전)
const CAT_COLORS: Record<string, { bg: string; fg: string }> = {
  추천해요: { bg: "#FCD9CB", fg: "#A1492A" },
  고민이에요: { bg: "#E2D5EE", fg: "#5B3F77" },
  함께읽기: { bg: "#DDEACB", fg: "#4B6E32" },
  오늘의기록: { bg: "#CDE2EE", fg: "#2E5A75" },
};

export default function CatPill({ cat, size = "md" }: { cat: string; size?: "sm" | "md" }) {
  const c = CAT_COLORS[cat] || { bg: "var(--bg-soft)", fg: "var(--ink-soft)" };
  return (
    <span
      className="cat-pill"
      style={{
        background: c.bg,
        color: c.fg,
        fontSize: size === "sm" ? 11 : 13,
        padding: size === "sm" ? "3px 10px" : "5px 14px",
      }}
    >
      {cat}
    </span>
  );
}
