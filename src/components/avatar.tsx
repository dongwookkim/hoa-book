// 이모지 아바타 (서버 안전)
export default function Avatar({
  emoji,
  bg,
  size = 44,
}: {
  emoji: string;
  bg: string;
  size?: number;
}) {
  return (
    <div className="avatar" style={{ width: size, height: size, background: bg, fontSize: size * 0.5 }}>
      {emoji}
    </div>
  );
}
