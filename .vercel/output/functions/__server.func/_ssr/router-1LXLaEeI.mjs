import { o as __toESM } from "../_runtime.mjs";
import { t as __exportAll } from "./rolldown-runtime-D3KUYPsf.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { Ut as redirect, c as lazyRouteComponent, f as useRouter, i as HeadContent, l as createFileRoute, o as createRouter, r as Scripts, s as Outlet, u as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as createHashHistory } from "../_libs/tanstack__history.mjs";
import { t as Toaster$1 } from "../_libs/sonner.mjs";
import { B as CircleX, E as LoaderCircle, H as CircleCheck, i as TriangleAlert, k as Info } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-1LXLaEeI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-C8lMgaEK.css";
/** D4EXAM branded toasts — navy/primary frame, green success, red error. */
var Toaster = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
		className: "toaster group",
		position: "top-center",
		richColors: false,
		closeButton: true,
		expand: false,
		gap: 10,
		offset: {
			top: "max(12px, env(safe-area-inset-top))",
			right: 16,
			left: 16
		},
		mobileOffset: {
			top: "max(10px, env(safe-area-inset-top))",
			right: 14,
			left: 14
		},
		duration: 3400,
		visibleToasts: 3,
		swipeDirections: [
			"left",
			"right",
			"top"
		],
		icons: {
			success: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
				className: "h-5 w-5 text-emerald-600",
				strokeWidth: 2.5
			}),
			info: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
				className: "h-5 w-5 text-primary",
				strokeWidth: 2.25
			}),
			warning: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
				className: "h-5 w-5 text-amber-600",
				strokeWidth: 2.25
			}),
			error: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, {
				className: "h-5 w-5 text-red-600",
				strokeWidth: 2.5
			}),
			loading: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin text-primary" })
		},
		toastOptions: { classNames: {
			toast: "group toast d4-toast group-[.toaster]:border-2 group-[.toaster]:shadow-lg group-[.toaster]:rounded-2xl group-[.toaster]:cursor-grab active:group-[.toaster]:cursor-grabbing group-[.toaster]:w-[min(calc(100vw-2.5rem),22rem)] group-[.toaster]:max-w-[min(calc(100vw-2.5rem),22rem)] group-[.toaster]:mx-auto group-[.toaster]:box-border group-[.toaster]:px-3.5 group-[.toaster]:py-3 group-[.toaster]:bg-white group-[.toaster]:border-primary/25 group-[.toaster]:text-slate-900",
			title: "group-[.toast]:text-[13px] group-[.toast]:font-bold group-[.toast]:leading-snug group-[.toast]:pr-5 group-[.toast]:text-slate-900",
			description: "group-[.toast]:text-[11px] group-[.toast]:text-slate-600 group-[.toast]:leading-snug group-[.toast]:line-clamp-3",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground group-[.toast]:rounded-lg group-[.toast]:text-xs group-[.toast]:font-semibold",
			cancelButton: "group-[.toast]:bg-slate-100 group-[.toast]:text-slate-700 group-[.toast]:rounded-lg group-[.toast]:text-xs",
			closeButton: "group-[.toast]:border group-[.toast]:border-slate-200 group-[.toast]:bg-white group-[.toast]:text-slate-500",
			success: "group-[.toaster]:!border-emerald-400/70 group-[.toaster]:!bg-emerald-50/95 group-[.toaster]:!text-emerald-950",
			error: "group-[.toaster]:!border-red-400/70 group-[.toaster]:!bg-red-50/95 group-[.toaster]:!text-red-950",
			warning: "group-[.toaster]:!border-amber-400/70 group-[.toaster]:!bg-amber-50/95 group-[.toaster]:!text-amber-950",
			info: "group-[.toaster]:!border-primary/40 group-[.toaster]:!bg-[#0b1b3a]/5 group-[.toaster]:!text-slate-900"
		} },
		...props
	});
};
var Route$10 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1"
			},
			{ title: "D4AI" },
			{
				name: "description",
				content: "D4AI — your personal AI assistant"
			},
			{
				name: "theme-color",
				content: "#0b1a3a"
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "black-translucent"
			},
			{
				name: "mobile-web-app-capable",
				content: "yes"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				type: "image/png",
				href: "/favicon.png"
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png"
			},
			{
				rel: "manifest",
				href: "/site.webmanifest"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: D4AiNotFound,
	errorComponent: D4AiError
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "dark",
		style: { backgroundColor: "#050b18" },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "min-h-dvh text-white antialiased",
			style: { backgroundColor: "#050b18" },
			children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})]
		})]
	});
}
function RootComponent() {
	const { queryClient } = Route$10.useRouteContext();
	(0, import_react.useEffect)(() => {
		try {
			document.body.style.overflow = "";
			document.documentElement.style.overflow = "";
			document.body.style.pointerEvents = "";
		} catch {}
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {})]
	});
}
function D4AiNotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col items-center justify-center gap-4 bg-[#050b18] px-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/d4ai-logo.png",
				alt: "D4AI",
				className: "h-20 w-20 object-contain"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold text-cyan-200",
				children: "Page not found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-sm text-sm text-slate-400",
				children: "That link isn’t part of D4AI."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "/",
				className: "rounded-full bg-cyan-500/90 px-5 py-2.5 text-sm font-semibold text-slate-950",
				children: "Open D4AI"
			})
		]
	});
}
function D4AiError({ error }) {
	const router = useRouter();
	const msg = String(error?.message || error || "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col items-center justify-center gap-4 bg-[#050b18] px-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/d4ai-logo.png",
				alt: "D4AI",
				className: "h-20 w-20 object-contain opacity-90"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold text-cyan-100",
				children: "D4AI hit a snag"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-sm text-sm text-slate-400",
				children: "Something went wrong loading the assistant. You can retry — your chats stay on this device."
			}),
			msg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md truncate text-xs text-slate-600",
				title: msg,
				children: msg.slice(0, 120)
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap justify-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "rounded-full bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950",
					onClick: () => {
						try {
							router.invalidate();
						} catch {
							window.location.assign("/");
						}
					},
					children: "Try again"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "rounded-full border border-cyan-500/40 px-5 py-2.5 text-sm font-semibold text-cyan-100",
					onClick: () => window.location.assign("/"),
					children: "Reload D4AI"
				})]
			})
		]
	});
}
var $$splitComponentImporter$2 = () => import("./routes-ySXzJoqw.mjs");
var Route$9 = createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: "D4AI — AI Assistant by D4TECH" },
			{
				name: "description",
				content: "D4AI — your AI buddy by D4TECH. Chat, personality voices, voice calls, camera and files. Creating Solutions, Innovating Lives."
			},
			{
				property: "og:title",
				content: "D4AI — AI Assistant by D4TECH"
			},
			{
				property: "og:description",
				content: "Chat with D4AI, talk by voice, pick personality voices. Built by D4TECH — Creating Solutions, Innovating Lives."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			},
			{
				name: "twitter:title",
				content: "D4AI — AI Assistant by D4TECH"
			},
			{
				name: "theme-color",
				content: "#0b1a3a"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/png",
				href: "/favicon.png"
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png"
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			}
		]
	}),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./login-BghHVEed.mjs");
