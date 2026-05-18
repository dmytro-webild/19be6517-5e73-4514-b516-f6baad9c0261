import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito } from "next/font/google";



export const metadata: Metadata = {
  title: 'רונן שירותי גז | טכנאי גז מוסמך ומורשה',
  description: 'טכנאי גז מוסמך לתיקון תקלות, התקנות גז ובדיקות בטיחות. שירות אמין ומקצועי בכל אזור המרכז.',
  openGraph: {
    "title": "רונן שירותי גז - המומחה שלכם לבטיחות גז",
    "description": "טכנאי גז מוסמך ומורשה לשירות מהיר ואמין.",
    "type": "website",
    "siteName": "Ronen - Gas Services"
  },
};

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunito.variable} antialiased`}>
          
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
