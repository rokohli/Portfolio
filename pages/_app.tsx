import type { AppProps } from "next/app";
import localFont from "next/font/local";
import "../styles/globals.css";

const inter = localFont({ src: "../styles/fonts/inter.woff2", variable: "--body-font", weight: "400 600", display: "swap" });
const space = localFont({ src: "../styles/fonts/spacegrotesk.woff2", variable: "--display-font", weight: "500 700", display: "swap" });
const mono = localFont({ src: "../styles/fonts/jetbrainsmono.woff2", variable: "--mono-font", weight: "400 500", display: "swap" });

export default function App({ Component, pageProps }: AppProps) {
  return <div id="portfolio" className={`${inter.variable} ${space.variable} ${mono.variable}`}><Component {...pageProps} /></div>;
}
