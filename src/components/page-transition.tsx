"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// pathname 변화 시 page-wash / page-leaf 오버레이를 재생합니다 (샘플 washKey 재현).
export default function PageTransition() {
  const pathname = usePathname();
  const [key, setKey] = useState(0);
  const firstRef = useRef(true);

  useEffect(() => {
    if (firstRef.current) {
      firstRef.current = false;
      return;
    }
    setKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <div key={`leaf-${key}`} className={key ? "page-leaf run" : "page-leaf"} />
      <div key={`wash-${key}`} className={key ? "page-wash run" : "page-wash"} />
    </>
  );
}
