import { Inter, Barlow_Condensed } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// 高窄型标题字体 - 用于 ZINGNEX 展示
// 如需更换，可尝试: Bebas_Neue, Anton, Oswald
export const bebasNeue = Barlow_Condensed({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-bebas",
});
