import type { Metadata } from "next";
import "@fontsource/jua";
import "@fontsource-variable/noto-sans-kr";
import "./globals.css";

export const metadata: Metadata = {
  title: "도란책방 | 어린이 그림책",
  description: "여섯 단계의 그림책을 둘러보고 나만의 책장을 만들어요.",
};
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="ko"><body>{children}</body></html>;
}
