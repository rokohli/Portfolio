import { Html, Head, Main, NextScript } from "next/document";

const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}var dark=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.remove("t-light","t-dark");document.documentElement.classList.add(dark?"t-dark":"t-light")})();`;

export default function Document() {
  return <Html lang="en" className="t-light">
    <Head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></Head>
    <body><Main /><NextScript /></body>
  </Html>;
}
