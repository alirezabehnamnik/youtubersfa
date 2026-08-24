"use client";

import Script from "next/script";
import { useId } from "react";

declare global {
  interface Window {
    grecaptcha?: {
      render: (
        container: string | HTMLElement,
        params: { sitekey: string; callback: (token: string) => void },
      ) => void;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

export function Recaptcha({ onVerify }: { onVerify: (token: string) => void }) {
  const containerId = useId().replace(/:/g, "");

  if (!SITE_KEY) return null;

  return (
    <>
      <div id={containerId} />
      <Script
        src="https://www.google.com/recaptcha/api.js"
        strategy="lazyOnload"
        onReady={() => {
          window.grecaptcha?.render(containerId, {
            sitekey: SITE_KEY,
            callback: onVerify,
          });
        }}
      />
    </>
  );
}
