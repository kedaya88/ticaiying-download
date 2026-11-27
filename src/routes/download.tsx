import { createFileRoute } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { trackPromo } from "@/lib/promo-track";

export const Route = createFileRoute("/download")({
  component: DownloadPage,
});

function DownloadPage() {
  useReleaseLoadingBar();

  return (
    <main className="dl">
      <header className="dl-bar">下载 App</header>
      <div className="dl-body">
        <img className="dl-logo" src="/app-logo.png" alt="淘股吧" width="88" height="88" />
        <h1>淘股吧（实盘版）</h1>
        <p className="dl-sub">题材追踪 · 人气榜 · 社区讨论</p>

        <section className="dl-card">
          <p className="dl-label">选择平台</p>
          <a className="dl-row" href="#ios-guide" onClick={() => trackPromo("ios_click")}>
            <span className="dl-ico" aria-hidden="true">
              <AppleIcon />
            </span>
            <span className="dl-txt">
              <strong>iOS 版</strong>
              <small>TestFlight 内测</small>
            </span>
          </a>
          <a className="dl-row" href="/go?e=android_click&path=/download">
            <span className="dl-ico" aria-hidden="true">
              <AndroidIcon />
            </span>
            <span className="dl-txt">
              <strong>Android 版</strong>
              <small>立即下载 · v1.1.4</small>
            </span>
          </a>
        </section>

        <section className="dl-card dl-card-soft">
          <p className="dl-label">也可以先用网页版</p>
          <a className="dl-link" href="/go?e=rank_click&path=/download">
            打开人气榜
            <Chevron />
          </a>
          <a className="dl-link" href="/go?e=community_click&path=/download">
            进入社区
            <Chevron />
          </a>
        </section>

        <p className="dl-foot">© 2026 淘股吧 · 投资有风险，入市需谨慎</p>
      </div>

      <div id="ios-guide" className="dl-mask">
        <a className="dl-mask-hit" href="/download" aria-label="关闭" />
        <section className="dl-modal" role="dialog" aria-modal="true" aria-labelledby="ios-guide-title">
          <div className="dl-modal-bar">
            <h2 id="ios-guide-title">iOS 安装</h2>
            <a className="dl-close" href="/download" aria-label="关闭">
              ×
            </a>
          </div>
          <p className="dl-guide-lead">按 1、2、3 的顺序安装，不要跳步。</p>
          <ol className="dl-shots">
            <li>
              <Phone>
                <TestFlightIcon />
                <b>TestFlight</b>
                <span className="dl-pill">获取</span>
              </Phone>
              <div>
                <strong><span className="dl-num">1</span>下载 TestFlight</strong>
                <p>先去 App Store，安装这个蓝色飞机图标。</p>
                <a href="/go?e=tf_store_click&path=/download">前往下载</a>
              </div>
            </li>
            <li>
              <Phone>
                <img src="/app-logo.png" alt="" width="42" height="42" />
                <b>淘股吧</b>
                <span className="dl-pill">接受</span>
              </Phone>
              <div>
                <strong><span className="dl-num">2</span>安装实盘版</strong>
                <p>再打开邀请，点接受后安装淘股吧。</p>
                <a href="/go?e=tf_join_click&path=/download">打开邀请</a>
              </div>
            </li>
            <li>
              <Phone home>
                <img src="/app-logo.png" alt="" width="42" height="42" />
                <b>淘股吧</b>
              </Phone>
              <div>
                <strong><span className="dl-num">3</span>打开淘股吧</strong>
                <p>装完回到桌面，点淘股吧图标进入。</p>
              </div>
            </li>
          </ol>
        </section>
      </div>
    </main>
  );
}

/** Chrome's bar stays up while a late request hangs. Stop only after the logo is on screen. */
function useReleaseLoadingBar() {
  useEffect(() => {
    let cancelled = false;
    const finish = () => {
      if (cancelled || document.readyState === "complete") return;
      window.stop();
    };
    const img = document.querySelector("img.dl-logo");
    const arm = () => window.setTimeout(finish, 60);
    if (img instanceof HTMLImageElement && !img.complete) {
      img.addEventListener("load", arm, { once: true });
      img.addEventListener("error", arm, { once: true });
    } else {
      arm();
    }
    const cap = window.setTimeout(finish, 2500);
    const clear = () => {
      cancelled = true;
    };
    window.addEventListener("load", clear, { once: true });
    return () => {
      cancelled = true;
      window.clearTimeout(cap);
      window.removeEventListener("load", clear);
    };
  }, []);
}

function TestFlightIcon() {
  return (
    <svg className="dl-tf" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0A84FF" />
      <path fill="#fff" d="M14.5 36.2 50.2 17.2 33.6 50.6 30.2 37.4Z" />
      <path fill="#cfe6ff" d="M30.2 37.4 50.2 17.2 23.8 32.6Z" />
    </svg>
  );
}

function Phone({ children, home }: { children: ReactNode; home?: boolean }) {
  return (
    <div className={home ? "dl-phone is-home" : "dl-phone"} aria-hidden="true">
      <div className="dl-screen">{children}</div>
    </div>
  );
}

function AppleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.7c0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.3-.1-2.6.8-3.3.8s-1.7-.8-2.8-.7c-1.4.1-2.8.8-3.5 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.6.7 2.8.7 1.9-1.1 2.6-2.1c.8-1.2 1.1-2.3 1.2-2.4-.1 0-2.2-.8-2.3-3.4zM14.7 6.4c.6-.7 1-1.7.9-2.7-1 .1-2.1.6-2.8 1.4-.6.7-1.1 1.7-1 2.7 1 .1 2.1-.5 2.9-1.4z" />
    </svg>
  );
}

function AndroidIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.6 9.48 19.4 6.4a.5.5 0 0 0-.87-.5l-1.85 3.2A12.2 12.2 0 0 0 12 8.2c-1.9 0-3.7.5-5.28 1.4L4.87 5.9a.5.5 0 1 0-.87.5l1.8 3.08A11.3 11.3 0 0 0 1 17.5h22a11.3 11.3 0 0 0-5.4-8.02zM7.5 14.2a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm9 0a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