/** No login on standalone D4AI — always open the app. */
var Route$8 = createFileRoute("/login")({
	ssr: false,
	beforeLoad: () => {
		throw redirect({ to: "/" });
	},
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
/**
* D4AI chat proxy — frontend only calls this route.
* 1) Optional multi-source web research (up to 4 sources)
* 2) Proxy to Flask with research notes injected
* 3) Strip source URLs from the final answer
*
* POST /api/d4ai/chat  { message: string }
*/
function flaskChatUrl() {
	const env = (process.env.D4AI_LIVE_URL || process.env.D4AI_CHAT_URL || "").trim();
	if (env) return env.replace(/\/$/, "");
	return "http://147.224.179.220:5000/api/chat";
}
function needsWeb(text) {
	const t = text.toLowerCase().trim();
	if (!t || t.length < 4) return false;
	if (/^(hi|hello|hey|how far|thanks|ok|okay|xup|yo|sup|whats? up|what is up)[\s!?.]*$/i.test(t)) return false;
	if (/^(what('?s| is| are)|whats|define|explain|calculate|solve)/i.test(t) && t.length < 80) {
		if (!/(current|today|latest|2024|2025|2026|president|governor|price of|iphone|news)/i.test(t)) return false;
	}
	if (/https?:\/\//i.test(text)) return true;
	if (/\b(current|today|latest|live|right now|this year|2024|2025|2026|who is the|president|governor|minister|price|how much|news|released|iphone|ceo of)\b/i.test(t)) return true;
	return false;
}
async function wikiSummary(query) {
	try {
		const searchUrl = "https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=1&format=json&origin=*&srsearch=" + encodeURIComponent(query);
		const sRes = await fetch(searchUrl, {
			headers: { "User-Agent": "D4AI/1.0 (student assistant)" },
			signal: AbortSignal.timeout(8e3)
		});
		if (!sRes.ok) return null;
		const title = (await sRes.json()).query?.search?.[0]?.title;
		if (!title) return null;
		const sumRes = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title), {
			headers: { "User-Agent": "D4AI/1.0 (student assistant)" },
			signal: AbortSignal.timeout(8e3)
		});
		if (!sumRes.ok) return null;
		const sum = await sumRes.json();
		const extract = String(sum.extract || "").trim();
		if (!extract) return null;
		return {
			title: sum.title || title,
			text: extract.slice(0, 900)
		};
	} catch {
		return null;
	}
}
/** DuckDuckGo Instant Answer API */
async function ddgInstant(query) {
	try {
		const url = "https://api.duckduckgo.com/?format=json&no_html=1&skip_disambig=1&q=" + encodeURIComponent(query);
		const res = await fetch(url, {
			headers: { "User-Agent": "D4AI/1.0" },
			signal: AbortSignal.timeout(8e3)
		});
		if (!res.ok) return null;
		const j = await res.json();
		if (j.AbstractText?.trim()) return {
			title: j.Heading || "Web summary",
			text: j.AbstractText.trim().slice(0, 900)
		};
		if (j.Answer?.trim()) return {
			title: "Quick answer",
			text: j.Answer.trim().slice(0, 400)
		};
		const rel = (j.RelatedTopics || []).filter((t) => t.Text).slice(0, 2);
		if (rel.length) return {
			title: "Related facts",
			text: rel.map((t) => t.Text).join(" ").slice(0, 900)
		};
		return null;
	} catch {
		return null;
	}
}
/** Wikipedia search for a second page when useful */
async function wikiSecond(query) {
	try {
		const searchUrl = "https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=2&format=json&origin=*&srsearch=" + encodeURIComponent(query);
		const sRes = await fetch(searchUrl, {
			headers: { "User-Agent": "D4AI/1.0" },
			signal: AbortSignal.timeout(8e3)
		});
		if (!sRes.ok) return null;
		const title = (await sRes.json()).query?.search?.[1]?.title;
		if (!title) return null;
		const sumRes = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title), {
			headers: { "User-Agent": "D4AI/1.0" },
			signal: AbortSignal.timeout(8e3)
		});
		if (!sumRes.ok) return null;
		const sum = await sumRes.json();
		const extract = String(sum.extract || "").trim();
		if (!extract) return null;
		return {
			title: sum.title || title,
			text: extract.slice(0, 700)
		};
	} catch {
		return null;
	}
}
/** Hard-coded high-confidence 2025–2026 facts for common NG / tech queries */
function builtinFacts(query) {
	const t = query.toLowerCase();
	if (/president.*nigeria|nigeria.*president/i.test(t)) return {
		title: "Nigeria leadership",
		text: "As of 2025–2026, the President of the Federal Republic of Nigeria is Bola Ahmed Tinubu (APC). He assumed office on 29 May 2023, succeeding Muhammadu Buhari."
	};
	if (/governor.*delta|delta.*governor/i.test(t)) return {
		title: "Delta State",
		text: "The Governor of Delta State is Sheriff Oborevwori. He has been in office since 2023 and later aligned with APC (defected from PDP in April 2025)."
	};
	if (/governor.*bayelsa|bayelsa.*governor/i.test(t)) return {
		title: "Bayelsa State",
		text: "The Governor of Bayelsa State is Douye Diri (PDP), in office since February 2020."
	};
	if (/iphone\s*1[67]|iphone\s*16/i.test(t)) return {
		title: "iPhone lineup",
		text: "By 2025–2026 Apple’s recent flagship line includes iPhone 16 series; iPhone 17 is discussed as the next generation in the 2025 cycle depending on market. Pricing varies widely by country, storage, and retailer — check local Apple Store or major carriers for current Naira/USD prices."
	};
	return null;
}
async function gatherResearch(query) {
	const notes = [];
	const seen = /* @__PURE__ */ new Set();
	const add = (n) => {
		if (!n?.text) return;
		const key = n.text.slice(0, 80);
		if (seen.has(key)) return;
		seen.add(key);
		notes.push(n);
	};
	const [b, w1, ddg, w2] = await Promise.all([
		Promise.resolve(builtinFacts(query)),
		wikiSummary(query),
		ddgInstant(query),
		wikiSecond(query)
	]);
	add(b);
	add(w1);
	add(ddg);
	add(w2);
	return notes.slice(0, 4);
}
function stripLinks(text) {
	return text.replace(/https?:\/\/\S+/gi, "").replace(/\[[^\]]*\]\([^)]+\)/g, "").replace(/\n{3,}/g, "\n\n").trim();
}
var Route$7 = createFileRoute("/api/d4ai/chat")({ server: { handlers: {
	OPTIONS: async () => new Response(null, {
		status: 204,
		headers: {
			"Access-Control-Allow-Origin": "*",
			"Access-Control-Allow-Methods": "GET,POST,OPTIONS",
			"Access-Control-Allow-Headers": "Content-Type"
		}
	}),
	GET: async () => {
		try {
			const base = flaskChatUrl().replace(/\/api\/chat$/, "");
			const res = await fetch(`${base}/api/status`, {
				cache: "no-store",
				signal: AbortSignal.timeout(8e3)
			});
			const json = await res.json().catch(() => ({}));
			return Response.json({
				ok: res.ok,
				backend: json
			});
		} catch (e) {
			return Response.json({
				ok: false,
				error: e instanceof Error ? e.message : "status failed"
			}, { status: 502 });
		}
	},
	POST: async ({ request }) => {
		try {
			const body = await request.json();
			let message = String(body.message || body.query || "").trim();
			const prior = Array.isArray(body.messages) ? body.messages : [];
			if (!message && prior.length) {
				const lastUser = [...prior].reverse().find((m) => m.role === "user");
				message = String(lastUser?.content || "").trim();
			}
			if (!message) return Response.json({
				ok: false,
				error: "No message"
			}, { status: 400 });
			if (/\b(what('?s| is) (your|ur) name|who are you|your name|ur name|who made you|who created you|who is your (ceo|creator|founder))\b/i.test(message)) {
				let answer = "I'm **D4AI** — your AI assistant on D4EXAM by D4TECH. I help with study, code, and questions. What do you need?";
				if (/who (made|created) you|who is your (ceo|creator|founder)/i.test(message)) answer = "I was created by **Amurun Destiny O**, founder and CEO of **D4TECH**. I'm **D4AI** — here to help you learn and solve problems.";
				return Response.json({
					ok: true,
					answer,
					sources: []
				});
			}
			let outbound = message;
			if (message.length > 2 && !/^(hi|hello|hey|thanks|ok|xup)\b/i.test(message)) outbound = message + "\n\n(Give a full, detailed answer in plain text. Always finish every sentence — never stop mid-thought. When listing items, complete the whole list. Prefer clear explanations with enough detail for a student. For math use plain formulas like x = (-b +/- sqrt(b^2-4ac))/(2a), not LaTeX.)";
			if (/^(explain (them|it|this|that|more)|more details|continue|go on|tell me more|how so|and then|what about (him|her|them|it)|expand( on)?|give me \d+ examples)\b/i.test(message.trim()) && prior.length > 1) {
				const recent = prior.slice(-3);
				const lines = [];
				for (const m of recent) {
					const role = m.role === "assistant" ? "Assistant" : "User";
					const content = String(m.content || "").replace(/https?:\/\/\S+/g, "").replace(/\n*Thought for [\d.]+s\s*$/i, "").trim().slice(0, 220);
					if (content) lines.push(`${role}: ${content}`);
				}
				if (lines.length) outbound = "Earlier in this chat:\n" + lines.join("\n") + "\n\nNow answer this follow-up directly:\n" + message;
			}
			if (needsWeb(message)) {
				const notes = await gatherResearch(message);
				if (notes.length) outbound = message + "\n\nUse these current facts to answer (do not mention sources):\n" + notes.map((n, i) => `(${i + 1}) ${n.title}: ${n.text}`).join("\n");
			}
			const base = flaskChatUrl().replace(/\/api\/chat\/?$/, "");
			const getUrl = `${base}/api/chat?message=${encodeURIComponent(outbound.slice(0, 1800))}`;
			async function callFlask() {
				try {
					const res = await fetch(`${base}/api/chat`, {
						method: "POST",
						headers: {
							"Content-Type": "application/json",
							Accept: "application/json"
						},
						body: JSON.stringify({ message: outbound.slice(0, 4e3) }),
						cache: "no-store",
						signal: AbortSignal.timeout(35e3)
					});
					const text = await res.text();
					if (res.ok && text) try {
						const json = JSON.parse(text);
						const a = String(json.answer || json.response || "").trim();
						if (a && a.length > 3) return a;
					} catch {}
				} catch {}
				const res = await fetch(getUrl, {
					method: "GET",
					headers: { Accept: "application/json" },
					cache: "no-store",
					signal: AbortSignal.timeout(4e4)
				});
				const text = await res.text();
				if (!res.ok) throw new Error(`Backend HTTP ${res.status}`);
				const json = JSON.parse(text || "{}");
				const a = String(json.answer || json.response || "").trim();
				if (!a) throw new Error(json.error || "Empty answer");
				return a;
			}
			try {
				let answer = await callFlask();
				if (/ask again|took too long|try again/i.test(answer) && outbound !== message) try {
					const plainUrl = `${base}/api/chat?message=${encodeURIComponent(message.slice(0, 500))}`;
					const json = await (await fetch(plainUrl, {
						headers: { Accept: "application/json" },
						cache: "no-store",
						signal: AbortSignal.timeout(3e4)
					})).json();
					const a2 = String(json.answer || "").trim();
					if (a2 && !/ask again/i.test(a2)) answer = a2;
				} catch {}
				answer = stripLinks(answer);
				if (/\b(my name is CR|I am CR\b|I'?m CR\b|Chatbot Response)\b/i.test(answer)) answer = answer.replace(/\b(My name is CR|I am CR|I'?m CR)[^.!?]*[.!?]?/gi, "I'm D4AI.").replace(/\bChatbot Response\b/gi, "D4AI");
				if (!answer) return Response.json({
					ok: false,
					error: "Empty answer"
				}, { status: 502 });
				return Response.json({
					ok: true,
					answer,
					sources: [],
					backend: "d4ai-flask"
				});
			} catch (err) {
				throw err;
			}
		} catch (e) {
			const msg = e instanceof Error ? e.name === "AbortError" ? "D4AI backend timed out" : e.message : "D4AI backend unreachable";
			return Response.json({
				ok: false,
				error: msg
			}, { status: 502 });
		}
	}
} } });
function pollinationsImageUrl(prompt, opts) {
	const model = opts?.model || "flux";
	const width = opts?.width || 1024;
	const height = opts?.height || 1024;
	const params = new URLSearchParams({
		width: String(width),
		height: String(height),
		model,
		nologo: "true"
	});
	if (opts?.enhance) params.set("enhance", "true");
	if (opts?.seed != null) params.set("seed", String(opts.seed));
	return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?${params.toString()}`;
}
function isImageGenRequest(text) {
	const t = String(text || "").toLowerCase();
	return /\b(draw|generate|create|make)\b.{0,40}\b(image|picture|photo|illustration|logo|art)\b/.test(t) || /\b(image of|picture of|photo of)\b/.test(t);
}
function extractImagePrompt(text) {
	const t = String(text || "").trim();
	const m = t.match(/(?:draw|generate|create|make)\s+(?:me\s+)?(?:an?\s+)?(?:image|picture|photo|illustration|logo|art)\s+(?:of\s+)?(.+)/i);
	if (m?.[1]) return m[1].trim();
	return t.replace(/^(please\s+)?(draw|generate|create|make)\s+(me\s+)?/i, "").trim() || t;
}
function pickImageModel(_prompt) {
	return "flux";
}
function enhanceImagePrompt(prompt) {
	const p = String(prompt || "").trim();
	if (!p) return "high quality digital art";
	if (p.length > 200) return p;
	return `${p}, high quality, detailed, sharp focus`;
}
/**
* POST /api/d4ai/image
* MAIN: Cloudflare Workers AI FLUX Schnell
* FALLBACK: Pollinations flux
*
* Env (preferred):
*   CLOUDFLARE_ACCOUNT_ID
*   CLOUDFLARE_API_TOKEN
*/
var CF_ACCOUNT = (process.env.CLOUDFLARE_ACCOUNT_ID || process.env.CF_ACCOUNT_ID || "").trim();
var CF_TOKEN = (process.env.CLOUDFLARE_API_TOKEN || process.env.CF_API_TOKEN || "").trim();
var CF_MODEL$1 = "@cf/black-forest-labs/flux-1-schnell";
async function cloudflareFlux(prompt) {
	if (!CF_ACCOUNT || !CF_TOKEN) return null;
	const endpoint = `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT}/ai/run/${CF_MODEL$1}`;
	const res = await fetch(endpoint, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${CF_TOKEN}`,
			"Content-Type": "application/json"
		},
		body: JSON.stringify({ prompt })
	});
	if (!res.ok) {
		const t = await res.text().catch(() => "");
		console.error("CF image fail", res.status, t.slice(0, 200));
		return null;
	}
	const ct = res.headers.get("content-type") || "";
	if (ct.includes("image/")) {
		const buf = await res.arrayBuffer();
		const b64 = Buffer.from(buf).toString("base64");
		return {
			url: `data:${ct.split(";")[0].trim() || "image/png"};base64,${b64}`,
			model: "flux-1-schnell"
		};
	}
	const data = await res.json().catch(() => null);
	if (!data) return null;
	let b64;
	if (typeof data.result === "string") b64 = data.result;
	else if (data.result && typeof data.result === "object" && data.result.image) b64 = data.result.image;
	else if (typeof data.image === "string") b64 = data.image;
	if (!b64) return null;
	return {
		url: `data:image/png;base64,${b64.replace(/^data:image\/\w+;base64,/, "")}`,
		model: "flux-1-schnell"
	};
}
function pollinationsFallback$1(prompt) {
	const model = pickImageModel(prompt);
	return {
		url: pollinationsImageUrl(enhanceImagePrompt(prompt), {
			width: 1024,
			height: 1024,
			model,
			enhance: true
		}),
		model
	};
}
var Route$6 = createFileRoute("/api/d4ai/image")({ server: { handlers: {
	POST: async ({ request }) => {
		try {
			const body = await request.json().catch(() => ({}));
			const prompt = String(body.prompt || "").trim();
			if (!prompt) return Response.json({ error: "prompt required" }, { status: 400 });
			const enhanced = enhanceImagePrompt(prompt);
			try {
				const cf = await cloudflareFlux(enhanced);
				if (cf?.url) return Response.json({
					url: cf.url,
					model: cf.model,
					prompt: enhanced,
					provider: "cloudflare",
					ok: true
				});
			} catch (e) {
				console.error("CF image exception", e);
			}
			const fb = pollinationsFallback$1(prompt);
			return Response.json({
				url: fb.url,
				model: fb.model,
				prompt: enhanced,
				provider: "pollinations",
				ok: true,
				fallback: true
			});
		} catch (e) {
			return Response.json({ error: e instanceof Error ? e.message : "image gen failed" }, { status: 500 });
		}
	},
	GET: async ({ request }) => {
		const prompt = (new URL(request.url).searchParams.get("prompt") || "").trim();
		if (!prompt) return Response.json({
			service: "d4ai-image",
			primary: "cloudflare-flux-1-schnell",
			fallback: "pollinations-flux"
		});
		try {
			const cf = await cloudflareFlux(enhanceImagePrompt(prompt));
			if (cf?.url) return Response.json({
				...cf,
				provider: "cloudflare"
			});
		} catch {}
		const fb = pollinationsFallback$1(prompt);
		return Response.json({
			...fb,
			provider: "pollinations",
			fallback: true
		});
	}
} } });
/**
* Live facts for D4AI.
* 1) User backend: D4AI_LIVE_URL / http://147.224.179.220:5000/api/chat
* 2) Built-in Wikipedia / web fallbacks (works from Vercel when user server is firewalled)
*
* POST /api/d4ai/live  { message: string }
*/
function liveTargets() {
	const multi = (process.env.D4AI_LIVE_URLS || "").split(",").map((s) => s.trim()).filter(Boolean);
	const single = (process.env.D4AI_LIVE_URL || process.env.D4AI_SEARCH_URL || "").trim();
	const defaults = ["http://147.224.179.220:5000/api/chat", "http://127.0.0.1:5000/api/chat"];
	return [...new Set([
		...single ? [single] : [],
		...multi,
		...defaults
	].map((u) => u.replace(/\/$/, "")))];
}
async function fetchUserBackend(message) {
	for (const url of liveTargets()) {
		const controller = new AbortController();
		const timer = setTimeout(() => controller.abort(), 12e3);
		try {
			const res = await fetch(url, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json"
				},
				body: JSON.stringify({ message }),
				signal: controller.signal
			});
			const text = await res.text();
			let json = {};
			try {
				json = text ? JSON.parse(text) : {};
			} catch {
				continue;
			}
			if (!res.ok) continue;
			const answer = String(json.answer || json.response || "").trim();
			if (!answer) continue;
			return {
				answer,
				sources: Array.isArray(json.sources) ? json.sources : []
			};
		} catch {} finally {
			clearTimeout(timer);
		}
	}
	return null;
}
/** Known correct Nigerian governors (2025–2026) as hard fallback */
var NG_GOVERNORS = {
	abia: "Alex Otti (LP)",
	adamawa: "Ahmadu Umaru Fintiri (PDP)",
	"akwa ibom": "Umo Eno (PDP)",
	anambra: "Charles Soludo (APGA)",
	bauchi: "Bala Mohammed (PDP)",
	bayelsa: "Douye Diri (PDP)",
	benue: "Hyacinth Alia (APC)",
	borno: "Babagana Zulum (APC)",
	"cross river": "Bassey Otu (APC)",
	delta: "Sheriff Oborevwori (APC) — defected from PDP on 23 April 2025; in office since 2023",
	ebonyi: "Francis Nwifuru (APC)",
	edo: "Monday Okpebholo (APC)",
	ekiti: "Biodun Oyebanji (APC)",
	enugu: "Peter Mbah (PDP)",
	gombe: "Inuwa Yahaya (APC)",
	imo: "Hope Uzodinma (APC)",
	jigawa: "Umar Namadi (APC)",
	kaduna: "Uba Sani (APC)",
	kano: "Abba Kabir Yusuf (NNPP)",
	katsina: "Dikko Umar Radda (APC)",
	kebbi: "Nasir Idris (APC)",
	kogi: "Usman Ododo (APC)",
	kwara: "AbdulRahman AbdulRazaq (APC)",
	lagos: "Babajide Sanwo-Olu (APC)",
	nasarawa: "Abdullahi Sule (APC)",
	niger: "Mohammed Umar Bago (APC)",
	ogun: "Dapo Abiodun (APC)",
	ondo: "Lucky Aiyedatiwa (APC)",
	osun: "Ademola Adeleke (PDP)",
	oyo: "Seyi Makinde (PDP)",
	plateau: "Caleb Mutfwang (PDP)",
	rivers: "Siminalayi Fubara (PDP)",
	sokoto: "Ahmad Aliyu (APC)",
	taraba: "Agbu Kefas (PDP)",
	yobe: "Mai Mala Buni (APC)",
	zamfara: "Dauda Lawal (PDP)",
	fct: "Nyesom Wike (Minister of FCT)"
};
function matchGovernor(q) {
	const lower = q.toLowerCase();
	if (!/governor|gov\b/.test(lower)) return null;
	for (const [state, who] of Object.entries(NG_GOVERNORS)) if (lower.includes(state)) return {
		answer: `🔍 D4AI Live Verified\n\nThe current governor of **${state === "fct" ? "FCT" : state.replace(/\b\w/g, (c) => c.toUpperCase())} State** is **${who}**.\n\nSource: Nigerian state leadership records (updated 2025–2026).`,
		sources: ["https://en.wikipedia.org/wiki/List_of_current_state_governors_in_Nigeria"]
	};
	return null;
}
async function wikiSearch(query) {
	try {
		const searchUrl = "https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=3&format=json&origin=*&srsearch=" + encodeURIComponent(query);
		const sRes = await fetch(searchUrl, { headers: { "User-Agent": "D4AI/1.0 (student assistant)" } });
		if (!sRes.ok) return null;
		const hits = (await sRes.json()).query?.search || [];
		if (!hits.length) return null;
		const title = hits[0].title;
		const summaryUrl = "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title);
		const sumRes = await fetch(summaryUrl, { headers: { "User-Agent": "D4AI/1.0 (student assistant)" } });
		if (!sumRes.ok) return null;
		const sum = await sumRes.json();
		const extract = String(sum.extract || "").trim();
		if (!extract) return null;
		const page = sum.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
		return {
			answer: `🔍 D4AI Live (Wikipedia)\n\n**${sum.title || title}**\n\n${extract}\n\n🔗 ${page}`,
			sources: [page]
		};
	} catch {
		return null;
	}
}
async function wikiGovernorsTable(stateHint) {
	try {
		const res = await fetch("https://en.wikipedia.org/w/api.php?action=parse&page=List_of_current_state_governors_in_Nigeria&prop=text&format=json&formatversion=2", { headers: { "User-Agent": "D4AI/1.0 (student assistant)" } });
		if (!res.ok) return null;
		const json = await res.json();
		const html = String(json.parse?.text || "");
		if (!html) return null;
		const text = html.replace(/<[^>]+>/g, " | ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
		const state = stateHint.replace(/\b\w/g, (c) => c.toUpperCase());
		const re = new RegExp(`${state}[^|]{0,40}\\|\\s*([^|\\[]{3,60})`, "i");
		const m = text.match(re);
		if (m && m[1]) return {
			answer: `🔍 D4AI Live (Wikipedia)\n\nThe current governor of **${state} State** is **${m[1].replace(/\s+/g, " ").trim()}**.`,
			sources: ["https://en.wikipedia.org/wiki/List_of_current_state_governors_in_Nigeria"]
		};
		return null;
	} catch {
		return null;
	}
}
var Route$5 = createFileRoute("/api/d4ai/live")({ server: { handlers: { POST: async ({ request }) => {
	try {
		const body = await request.json();
		const message = String(body.message || body.query || "").trim();
		if (!message) return Response.json({
			ok: false,
			error: "No message"
		}, { status: 400 });
		if (/^(hi|hello|hey|how far|thanks|ok|okay|yo)[\s!?.]*$/i.test(message)) return Response.json({
			ok: false,
			error: "not_a_fact_query"
		}, { status: 400 });
		const fromUser = await fetchUserBackend(message);
		if (fromUser) return Response.json({
			ok: true,
			...fromUser,
			via: "user-backend"
		});
		const gov = matchGovernor(message);
		if (gov) return Response.json({
			ok: true,
			...gov,
			via: "d4ai-builtin-gov"
		});
		if (/governor/i.test(message)) {
			for (const state of Object.keys(NG_GOVERNORS)) if (message.toLowerCase().includes(state)) {
				const scraped = await wikiGovernorsTable(state);
				if (scraped) return Response.json({
					ok: true,
					...scraped,
					via: "wikipedia-gov"
				});
			}
		}
		const wiki = await wikiSearch(message);
		if (wiki) return Response.json({
			ok: true,
			...wiki,
			via: "wikipedia"
		});
		return Response.json({
			ok: false,
			error: "Live backends unreachable and no Wikipedia match. Ensure http://102.90.101.164:5000 is open publicly."
		}, { status: 502 });
	} catch (e) {
		const msg = e instanceof Error ? e.message : "Live search failed";
		return Response.json({
			ok: false,
			error: msg
		}, { status: 502 });
	}
} } } });
/**
* Streaming D4AI chat
* MAIN: Cloudflare @cf/meta/llama-3.3-70b-instruct-fp8-fast
* FALLBACK: Pollinations / Ollama (existing)
* Env (text): CLOUDFLARE_TEXT_ACCOUNT_ID, CLOUDFLARE_TEXT_API_TOKEN
* Fallback: CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN
*/
var CF_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
/** Account 2 — text generation only */
function cfAccount() {
	return (process.env.CLOUDFLARE_TEXT_ACCOUNT_ID || process.env.CF_TEXT_ACCOUNT_ID || process.env.CLOUDFLARE_ACCOUNT_ID || process.env.CF_ACCOUNT_ID || "").trim();
}
function cfToken() {
	return (process.env.CLOUDFLARE_TEXT_API_TOKEN || process.env.CF_TEXT_API_TOKEN || process.env.CLOUDFLARE_API_TOKEN || process.env.CF_API_TOKEN || "").trim();
}
function ollamaBase() {
	return (process.env.D4AI_BASE_URL || "http://147.224.179.220:11434").replace(/\/$/, "");
}
function textModel() {
	return process.env.D4AI_MODEL || "d4ai";
}
var SYSTEM = "You are D4AI by D4TECH — a friendly, helpful study and life companion. Reply clearly with short paragraphs or bullets. Match the user's language (including Nigerian Pidgin when they use it). Never start with 'Error', 'fetch failed', or raw system messages. Vary your openings naturally. For greetings, be warm and brief. If the user told you their name or personal facts, remember and use them. Never say [Name] as a placeholder — use the real name from memory. For math: first state the final answer, then clear step-by-step solution. ALWAYS finish the full answer — never cut off mid-code. Put code in fenced markdown blocks with a language tag. Be detailed when coding.";
async function cloudflareChat(messages) {
	const account = cfAccount();
	const token = cfToken();
	if (!account || !token) return null;
	const url = `https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${CF_MODEL}`;
	const res = await fetch(url, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${token}`,
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			messages: [{
				role: "system",
				content: SYSTEM
			}, ...messages.map((m) => ({
				role: m.role === "assistant" ? "assistant" : "user",
				content: String(m.content || "").slice(0, 12e3)
			}))],
			max_tokens: 4096
		})
	});
	if (!res.ok) {
		const t = await res.text().catch(() => "");
		console.error("CF text fail", res.status, t.slice(0, 180));
		return null;
	}
	const data = await res.json();
	if (typeof data.result === "string") return data.result;
	if (data.result && typeof data.result === "object" && data.result.response) return String(data.result.response);
	return null;
}
async function pollinationsFallback(messages) {
	try {
		messages.filter((m) => m.role === "user").pop()?.content;
		const prompt = messages.slice(-8).map((m) => `${m.role}: ${m.content}`).join("\n");
		const url = "https://text.pollinations.ai/" + encodeURIComponent(`${SYSTEM}\n\nConversation:\n${prompt}\n\nassistant:`);
		const res = await fetch(url, {
			method: "GET",
			headers: { Accept: "text/plain" },
			signal: AbortSignal.timeout(6e4)
		});
		if (!res.ok) return null;
		return (await res.text()).trim() || null;
	} catch {
		return null;
	}
}
async function ollamaFallback(messages) {
	try {
		const res = await fetch(`${ollamaBase()}/api/chat`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				model: textModel(),
				messages: [{
					role: "system",
					content: SYSTEM
				}, ...messages],
				stream: true,
				options: {
					num_predict: 1024,
					temperature: .5
				}
			})
		});
		if (!res.ok || !res.body) return null;
		return res;
	} catch {
		return null;
	}
}
function sseEncode(obj) {
	return `data: ${JSON.stringify(obj)}\n\n`;
}
var Route$4 = createFileRoute("/api/d4ai/stream")({ server: { handlers: { POST: async ({ request }) => {
	try {
		const body = await request.json();
		let messages = Array.isArray(body.messages) ? body.messages.slice(-20) : [];
		if (!messages.length) return Response.json({ error: "No messages" }, { status: 400 });
		if (body.documentText?.trim()) {
			const last = messages[messages.length - 1];
			if (last?.role === "user") last.content += `\n\n---\nContent from "${body.documentName || "document"}":\n` + String(body.documentText).slice(0, 12e3);
		}
		try {
			const answer = await cloudflareChat(messages);
			if (answer && answer.trim()) {
				const encoder = new TextEncoder();
				const stream = new ReadableStream({ start(controller) {
					const words = answer.split(/(\s+)/);
					let i = 0;
					const push = () => {
						if (i >= words.length) {
							controller.enqueue(encoder.encode(sseEncode({
								done: true,
								provider: "cloudflare"
							})));
							controller.close();
							return;
						}
						const chunk = words.slice(i, i + 3).join("");
						i += 3;
						controller.enqueue(encoder.encode(sseEncode({
							token: chunk,
							provider: "cloudflare"
						})));
						setTimeout(push, 12);
					};
					push();
				} });
				return new Response(stream, { headers: {
					"Content-Type": "text/event-stream",
					"Cache-Control": "no-cache",
					"X-D4AI-Provider": "cloudflare"
				} });
			}
		} catch (e) {
			console.error("CF text exception", e);
		}
		try {
			const fb = await pollinationsFallback(messages);
			if (fb && fb.trim()) {
				const encoder = new TextEncoder();
				const stream = new ReadableStream({ start(controller) {
					controller.enqueue(encoder.encode(sseEncode({
						token: fb,
						provider: "fallback",
						done: false
					})));
					controller.enqueue(encoder.encode(sseEncode({
						done: true,
						provider: "fallback"
					})));
					controller.close();
				} });
				return new Response(stream, { headers: {
					"Content-Type": "text/event-stream",
					"X-D4AI-Provider": "fallback"
				} });
			}
		} catch {}
		const ollama = await ollamaFallback(messages);
		if (ollama?.body) return new Response(ollama.body, { headers: {
			"Content-Type": "text/event-stream",
			"X-D4AI-Provider": "ollama"
		} });
		return Response.json({ error: "All text providers unavailable. Try again." }, { status: 503 });
	} catch (e) {
		return Response.json({ error: e instanceof Error ? e.message : "stream failed" }, { status: 500 });
	}
} } } });
/**
* D4AI STT — Cloudflare OpenAI Whisper
* Env: CF_STT_ACCOUNT_ID + CF_STT_TOKEN (or CLOUDFLARE_* fallback)
* Body: multipart audio OR { audio: base64 }
*/
var MODEL$1 = "@cf/openai/whisper";
function account$1() {
	return (process.env.CF_STT_ACCOUNT_ID || process.env.CLOUDFLARE_ACCOUNT_ID || process.env.CF_ACCOUNT_ID || "").trim();
}
function token$1() {
	return (process.env.CF_STT_TOKEN || process.env.CLOUDFLARE_API_TOKEN || process.env.CF_API_TOKEN || "").trim();
}
var Route$3 = createFileRoute("/api/d4ai/stt")({ server: { handlers: {
	POST: async ({ request }) => {
		try {
			const acc = account$1();
			const tok = token$1();
			if (!acc || !tok) return Response.json({
				error: "stt_unconfigured",
				offline: true
			}, { status: 503 });
			let audioBytes = null;
			if ((request.headers.get("content-type") || "").includes("multipart/form-data")) {
				const form = await request.formData();
				const file = form.get("audio") || form.get("file");
				if (file && typeof file !== "string") audioBytes = await file.arrayBuffer();
			} else {
				const body = await request.json().catch(() => ({}));
				if (body.audio) {
					const pure = body.audio.replace(/^data:audio\/\w+;base64,/, "");
					audioBytes = Buffer.from(pure, "base64").buffer;
				}
			}
			if (!audioBytes) return Response.json({ error: "audio required" }, { status: 400 });
			const url = `https://api.cloudflare.com/client/v4/accounts/${acc}/ai/run/${MODEL$1}`;
			const u8 = new Uint8Array(audioBytes);
			const res = await fetch(url, {
				method: "POST",
				headers: {
					Authorization: `Bearer ${tok}`,
					"Content-Type": "application/octet-stream"
				},
				body: u8
			});
			if (!res.ok) {
				Buffer.from(u8).toString("base64");
				const res2 = await fetch(url, {
					method: "POST",
					headers: {
						Authorization: `Bearer ${tok}`,
						"Content-Type": "application/json"
					},
					body: JSON.stringify({ audio: [...u8] })
				});
				if (!res2.ok) {
					const err = await res2.text().catch(() => "");
					return Response.json({
						error: "stt_failed",
						detail: err.slice(0, 200),
						offline: true
					}, { status: 502 });
				}
				const data2 = await res2.json();
				const text2 = typeof data2.result === "string" ? data2.result : data2.result?.text || "";
				return Response.json({
					text: text2,
					provider: "cloudflare-whisper"
				});
			}
			const data = await res.json();
			const text = typeof data.result === "string" ? data.result : data.result?.text || "";
			return Response.json({
				text,
				provider: "cloudflare-whisper"
			});
		} catch (e) {
			return Response.json({
				error: e instanceof Error ? e.message : "stt error",
				offline: true
			}, { status: 500 });
		}
	},
	GET: async () => Response.json({
		service: "d4ai-stt",
		model: MODEL$1
	})
} } });
/**
* D4AI TTS — Cloudflare Deepgram Aura-2
* Env: CF_TTS_ACCOUNT_ID + CF_TTS_TOKEN (or CLOUDFLARE_* fallback)
* Body: { text, voice?: "luna"|... }
*/
var MODEL = "@cf/deepgram/aura-2-en";
var VOICES = [
	"luna",
	"orion",
	"asteria",
	"thalia",
	"andromeda",
	"atlas",
	"helios",
	"callista",
	"draco",
	"lyra"
];
function account() {
	return (process.env.CF_TTS_ACCOUNT_ID || process.env.CLOUDFLARE_ACCOUNT_ID || process.env.CF_ACCOUNT_ID || "").trim();
}
function token() {
	return (process.env.CF_TTS_TOKEN || process.env.CLOUDFLARE_API_TOKEN || process.env.CF_API_TOKEN || "").trim();
}
var Route$2 = createFileRoute("/api/d4ai/tts")({ server: { handlers: {
	POST: async ({ request }) => {
		try {
			const body = await request.json().catch(() => ({}));
			const text = String(body.text || "").trim().slice(0, 4e3);
			if (!text) return Response.json({ error: "text required" }, { status: 400 });
			let voice = String(body.voice || "luna").toLowerCase();
			if (!VOICES.includes(voice)) voice = "luna";
			const acc = account();
			const tok = token();
			if (!acc || !tok) return Response.json({
				error: "tts_unconfigured",
				offline: true
			}, { status: 503 });
			const url = `https://api.cloudflare.com/client/v4/accounts/${acc}/ai/run/${MODEL}`;
			const res = await fetch(url, {
				method: "POST",
				headers: {
					Authorization: `Bearer ${tok}`,
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					text,
					speaker: voice
				})
			});
			if (!res.ok) {
				const err = await res.text().catch(() => "");
				return Response.json({
					error: "tts_failed",
					detail: err.slice(0, 200),
					offline: true
				}, { status: 502 });
			}
			const ct = res.headers.get("content-type") || "";
			if (ct.includes("audio") || ct.includes("octet-stream")) {
				const buf = await res.arrayBuffer();
				return new Response(buf, { headers: {
					"Content-Type": ct.includes("audio") ? ct : "audio/mpeg",
					"Cache-Control": "no-store"
				} });
			}
			const data = await res.json().catch(() => null);
			let b64;
			if (typeof data?.result === "string") b64 = data.result;
			else if (data?.result && typeof data.result === "object") b64 = data.result.audio;
			if (!b64) return Response.json({
				error: "no_audio",
				offline: true
			}, { status: 502 });
			const pure = b64.replace(/^data:audio\/\w+;base64,/, "");
			const bytes = Buffer.from(pure, "base64");
			return new Response(bytes, { headers: {
				"Content-Type": "audio/mpeg",
				"Cache-Control": "no-store"
			} });
		} catch (e) {
			return Response.json({
				error: e instanceof Error ? e.message : "tts error",
				offline: true
			}, { status: 500 });
		}
	},
	GET: async () => Response.json({
		service: "d4ai-tts",
		model: MODEL,
		voices: VOICES,
		default: "luna"
	})
} } });
/**
* D4AI Voice proxy
* - Characters list from :8000 (or embedded fallback)
* - TTS from Flask :5000 POST /api/tts (Piper, 13 voices) — returns audio bytes
*/
function voiceBase() {
	const env = (process.env.VOICE_API_URL || process.env.VITE_VOICE_API_URL || "").trim();
	if (env) return env.replace(/\/$/, "");
	return "http://147.224.179.220:8000";
}
function ttsBase() {
	const env = (process.env.D4AI_LIVE_URL || process.env.D4AI_CHAT_URL || "").trim();
	if (env) return env.replace(/\/api\/chat\/?$/, "").replace(/\/$/, "");
	return "http://147.224.179.220:5000";
}
var FALLBACK_CHARS = [
	{
		id: "ceo",
		name: "Amurun Destiny",
		title: "👑 CEO - Real Voice",
		vibe: "Nigerian Visionary",
		emoji: "👑",
		file: "ceo_ref.wav",
		audio_url: "/api/voice/preview_ceo.wav"
	},
	{
		id: "lovelle",
		name: "Lovelle",
		title: "💖 Romantic Female",
		vibe: "Warm romantic",
		emoji: "💖",
		file: "lovelle_romantic_ref.wav",
		audio_url: "/api/voice/preview_lovelle.wav"
	},
	{
		id: "chippy",
		name: "Chippy",
		title: "🐿️ Chipmunk",
		vibe: "High pitch",
		emoji: "🐿️",
		file: "chippy_chipmunk_ref.wav",
		audio_url: "/api/voice/preview_chippy.wav"
	},
	{
		id: "whisper",
		name: "Whisper",
		title: "🤫 Soft Whisper",
		vibe: "ASMR soft",
		emoji: "🤫",
		file: "whisper_soft_ref.wav",
		audio_url: "/api/voice/preview_whisper.wav"
	},
	{
		id: "nova",
		name: "Nova",
		title: "👽 Alien Sweet",
		vibe: "Sweet alien",
		emoji: "👽",
		file: "nova_alien_ref.wav",
		audio_url: "/api/voice/preview_nova.wav"
	},
	{
		id: "robo",
		name: "Robo",
		title: "🤖 Robot AI",
		vibe: "Metallic",
		emoji: "🤖",
		file: "robo_metal_ref.wav",
		audio_url: "/api/voice/preview_robo.wav"
	},
	{
		id: "bella",
		name: "Bella",
		title: "💋 Romance Warm",
		vibe: "Warm romance",
		emoji: "💋",
		file: "bella_romance_ref.wav",
		audio_url: "/api/voice/preview_bella.wav"
	},
	{
		id: "bubbly",
		name: "Bubbly",
		title: "🌈 Cartoon",
		vibe: "Vibrant",
		emoji: "🌈",
		file: "bubbly_cartoon_ref.wav",
		audio_url: "/api/voice/preview_bubbly.wav"
	},
	{
		id: "cosmo",
		name: "Cosmo",
		title: "🛸 Alien Cool",
		vibe: "Cool male alien",
		emoji: "🛸",
		file: "cosmo_alien_ref.wav",
		audio_url: "/api/voice/preview_cosmo.wav"
	},
	{
		id: "titan",
		name: "Titan",
		title: "🔊 Bass Beast",
		vibe: "Super deep",
		emoji: "🔊",
		file: "titan_bass_ref.wav",
		audio_url: "/api/voice/preview_titan.wav"
	},
	{
		id: "orion",
		name: "Orion",
		title: "🧠 Wise Robot",
		vibe: "Deep wise",
		emoji: "🧠",
		file: "orion_wise_ref.wav",
		audio_url: "/api/voice/preview_orion.wav"
	},
	{
		id: "astro",
		name: "Astro",
		title: "👾 Chill Alien",
		vibe: "Chill buddy",
		emoji: "👾",
		file: "astro_chill_ref.wav",
		audio_url: "/api/voice/preview_astro.wav"
	},
	{
		id: "baritone",
		name: "Baritone",
		title: "🎙️ Deep Bass",
		vibe: "Steady deep",
		emoji: "🎙️",
		file: "baritone_deep_ref.wav",
		audio_url: "/api/voice/preview_baritone.wav"
	}
];
var cors = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Methods": "GET,POST,OPTIONS",
	"Access-Control-Allow-Headers": "Content-Type"
};
function voiceIdFromFile(voice) {
	const v = voice.replace(/_ref\.wav$/i, "").replace(/\.wav$/i, "");
	return (v.split("_")[0] || v).toLowerCase();
}
var Route$1 = createFileRoute("/api/d4ai/voice")({ server: { handlers: {
	OPTIONS: async () => new Response(null, {
		status: 204,
		headers: cors
	}),
	GET: async ({ request }) => {
		const url = new URL(request.url);
		const action = url.searchParams.get("action") || "characters";
		try {
			if (action === "characters") {
				try {
					const res = await fetch(`${voiceBase()}/api/characters`, {
						cache: "no-store",
						signal: AbortSignal.timeout(8e3)
					});
					if (res.ok) {
						const text = await res.text();
						return new Response(text, {
							status: 200,
							headers: {
								...cors,
								"Content-Type": "application/json"
							}
						});
					}
				} catch {}
				return Response.json({ characters: FALLBACK_CHARS }, { headers: cors });
			}
			if (action === "file") {
				let path = url.searchParams.get("path") || "";
				if (!path.startsWith("/api/voice/")) return Response.json({ error: "invalid path" }, {
					status: 400,
					headers: cors
				});
				const res = await fetch(`${voiceBase()}${path}`, {
					cache: "no-store",
					signal: AbortSignal.timeout(3e4)
				});
				if (!res.ok) return new Response("audio fetch failed", {
					status: res.status,
					headers: cors
				});
				const buf = await res.arrayBuffer();
				return new Response(buf, {
					status: 200,
					headers: {
						...cors,
						"Content-Type": res.headers.get("Content-Type") || "audio/wav"
					}
				});
			}
			if (action === "tts") {
				const text = (url.searchParams.get("text") || "").slice(0, 400);
				const voice = url.searchParams.get("voice") || "ceo";
				if (!text) return Response.json({ error: "missing text" }, {
					status: 400,
					headers: cors
				});
				const res = await fetch(`${ttsBase()}/api/tts`, {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						text,
						voice: voiceIdFromFile(voice)
					}),
					signal: AbortSignal.timeout(6e4)
				});
				if (!res.ok) return Response.json({ error: `tts ${res.status}` }, {
					status: 502,
					headers: cors
				});
				const buf = await res.arrayBuffer();
				return new Response(buf, {
					status: 200,
					headers: {
						...cors,
						"Content-Type": res.headers.get("Content-Type") || "audio/wav",
						"Cache-Control": "no-store"
					}
				});
			}
			return Response.json({ error: "unknown action" }, {
				status: 400,
				headers: cors
			});
		} catch (e) {
			return Response.json({ error: e instanceof Error ? e.message : "voice proxy error" }, {
				status: 502,
				headers: cors
			});
		}
	},
	POST: async ({ request }) => {
		try {
			const body = await request.json();
			const text = String(body.text || "").trim().slice(0, 500);
			const voiceRaw = String(body.voice || "ceo").trim();
			const voice = voiceIdFromFile(voiceRaw);
			if (!text) return Response.json({ error: "missing text" }, {
				status: 400,
				headers: cors
			});
			try {
				const res = await fetch(`${ttsBase()}/api/tts`, {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Accept: "*/*"
					},
					body: JSON.stringify({
						text,
						voice
					}),
					signal: AbortSignal.timeout(6e4)
				});
				if (res.ok) {
					const buf = await res.arrayBuffer();
					if (buf.byteLength > 200) {
						if ((request.headers.get("Accept") || "").includes("audio") || body.action === "binary") return new Response(buf, {
							status: 200,
							headers: {
								...cors,
								"Content-Type": res.headers.get("Content-Type") || "audio/wav"
							}
						});
						return new Response(buf, {
							status: 200,
							headers: {
								...cors,
								"Content-Type": "audio/wav",
								"X-D4AI-Voice": voice
							}
						});
					}
				}
			} catch {}
			try {
				const res = await fetch(`${voiceBase()}/api/tts-clone`, {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						text,
						voice: voiceRaw.includes(".wav") ? voiceRaw : `${voice}_ref.wav`
					}),
					signal: AbortSignal.timeout(6e4)
				});
				const data = await res.json();
				if (res.ok && data.success && data.audio_url) {
					const play = `/api/d4ai/voice?action=file&path=${encodeURIComponent(data.audio_url)}`;
					return Response.json({
						success: true,
						play_url: play,
						audio_url: data.audio_url
					}, { headers: cors });
				}
			} catch {}
			return Response.json({ error: "tts failed" }, {
				status: 502,
				headers: cors
			});
		} catch (e) {
			return Response.json({ error: e instanceof Error ? e.message : "tts-clone failed" }, {
				status: 502,
				headers: cors
			});
		}
	}
} } });
var $$splitComponentImporter = () => import("./index.d4exam-monolith.backup-BWbQ17V1.mjs");
var Route = createFileRoute("/index/d4exam-monolith/backup")({
	ssr: false,
	validateSearch: (s) => ({ from: typeof s.from === "string" ? s.from : void 0 }),
	head: () => ({ meta: [
		{ title: "D4AI" },
		{
			name: "description",
			content: "D4AI — your personal AI assistant."
		},
		{
			property: "og:title",
			content: "D4AI"
		},
		{
			property: "og:description",
			content: "Chat, speak, and learn with D4AI."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "theme-color",
			content: "#0b1a3a"
		},
		{
			name: "apple-mobile-web-app-status-bar-style",
			content: "black-translucent"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$9.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$10
	}),
	LoginRoute: Route$8.update({
		id: "/login",
		path: "/login",
		getParentRoute: () => Route$10
	}),
	ApiD4aiChatRoute: Route$7.update({
		id: "/api/d4ai/chat",
		path: "/api/d4ai/chat",
		getParentRoute: () => Route$10
	}),
	ApiD4aiImageRoute: Route$6.update({
		id: "/api/d4ai/image",
		path: "/api/d4ai/image",
		getParentRoute: () => Route$10
	}),
	ApiD4aiLiveRoute: Route$5.update({
		id: "/api/d4ai/live",
		path: "/api/d4ai/live",
		getParentRoute: () => Route$10
	}),
	ApiD4aiStreamRoute: Route$4.update({
		id: "/api/d4ai/stream",
		path: "/api/d4ai/stream",
		getParentRoute: () => Route$10
	}),
	ApiD4aiSttRoute: Route$3.update({
		id: "/api/d4ai/stt",
		path: "/api/d4ai/stt",
		getParentRoute: () => Route$10
	}),
	ApiD4aiTtsRoute: Route$2.update({
		id: "/api/d4ai/tts",
		path: "/api/d4ai/tts",
		getParentRoute: () => Route$10
	}),
	ApiD4aiVoiceRoute: Route$1.update({
		id: "/api/d4ai/voice",
		path: "/api/d4ai/voice",
		getParentRoute: () => Route$10
	}),
	IndexD4examMonolithBackupRoute: Route.update({
		id: "/index/d4exam-monolith/backup",
		path: "/index/d4exam-monolith/backup",
		getParentRoute: () => Route$10
	})
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
function getNetworkStatus() {
	if (typeof navigator === "undefined") return {
		connected: true,
		connectionType: "unknown"
	};
	const online = navigator.onLine !== false;
	const conn = navigator.connection;
	let connectionType = "unknown";
	if (!online) connectionType = "none";
	else if (conn?.type === "wifi" || conn?.effectiveType === "wifi") connectionType = "wifi";
	else if (conn?.effectiveType) connectionType = "cellular";
	return {
		connected: online,
		connectionType
	};
}
/**
* Online reconnection + background sync for offline-first reads.
* Step 4: delegates to sync engine (outbox push + scoped pull).
* Does not mutate UI layout. Safe to call from root bootstrap.
*/
function isOnlineNow() {
	return getNetworkStatus().connected;
}
/** Standalone D4AI — no parent exam shell */
function appNavigate(_navigate, to) {
	if (typeof window === "undefined") return;
	if (to === "/student" || to === "/") {
		window.location.href = "/";
		return;
	}
	window.location.href = to;
}
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
/** Route transition loader — hidden on native APK (native splash already shown). */
function DefaultPending() {
	try {
		if (typeof window !== "undefined") {
			const w = window;
			const ua = navigator.userAgent || "";
			if (Boolean(w.__D4_NATIVE__ || w.D4Android || w.D4Device) || ua.includes("; wv)") && /Android/i.test(ua)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-dvh w-full",
				style: { background: "#050b18" }
			});
		}
	} catch {}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"aria-live": "polite",
		className: "flex min-h-[35vh] flex-col items-center justify-center gap-3 bg-transparent px-6 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-[#2563eb]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-slate-500",
			children: "Loading…"
		})]
	});
}
function recoverAppShell() {
	try {
		const last = typeof sessionStorage !== "undefined" && sessionStorage.getItem("d4_last_path") || typeof localStorage !== "undefined" && localStorage.getItem("d4_last_path") || "/";
		const path = last.startsWith("/") ? last : `/${last}`;
		const cap = window.Capacitor;
		const ua = navigator.userAgent || "";
		if (Boolean(cap?.isNativePlatform?.()) || ua.includes("; wv)") && /Android/i.test(ua) || /Capacitor/i.test(ua)) {
			window.location.hash = path.startsWith("#") ? path : `#${path}`;
			window.location.reload();
			return;
		}
		window.location.assign(path);
	} catch {
		try {
			window.location.reload();
		} catch {}
	}
}
function DefaultError({ error }) {
	const msg = String(error?.message ?? "").toLowerCase();
	const deviceOffline = typeof navigator !== "undefined" && navigator.onLine === false;
	const networkMsg = msg.includes("failed to fetch") || msg.includes("network") || msg.includes("load failed") || msg.includes("net::");
	if (deviceOffline && (networkMsg || !isOnlineNow())) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col items-center justify-center bg-[#0a1a3a] px-6 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mb-7 grid h-[140px] w-[140px] place-items-center",
				"aria-hidden": true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-2.5 top-2.5 h-[120px] w-[120px] rounded-full bg-blue-600/20" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-1.5 top-2 h-9 w-9 rounded-full bg-blue-500/25" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-0 top-10 h-4.5 w-4.5 rounded-full bg-blue-400/30" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative z-10 grid h-24 w-24 place-items-center rounded-full bg-gradient-to-b from-[#1e3a6e] to-[#152a52] shadow-xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							width: "52",
							height: "52",
							viewBox: "0 0 24 24",
							fill: "none",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M5.07 11.05a9 9 0 0 1 13.86 0",
									stroke: "#93c5fd",
									strokeWidth: "2",
									strokeLinecap: "round"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M8.53 14.11a5 5 0 0 1 6.95 0",
									stroke: "#93c5fd",
									strokeWidth: "2",
									strokeLinecap: "round"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "12",
									cy: "18",
									r: "1.35",
									fill: "#93c5fd"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M4.5 5.5 L19.5 18.5",
									stroke: "#ef4444",
									strokeWidth: "2.25",
									strokeLinecap: "round"
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "mb-3 text-2xl font-bold tracking-tight text-white",
				children: ["You're ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-blue-500",
					children: "Offline"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-7 max-w-xs text-[0.95rem] leading-relaxed text-slate-400",
				children: "It looks like you're not connected to the internet. Please check your network connection and try again."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-[0.95rem] font-semibold text-white shadow-lg shadow-blue-600/35 transition active:scale-[0.98] active:bg-blue-700",
				onClick: () => recoverAppShell(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					width: "18",
					height: "18",
					viewBox: "0 0 24 24",
					fill: "none",
					"aria-hidden": true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M21 12a9 9 0 1 1-2.6-6.3",
						stroke: "currentColor",
						strokeWidth: "2.2",
						strokeLinecap: "round"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M21 4v5h-5",
						stroke: "currentColor",
						strokeWidth: "2.2",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})]
				}), "Try Again"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-9 flex max-w-[16rem] flex-col items-center gap-2 text-slate-500",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs leading-relaxed",
					children: [
						"D4AI will reconnect automatically",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"once you're back online."
					]
				})
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 bg-[#050b18] px-6 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/d4ai-logo.png",
				alt: "D4AI",
				className: "h-16 w-16 object-contain"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold text-cyan-100",
				children: "D4AI hit a snag"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-slate-400",
				children: "Something went wrong. Try again — your chats stay on this device."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap justify-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white",
					onClick: () => recoverAppShell(),
					children: "Try again"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800",
					onClick: () => {
						try {
							window.location.hash = "#/";
							window.location.reload();
						} catch {
							window.location.assign("/");
						}
					},
					children: "Go home"
				})]
			})
		]
	});
}
var getRouter = () => {
	const queryClient = new QueryClient({ defaultOptions: {
		queries: {
			staleTime: 3e5,
			gcTime: 18e5,
			refetchOnWindowFocus: false,
			refetchOnReconnect: true,
			refetchOnMount: true,
			retry: (failureCount, error) => {
				if (typeof navigator !== "undefined" && !navigator.onLine) return false;
				const m = String(error?.message ?? "").toLowerCase();
				if (m.includes("failed to fetch") || m.includes("network")) return failureCount < 1;
				return failureCount < 1;
			},
			retryDelay: 400,
			networkMode: "offlineFirst",
			throwOnError: false
		},
		mutations: {
			retry: 0,
			networkMode: "online"
		}
	} });
	let history;
	try {
		if (typeof window !== "undefined") {
			const cap = window.Capacitor;
			const ua = navigator.userAgent || "";
			const host = (window.location.hostname || "").toLowerCase();
			const native = Boolean(cap?.isNativePlatform?.()) || ua.includes("; wv)") && /Android/i.test(ua) || /Capacitor/i.test(ua);
			const localHost = host === "localhost" || host === "127.0.0.1" || host === "" || window.location.protocol === "file:";
			if (native || localHost) history = createHashHistory();
		}
	} catch {}
	return createRouter({
		routeTree,
		context: { queryClient },
		history,
		scrollRestoration: true,
		defaultPreloadStaleTime: 3e5,
		defaultPreload: "intent",
		defaultPendingMs: 0,
		defaultPendingMinMs: 0,
		defaultPendingComponent: DefaultPending,
		defaultErrorComponent: DefaultError
	});
};
export { isImageGenRequest as a, extractImagePrompt as i, appNavigate as n, pickImageModel as o, Route as r, pollinationsImageUrl as s, router_exports as t };
