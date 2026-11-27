import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

const DEFAULT_TO = "/download";

type BridgeSearch = {
  force?: "1";
  to?: string;
};

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): BridgeSearch => {
    const force = search.force === "1" || search.force === 1 ? "1" : undefined;
    const to = typeof search.to === "string" && search.to.length > 0 ? search.to : undefined;
    return { force, to };
  },
  component: BridgePage,
});

/** http(s) only — blocks javascript:/data: open redirects. */
export function safeTarget(raw: string | undefined, baseHref: string): string {
  if (!raw) return DEFAULT_TO;
  try {
    const next = new URL(raw, baseHref);
    if (next.protocol !== "http:" && next.protocol !== "https:") return DEFAULT_TO;
    return next.href;
  } catch {
    return DEFAULT_TO;
  }
}

export function isWeChat(ua: string): boolean {
  return /MicroMessenger|Weixin|WeChat|wxwork|WindowsWechat|WeChatApp|MMWEBSDK/i.test(ua);
}

/**
 * Only the WeChat in-app browser stays on the guide.
 * A normal browser — including one opened from WeChat — goes straight to the download page.
 */
export function shouldStayOnGuide(opts: {
  force: boolean;
  ua: string;
  hasWxBridge: boolean;
}): boolean {
  return opts.force || isWeChat(opts.ua) || opts.hasWxBridge;
}

function BridgePage() {
  const search = Route.useSearch();

  useEffect(() => {
    const to = safeTarget(search.to, window.location.href);
    const ua = navigator.userAgent || "";
    const hasWxBridge = typeof (window as { WeixinJSBridge?: unknown }).WeixinJSBridge !== "undefined";
    const stay = shouldStayOnGuide({
      force: search.force === "1",
      ua,
      hasWxBridge,
    });
    if (!stay) {
      window.location.replace(to);
      return;
    }
    if (!isWeChat(ua) && !hasWxBridge) return;
    let cancelled = false;
    const finish = () => {
      if (cancelled || document.readyState === "complete") return;
      window.stop();
    };
    const cap = window.setTimeout(finish, 1500);
    const img = document.querySelector("img.bg-shot");
    const arm = () => window.setTimeout(finish, 40);
    if (img instanceof HTMLImageElement && !img.complete) {
      img.addEventListener("load", arm, { once: true });
      img.addEventListener("error", arm, { once: true });
    } else {
      arm();
    }
    const clear = () => {
      cancelled = true;
    };
    window.addEventListener("load", clear, { once: true });
    return () => {
      cancelled = true;
      window.clearTimeout(cap);
      window.removeEventListener("load", clear);
    };
  }, [search.force, search.to]);

  return (
    <main className="guide" aria-label="请在浏览器中打开">
      <div className="bg" aria-hidden="true">
        <img className="bg-shot" src="/rank-bg.jpg?v=3" alt="" width="416" height="949" />
      </div>
      <div className="mask" />
      <div className="wx-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <svg
        className="arrow-wrap"
        viewBox="0 0 120 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          className="stroke-electric"
          d="M58 150 C 52 110, 95 85, 88 38"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          className="stroke-ice"
          d="M58 150 C 52 110, 95 85, 88 38"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          className="stroke-electric"
          d="M72 48 L88 28 L102 50"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="stroke-mist"
          d="M74 46 L88 32 L99 48"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="copy">
        <h1 className="main">
          点击右上角 <span className="accent">···</span>
        </h1>
        <p className="sub">
          选择<em>「在浏览器中打开」</em>
        </p>
        <p className="hint">即可下载题材营 App</p>
        <p className="pill">
          <span className="dot" />
          微信内无法直接打开外链
        </p>
      </div>
      <noscript>
        <div className="noscript">
          <p>请点击右上角 ···，选择「在浏览器中打开」</p>
          <p className="noscript-link">
            <a href={DEFAULT_TO}>或点此前往下载页</a>
          </p>
        </div>
      </noscript>
    </main>
  );
}