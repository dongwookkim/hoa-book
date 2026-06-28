// 컬럼 본문 블록 렌더 (p / h2 / blockquote)
import type { ColumnBlock } from "@/lib/types";

export default function ColumnBody({ body }: { body: ColumnBlock[] }) {
  return (
    <div className="cbody-text">
      {body.map((block, i) => {
        if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
        if (block.type === "blockquote") return <blockquote key={i}>{block.text}</blockquote>;
        return <p key={i}>{block.text}</p>;
      })}
    </div>
  );
}
