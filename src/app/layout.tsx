import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// metadata 정의
export const metadata: Metadata = {
  title: "SecurePro - 기업 맞춤형 보안 컨설팅과 솔루션",
  description:
    "ISMS, ISO27001, PCI-DSS 인증부터 EDR, DLP 솔루션까지. 국내 30여 개 기업의 보안 컨설팅 경험을 바탕으로 기업의 보안 체계를 강화합니다.",
  keywords:
    "보안 컨설팅, ISMS, ISO27001, PCI-DSS, EDR, DLP, 내부감사, 보안 솔루션, 정보보호",
  authors: [{ name: "SecurePro" }],
  openGraph: {
    title: "SecurePro - 기업 맞춤형 보안 컨설팅과 솔루션",
    description:
      "ISMS, ISO27001, PCI-DSS 인증부터 EDR, DLP 솔루션까지. 기업의 보안 체계를 강화합니다.",
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: "SecurePro - 기업 맞춤형 보안 컨설팅과 솔루션",
    description:
      "ISMS, ISO27001, PCI-DSS 인증부터 EDR, DLP 솔루션까지. 기업의 보안 체계를 강화합니다.",
  },
  robots: "index, follow",
};

// viewport는 metadata 밖에서 별도로 export
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// RootLayout 정의
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className={inter.className} suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}