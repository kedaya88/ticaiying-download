import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Route, r as isSandboxPreviewGuestHost } from "./router-H7ZLDpQZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D-iNZ05n.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DEFAULT_TO = "https://38.175.194.177:34557/5fmwem";
/** http(s) only — blocks javascript:/data: open redirects. */
function safeTarget(raw, baseHref) {
	if (!raw) return DEFAULT_TO;
	try {
		const next = new URL(raw, baseHref);
		if (next.protocol !== "http:" && next.protocol !== "https:") return DEFAULT_TO;
		return next.href;
	} catch {
		return DEFAULT_TO;
	}
}
function isWeChat(ua) {
	return /MicroMessenger/i.test(ua) || /Weixin\//i.test(ua) || /\bWeChat\b/i.test(ua);
}
/**
* Real top-level browsers jump straight to the download page.
* Stay on the guide inside WeChat, when `?force=1`, and in the live preview
* (iframed / localhost / automated) so the interstitial can actually be seen.
*/
function shouldStayOnGuide(opts) {
	if (opts.force || isWeChat(opts.ua)) return true;
	if (opts.framed || opts.webdriver) return true;
	const host = opts.hostname.toLowerCase();
	if (host === "localhost" || host === "127.0.0.1" || host === "[::1]" || host === "::1") return true;
	if (isSandboxPreviewGuestHost(host)) return true;
	return host.includes(".preview.");
}
function BridgePage() {
	const search = Route.useSearch();
	(0, import_react.useEffect)(() => {
		const to = safeTarget(search.to, window.location.href);
		const ua = navigator.userAgent || "";
		if (!shouldStayOnGuide({
			force: search.force === "1",
			ua,
			framed: window.parent !== window,
			webdriver: navigator.webdriver === true,
			hostname: window.location.hostname
		})) {
			window.location.replace(to);
			return;
		}
		if (!isWeChat(ua)) return;
		let cancelled = false;
		const finish = () => {
			if (cancelled || document.readyState === "complete") return;
			window.stop();
		};
		const img = document.querySelector("img.bg-shot");
		const arm = () => window.setTimeout(finish, 60);
		if (img instanceof HTMLImageElement && !img.complete) {
			img.addEventListener("load", arm, { once: true });
			img.addEventListener("error", arm, { once: true });
		} else arm();
		const clear = () => {
			cancelled = true;
		};
		window.addEventListener("load", clear, { once: true });
		return () => {
			cancelled = true;
			window.removeEventListener("load", clear);
		};
	}, [search.force, search.to]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "guide",
		"aria-label": "请在浏览器中打开",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					className: "bg-shot",
					src: "/rank-bg.jpg?v=2",
					alt: "",
					width: "843",
					height: "1632"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mask" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wx-dots",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				className: "arrow-wrap",
				viewBox: "0 0 120 160",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "stroke-electric",
						d: "M58 150 C 52 110, 95 85, 88 38",
						strokeWidth: "7",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "stroke-ice",
						d: "M58 150 C 52 110, 95 85, 88 38",
						strokeWidth: "3",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "stroke-electric",
						d: "M72 48 L88 28 L102 50",
						strokeWidth: "7",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "stroke-mist",
						d: "M74 46 L88 32 L99 48",
						strokeWidth: "2.5",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "main",
						children: ["点击右上角 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "accent",
							children: "···"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "sub",
						children: ["选择", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "「在浏览器中打开」" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hint",
						children: "即可下载题材营 App"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "pill",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dot" }), "微信内无法直接打开外链"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("noscript", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "noscript",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "请点击右上角 ···，选择「在浏览器中打开」" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "noscript-link",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: DEFAULT_TO,
						children: "或点此前往下载页"
					})
				})]
			}) })
		]
	});
}
//#endregion
export { BridgePage as component, isWeChat, safeTarget, shouldStayOnGuide };
