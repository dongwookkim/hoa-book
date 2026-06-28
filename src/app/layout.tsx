import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import PageTransition from "@/components/page-transition";
import { getSessionUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "책장너머 · 그림책으로 시작하는 육아",
  description:
    "부모와 아이가 함께 펼치는 책장 너머의 시간. 그림책 소개, 컬럼, 그림책 읽기, 사용자 게시판을 한 곳에서.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getSessionUser();

  return (
    <html lang="ko" data-palette="cream" data-font="rounded">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&family=Jua&family=Gowun+Dodum&family=Dongle:wght@300;400;700&family=Hi+Melody&family=Single+Day&family=Gowun+Batang:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="app-shell">
          <PageTransition />
          <Nav user={user} />
          <div className="page-wrap">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
