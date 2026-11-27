import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_TITLE = "请在浏览器中打开";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover",
      },
      { title: APP_TITLE },
      { name: "theme-color", content: "#0b1220" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "format-detection", content: "telephone=no" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg?v=2" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  component: () => (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){function id(){return(crypto.randomUUID&&crypto.randomUUID())||(Date.now().toString(16)+Math.random().toString(16).slice(2))}function ck(n){var m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));return m?decodeURIComponent(m[1]):''}function setCk(n,v,days){document.cookie=n+'='+encodeURIComponent(v)+'; expires='+new Date(Date.now()+days*864e5).toUTCString()+'; path=/; SameSite=Lax'}var ua=navigator.userAgent||'';var wx=/MicroMessenger|Weixin|WeChat|wxwork/i.test(ua);var path=location.pathname.replace(/\\/+$/,'')||'/';var q=new URLSearchParams(location.search);var batch=q.get('batch')||ck('ty_batch')||'';if(q.get('batch'))setCk('ty_batch',q.get('batch').slice(0,64),30);var vid=ck('ty_vid');if(!vid){vid=id();setCk('ty_vid',vid,365)}function hit(ev){try{var b=JSON.stringify({click_id:id(),vid:vid,event:ev,ts:new Date().toISOString(),path:location.pathname,referrer:document.referrer||'',channel:'ticaiying',dest:'',batch:batch});if(navigator.sendBeacon)navigator.sendBeacon('/api/track',new Blob([b],{type:'application/json'}))}catch(e){}}if(wx&&path==='/')hit('guide_open');if(!wx&&path==='/download')hit('download_open');if(!wx){if(window.top!==window.self)return;if(path!=='/')return;if(q.get('force')==='1')return;var dest='/download';var to=q.get('to');if(to){try{var u=new URL(to,location.href);if(u.protocol==='http:'||u.protocol==='https:')dest=u.href}catch(e){}}try{var next=new URL(dest,location.href);if((next.pathname.replace(/\\/+$/,'')||'/')===path)return}catch(e){}location.replace(dest);return}var done=false;function stop(){if(done)return;done=true;try{window.stop()}catch(e){}}setTimeout(stop,1500);function watch(){var img=document.querySelector('img.bg-shot');if(!img)return;var arm=function(){setTimeout(stop,40)};if(img.complete){arm();return}img.addEventListener('load',arm,{once:true});img.addEventListener('error',arm,{once:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch()})();",
          }}
        />
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
