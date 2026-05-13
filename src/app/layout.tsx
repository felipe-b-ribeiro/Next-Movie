import type { Metadata } from "next";
import { Alatsi } from "next/font/google";
import Providers from "../providers";
import GlobalStyles from '../styles/globalStyles';
import UtilitaryClasses from '../styles/utilitaryClasses';

export const metadata: Metadata = {
  title: "Next Movie - Find your next experience",
  description: "Find your next cinematic experience within a few clicks. More than 1000 movies and series available.",
}

const alatsi = Alatsi({
  weight: "400",
  variable: "--font-alatsi",
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${alatsi.variable}`}>
      <body>
        <Providers>
          <GlobalStyles />
          <UtilitaryClasses />
          {children}
        </Providers>
      </body>
    </html>
  );
}
