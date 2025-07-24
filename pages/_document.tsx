import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body className="antialiased">
        <link rel="shortcut icon" href="/favicon.svg" />
        <Main />
        <NextScript />
        <Script
          src="https://collect.monieswitch.com/pay.js"
          strategy="afterInteractive"
        />
      </body>
    </Html>
  );
}
