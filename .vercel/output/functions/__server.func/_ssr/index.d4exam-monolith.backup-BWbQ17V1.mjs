import { o as __toESM } from "../_runtime.mjs";
import { d as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { A as Image$1, C as MessageCircle, D as Link2, E as LoaderCircle, F as Flag, G as CheckCheck, I as FileText, K as Camera, L as EllipsisVertical, M as Heart, N as Globe, O as Keyboard, P as Github, R as Database, S as Mic, T as LogOut, U as ChevronRight, V as CircleQuestionMark, W as Check, _ as Play, a as Trash2, b as Music2, c as Sun, d as Share2, f as Settings, g as Plus, h as RefreshCw, j as History, k as Info, l as Square, m as Send, n as Wrench, o as ThumbsUp, p as Server, q as ArrowLeft, r as Volume2, s as ThumbsDown, t as X, u as Shield, v as Phone, w as Menu, x as Moon, y as Pencil, z as Copy } from "../_libs/lucide-react.mjs";
import { i as unknownType, n as recordType, r as stringType, t as objectType } from "../_libs/zod.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as isImageGenRequest, i as extractImagePrompt, n as appNavigate, o as pickImageModel, r as Route, s as pollinationsImageUrl } from "./router-1LXLaEeI.mjs";
import { a as TSS_SERVER_FUNCTION, i as createServerFn, o as getServerFnById } from "./server-BtbbrrVP.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-uaQV3tuQ.mjs";
// node_modules/.nitro/vite/services/ssr/assets/index.d4exam-monolith.backup-BWbQ17V1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
/**
* D4AI splash — matches product art:
* neon robot logo, concentric cyan rings, D4AI / D4TECH / motto, thin progress bar.
*/
function D4AiSplash({ minMs = 2200, onDone }) {
	const [phase, setPhase] = (0, import_react.useState)("in");
	const [progress, setProgress] = (0, import_react.useState)(8);
	(0, import_react.useEffect)(() => {
		const tIn = window.setTimeout(() => setPhase("hold"), 120);
		const tProg = window.setInterval(() => {
			setProgress((p) => p >= 96 ? 96 : p + 3 + Math.random() * 4);
		}, 80);
		const tOut = window.setTimeout(() => {
			setProgress(100);
			setPhase("out");
		}, Math.max(1400, minMs - 400));
		const tDone = window.setTimeout(() => onDone?.(), Math.max(1800, minMs));
		return () => {
			window.clearTimeout(tIn);
			window.clearTimeout(tOut);
			window.clearTimeout(tDone);
			window.clearInterval(tProg);
		};
	}, [minMs, onDone]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden",
		style: {
			background: "radial-gradient(ellipse at 50% 42%, #0c1a3a 0%, #070f22 45%, #03060f 100%)",
			opacity: phase === "out" ? 0 : 1,
			transition: "opacity 0.5s ease-out",
			pointerEvents: phase === "out" ? "none" : "auto"
		},
		"aria-label": "D4AI loading",
		"aria-busy": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0",
				style: { background: "radial-gradient(circle at 50% 40%, rgba(34,211,238,0.14) 0%, transparent 38%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex flex-col items-center",
				style: {
					transform: `scale(${phase === "in" ? .92 : phase === "out" ? 1.04 : 1})`,
					transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative grid h-[168px] w-[168px] place-items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute inset-0 rounded-full",
								style: {
									border: "1.5px solid rgba(34,211,238,0.22)",
									animation: "d4ring 2.6s ease-in-out infinite",
									boxShadow: "0 0 40px rgba(34,211,238,0.15)"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute inset-[18px] rounded-full",
								style: {
									border: "1.2px solid rgba(34,211,238,0.35)",
									animation: "d4ring 2s ease-in-out infinite reverse"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute inset-[36px] rounded-full",
								style: {
									border: "1px solid rgba(129,140,248,0.25)",
									animation: "d4pulse 2.2s ease-in-out infinite"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-[28px] rounded-full opacity-70 blur-xl",
								style: {
									background: "radial-gradient(circle, rgba(34,211,238,0.45) 0%, transparent 70%)",
									animation: "d4pulse 2.2s ease-in-out infinite"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/d4ai-logo.png",
								alt: "D4AI",
								className: "relative z-10 h-[108px] w-[108px] object-contain",
								style: {
									animation: "d4breathe 2.4s ease-in-out infinite",
									filter: "drop-shadow(0 0 28px rgba(34,211,238,0.55))"
								}
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-8 text-[1.65rem] font-semibold tracking-[0.28em] text-white",
						style: { textShadow: "0 0 24px rgba(34,211,238,0.35)" },
						children: "D4AI"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-[0.7rem] font-medium tracking-[0.42em] text-slate-400/90",
						children: "D 4 T E C H"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-[0.78rem] tracking-wide text-slate-400/85",
						children: "Creating Solutions. Innovating Lives."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-9 h-[2.5px] w-[112px] overflow-hidden rounded-full bg-[#1e3a5f]/90",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full",
							style: {
								width: `${Math.min(100, progress)}%`,
								background: "linear-gradient(90deg, #22d3ee, #6366f1)",
								transition: "width 90ms linear",
								boxShadow: "0 0 10px rgba(34,211,238,0.55)"
							}
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes d4breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.045); }
        }
        @keyframes d4pulse {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.04); }
        }
        @keyframes d4ring {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.03); }
        }
      ` })
		]
	});
}
function useSessionUser() {
	return { data: null };
}
/**
* D4AI durable memory — name, school, location, likes, notes.
* Stored in localStorage and injected into every chat turn.
*/
var MEMORY_KEY = "d4ai_user_memory_v1";
var PROFILE_KEY = "d4ai_profile_v1";
var SUMMARY_KEY = "d4ai_chat_summary_v1";
var NICK_KEY$1 = "d4ai-nickname";
function safeParse(raw, fallback) {
	if (!raw) return fallback;
	try {
		return JSON.parse(raw);
	} catch {
		return fallback;
	}
}
function loadMemory() {
	if (typeof window === "undefined") return { facts: [] };
	const mem = safeParse(localStorage.getItem(MEMORY_KEY), { facts: [] });
	if (!mem.facts) mem.facts = [];
	try {
		const nick = localStorage.getItem(NICK_KEY$1);
		if (nick && !mem.displayName) {
			mem.displayName = nick;
			saveMemory(mem);
		}
	} catch {}
	return mem;
}
function saveMemory(mem) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(MEMORY_KEY, JSON.stringify(mem));
		if (mem.displayName) {
			localStorage.setItem(NICK_KEY$1, mem.displayName);
			localStorage.setItem(PROFILE_KEY, JSON.stringify({ displayName: mem.displayName }));
		}
	} catch {}
}
function loadProfile() {
	if (typeof window === "undefined") return {};
	const p = safeParse(localStorage.getItem(PROFILE_KEY), {});
	if (!p.displayName) try {
		const nick = localStorage.getItem(NICK_KEY$1);
		if (nick) return { displayName: nick };
	} catch {}
	return p;
}
function saveProfile(p) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
		if (p.displayName) localStorage.setItem(NICK_KEY$1, p.displayName);
	} catch {}
}
function upsertFact(mem, key, value, updatedAt) {
	const i = mem.facts.findIndex((f) => f.key === key);
	if (i >= 0) mem.facts[i] = {
		key,
		value,
		updatedAt
	};
	else mem.facts.push({
		key,
		value,
		updatedAt
	});
}
/** Extract personal facts from a user message. */
function extractFactsFromMessage(text) {
	const mem = loadMemory();
	const now = Date.now();
	const t = text.trim();
	for (const re of [
		/(?:my\s+name\s+is)\s+([A-Za-z][A-Za-z\s'.-]{1,48})/i,
		/(?:call\s+me)\s+([A-Za-z][A-Za-z\s'.-]{1,48})/i,
		/(?:i(?:'m| am))\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,3})(?:\s|$|[.,!?])/,
		/(?:name[:\s]+)\s*([A-Za-z][A-Za-z\s'.-]{1,48})/i
	]) {
		const m = t.match(re);
		if (m) {
			let name = m[1].trim().replace(/[.,!?].*$/, "").replace(/\s+/g, " ");
			if (name.length > 1 && name.length < 48 && !/^(a|an|the|here|there|from|going|looking|trying|using|d4ai)/i.test(name)) {
				mem.displayName = name;
				upsertFact(mem, "name", name, now);
				saveProfile({ displayName: name });
				break;
			}
		}
	}
	const schoolMatch = t.match(/(?:i (?:go to|attend|study at|am at)|my school is|school[:\s]+)\s*([A-Za-z0-9][A-Za-z0-9\s'.-]{2,60})/i);
	if (schoolMatch) {
		const school = schoolMatch[1].trim().replace(/[.,!?].*$/, "");
		mem.school = school;
		upsertFact(mem, "school", school, now);
	}
	const locMatch = t.match(/(?:i live in|i'm from|i am from|my city is|location[:\s]+)\s*([A-Za-z][A-Za-z\s,.-]{2,50})/i);
	if (locMatch) {
		const loc = locMatch[1].trim().replace(/[.,!?].*$/, "");
		mem.location = loc;
		upsertFact(mem, "location", loc, now);
	}
	const likeMatch = t.match(/(?:i like|i love|i enjoy|my favorite is)\s+(.+)/i);
	if (likeMatch) {
		const liked = likeMatch[1].trim().slice(0, 80);
		mem.likes = mem.likes || [];
		if (!mem.likes.includes(liked)) mem.likes.push(liked);
		upsertFact(mem, "likes", mem.likes.join(", "), now);
	}
	const rememberMatch = t.match(/remember (?:that )?(.+)/i);
	if (rememberMatch) {
		const note = rememberMatch[1].trim().slice(0, 120);
		mem.notes = mem.notes || [];
		if (!mem.notes.includes(note)) mem.notes.unshift(note);
		mem.notes = mem.notes.slice(0, 12);
		upsertFact(mem, "note", note, now);
	}
	saveMemory(mem);
	return mem;
}
function updateChatSummary(userMsg, assistantMsg) {
	if (typeof window === "undefined") return;
	const prev = safeParse(localStorage.getItem(SUMMARY_KEY), []);
	const line = `User: ${userMsg.slice(0, 120)} → AI: ${assistantMsg.slice(0, 160)}`;
	prev.unshift(line);
	try {
		localStorage.setItem(SUMMARY_KEY, JSON.stringify(prev.slice(0, 8)));
	} catch {}
}
function getChatSummary() {
	if (typeof window === "undefined") return "";
	const lines = safeParse(localStorage.getItem(SUMMARY_KEY), []);
	if (!lines.length) return "";
	return `[Recent conversation]\n${lines.join("\n")}\n`;
}
function getKnownName() {
	const mem = loadMemory();
	const profile = loadProfile();
	return (mem.displayName || profile.displayName || "").trim();
}
/** Context block injected into each request. */
function memoryContextBlock() {
	const mem = loadMemory();
	const profile = loadProfile();
	const parts = [];
	const name = mem.displayName || profile.displayName;
	if (name) {
		parts.push(`The user's real name is ${name}.`);
		parts.push(`Always use their name (${name}) when they ask who they are or what their name is.`);
		parts.push(`Never say [Name] or leave a placeholder — use "${name}".`);
	}
	if (mem.school) parts.push(`School: ${mem.school}`);
	if (mem.location) parts.push(`Location: ${mem.location}`);
	if (mem.likes?.length) parts.push(`Likes: ${mem.likes.slice(0, 5).join("; ")}`);
	if (mem.notes?.length) parts.push(`Notes: ${mem.notes.slice(0, 5).join("; ")}`);
	for (const f of mem.facts.slice(0, 8)) if (![
		"name",
		"school",
		"location",
		"likes",
		"note"
	].includes(f.key)) parts.push(`${f.key}: ${f.value}`);
	const summary = getChatSummary();
	let block = "";
	if (parts.length) block += `[User memory — follow these facts exactly]\n${parts.join("\n")}\n`;
	if (summary) block += summary;
	return block;
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var serverConfigSchema = objectType({
	url: stringType().url().max(2e3),
	name: stringType().min(1).max(120).optional(),
	authToken: stringType().max(4e3).optional(),
	headers: recordType(stringType(), stringType()).optional()
});
/** Test MCP HTTP endpoint: initialize + tools/list */
var d4aiMcpTest = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((data) => serverConfigSchema.parse(data)).handler(createSsrRpc("fa872835db029c97eb0e78c2f115539056df563f6ed03e8e508160249d6c5fbc"));
createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((data) => objectType({
	url: stringType().url().max(2e3),
	authToken: stringType().max(4e3).optional(),
	headers: recordType(stringType(), stringType()).optional(),
	toolName: stringType().min(1).max(200),
	arguments: recordType(stringType(), unknownType()).optional()
}).parse(data)).handler(createSsrRpc("dbf5e66cd8d89ea6ad3dc7bb257812090b12dfe780dad0211cd2843c222b2825"));
var d4aiGithubVerify = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((data) => objectType({ token: stringType().min(8).max(400) }).parse(data)).handler(createSsrRpc("818d937c6cc10367cd909b2576e9504477b03558ef73f07cf2bb4775fba55acb"));
function isD4AiOwner(session) {
	if (!session) return false;
	const email = String(session.email || "").trim().toLowerCase();
	const name = String(session.fullName || "").trim().toLowerCase();
	if ("amurundestiny@gmail.com,amurunoghenetejiri@gmail.com".split(",").map((s) => s.trim().toLowerCase()).filter(Boolean).includes(email)) return true;
	if (email.startsWith("amurun") && email.endsWith("@gmail.com")) return true;
	if (session.roles?.includes("super_admin") && email.includes("amurun")) return true;
	if (name.includes("amurun") && (name.includes("destiny") || name.includes("oghenetejiri"))) return true;
	return false;
}
var MCP_KEY = "d4ai_mcp_servers_v1";
var APPS_KEY = "d4ai_owner_connectors_v1";
var GH_TOKEN_KEY = "d4ai_github_pat_v1";
var GH_LOGIN_KEY = "d4ai_github_login_v1";
function readGithubToken() {
	try {
		return localStorage.getItem(GH_TOKEN_KEY);
	} catch {
		return null;
	}
}
function readGithubLogin() {
	try {
		return localStorage.getItem(GH_LOGIN_KEY);
	} catch {
		return null;
	}
}
function loadMcp() {
	try {
		const raw = localStorage.getItem(MCP_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveMcp(list) {
	try {
		localStorage.setItem(MCP_KEY, JSON.stringify(list.slice(0, 40)));
	} catch {}
}
var APP_CATALOG = [
	{
		id: "github",
		title: "GitHub",
		description: "Live access: list repos, read/write files, issues (PAT required).",
		icon: Github
	},
	{
		id: "lovable",
		title: "Lovable",
		description: "Add Lovable HTTP MCP under MCP servers when you have a URL.",
		icon: Heart
	},
	{
		id: "supabase",
		title: "Supabase",
		description: "Connect a project URL + key via MCP, or use D4EXAM built-in data.",
		icon: Database
	}
];
function loadApps() {
	try {
		const raw = localStorage.getItem(APPS_KEY);
		if (!raw) return {};
		const p = JSON.parse(raw);
		const out = {};
		for (const [k, v] of Object.entries(p)) out[k] = Boolean(v?.connected);
		return out;
	} catch {
		return {};
	}
}
function saveApps(map) {
	try {
		const packed = {};
		for (const [k, v] of Object.entries(map)) packed[k] = {
			id: k,
			connected: v
		};
		localStorage.setItem(APPS_KEY, JSON.stringify(packed));
	} catch {}
}
function D4AiConnectionsSheet({ open, onClose, session }) {
	const [tab, setTab] = (0, import_react.useState)("apps");
	const [servers, setServers] = (0, import_react.useState)([]);
	const [apps, setApps] = (0, import_react.useState)({});
	const [showAdd, setShowAdd] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	const [url, setUrl] = (0, import_react.useState)("");
	const [token, setToken] = (0, import_react.useState)("");
	const [busyId, setBusyId] = (0, import_react.useState)(null);
	const [formError, setFormError] = (0, import_react.useState)(null);
	const [formBusy, setFormBusy] = (0, import_react.useState)(false);
	const [ghOpen, setGhOpen] = (0, import_react.useState)(false);
	const [ghToken, setGhToken] = (0, import_react.useState)("");
	const [ghLogin, setGhLogin] = (0, import_react.useState)(null);
	const [ghBusy, setGhBusy] = (0, import_react.useState)(false);
	const [ghError, setGhError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setServers(loadMcp());
		setApps(loadApps());
		setGhLogin(readGithubLogin());
		if (readGithubToken()) setApps((a) => {
			const next = {
				...a,
				github: true
			};
			saveApps(next);
			return next;
		});
	}, [open]);
	const persistServers = (0, import_react.useCallback)((list) => {
		setServers(list);
		saveMcp(list);
	}, []);
	const connectGithub = async () => {
		setGhError(null);
		const t = ghToken.trim();
		if (t.length < 8) {
			setGhError("Paste a GitHub personal access token.");
			return;
		}
		setGhBusy(true);
		try {
			const res = await d4aiGithubVerify({ data: { token: t } });
			if (!res.ok) {
				setGhError(res.error);
				return;
			}
			localStorage.setItem(GH_TOKEN_KEY, t);
			localStorage.setItem(GH_LOGIN_KEY, res.login || "");
			setGhLogin(res.login || null);
			const next = {
				...apps,
				github: true
			};
			setApps(next);
			saveApps(next);
			setGhToken("");
			setGhOpen(false);
		} catch (e) {
			setGhError(e instanceof Error ? e.message : "Verify failed");
		} finally {
			setGhBusy(false);
		}
	};
	const disconnectGithub = () => {
		localStorage.removeItem(GH_TOKEN_KEY);
		localStorage.removeItem(GH_LOGIN_KEY);
		setGhLogin(null);
		const next = {
			...apps,
			github: false
		};
		setApps(next);
		saveApps(next);
	};
	const testServer = async (cfg) => {
		setBusyId(cfg.id);
		try {
			const res = await d4aiMcpTest({ data: {
				url: cfg.url,
				name: cfg.name,
				authToken: cfg.authToken || void 0
			} });
			persistServers(servers.map((s) => {
				if (s.id !== cfg.id) return s;
				if (!res.ok) return {
					...s,
					lastTestOk: false,
					lastTestAt: Date.now(),
					lastError: res.error,
					tools: []
				};
				return {
					...s,
					lastTestOk: true,
					lastTestAt: Date.now(),
					lastError: "warning" in res ? String(res.warning) : void 0,
					tools: res.tools || []
				};
			}));
		} catch (e) {
			const msg = e instanceof Error ? e.message : "Test failed";
			persistServers(servers.map((s) => s.id === cfg.id ? {
				...s,
				lastTestOk: false,
				lastTestAt: Date.now(),
				lastError: msg
			} : s));
		} finally {
			setBusyId(null);
		}
	};
	const addServer = async () => {
		setFormError(null);
		const n = name.trim() || "MCP server";
		const u = url.trim();
		if (!u.startsWith("http://") && !u.startsWith("https://")) {
			setFormError("URL must start with http:// or https://");
			return;
		}
		setFormBusy(true);
		try {
			const res = await d4aiMcpTest({ data: {
				url: u,
				name: n,
				authToken: token.trim() || void 0
			} });
			if (!res.ok) {
				setFormError(res.error);
				return;
			}
			persistServers([{
				id: `mcp-${Date.now()}`,
				name: n,
				url: u,
				authToken: token.trim() || void 0,
				enabled: true,
				lastTestOk: true,
				lastTestAt: Date.now(),
				tools: res.tools || []
			}, ...servers]);
			setName("");
			setUrl("");
			setToken("");
			setShowAdd(false);
		} catch (e) {
			setFormError(e instanceof Error ? e.message : "Could not add server");
		} finally {
			setFormBusy(false);
		}
	};
	const rows = (0, import_react.useMemo)(() => APP_CATALOG, []);
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-[70] flex flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "absolute inset-0 bg-black/55",
			onClick: onClose,
			"aria-label": "Close"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 mt-auto flex max-h-[92%] flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#071428] shadow-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold text-white",
					children: "Connections"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-cyan-200/70",
					children: "D4AI · Connect apps & MCP"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "rounded-lg p-2 text-white/70 hover:bg-white/10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 gap-1 border-b border-white/10 px-3 pt-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTab("apps"),
					className: cn("flex-1 rounded-t-lg px-3 py-2 text-xs font-semibold", tab === "apps" ? "bg-white/10 text-white" : "text-slate-400"),
					children: "Apps"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTab("mcp"),
					className: cn("flex-1 rounded-t-lg px-3 py-2 text-xs font-semibold", tab === "mcp" ? "bg-white/10 text-white" : "text-slate-400"),
					children: "MCP servers"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-0 flex-1 overflow-y-auto px-4 py-3 pb-[max(1rem,env(safe-area-inset-bottom))]",
				children: tab === "apps" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-400",
						children: "Connect with a real token so D4AI can change repos."
					}), rows.map((c) => {
						const Icon = c.icon;
						const on = c.id === "github" ? Boolean(ghLogin || apps.github) : Boolean(apps[c.id]);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-white/10 bg-white/5 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-600/20 text-cyan-300",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold text-white",
												children: c.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 text-[11px] text-slate-400",
												children: c.description
											}),
											c.id === "github" && ghLogin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-[10px] text-emerald-400",
												children: ["Signed in as @", ghLogin]
											}) : null
										]
									}),
									c.id === "github" ? on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: disconnectGithub,
										className: "shrink-0 rounded-full bg-emerald-600/30 px-3 py-1.5 text-[11px] font-semibold text-emerald-300",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), " On"]
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setGhOpen((v) => !v),
										className: "shrink-0 rounded-full bg-cyan-600 px-3 py-1.5 text-[11px] font-semibold text-white",
										children: "Connect"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											const next = {
												...apps,
												[c.id]: !on
											};
											setApps(next);
											saveApps(next);
										},
										className: cn("shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold", on ? "bg-emerald-600/30 text-emerald-300" : "bg-cyan-600 text-white"),
										children: on ? "On" : "Mark"
									})
								]
							}), c.id === "github" && ghOpen && !ghLogin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 space-y-2 border-t border-white/10 pt-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-slate-400",
										children: [
											"GitHub → Settings → Developer settings → PAT. Need scope ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
												className: "text-cyan-200",
												children: "repo"
											}),
											" or fine-grained Contents Read/Write on d4exam-web."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "password",
										value: ghToken,
										onChange: (e) => setGhToken(e.target.value),
										placeholder: "ghp_… or github_pat_…",
										className: "w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white",
										autoComplete: "off"
									}),
									ghError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-amber-300",
										children: ghError
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: ghBusy,
										onClick: () => void connectGithub(),
										className: "w-full rounded-xl bg-cyan-600 py-2 text-xs font-semibold text-white disabled:opacity-50",
										children: ghBusy ? "Verifying…" : "Verify & connect"
									})
								]
							}) : null]
						}, c.id);
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-400",
							children: "HTTP MCP endpoints — Test & list tools."
						}),
						!showAdd ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowAdd(true),
							className: "flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 py-2.5 text-sm font-semibold text-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Add MCP server"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-2xl border border-cyan-500/30 bg-cyan-950/30 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: name,
									onChange: (e) => setName(e.target.value),
									placeholder: "Name",
									className: "w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: url,
									onChange: (e) => setUrl(e.target.value),
									placeholder: "https://…/mcp",
									className: "w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: token,
									onChange: (e) => setToken(e.target.value),
									placeholder: "Auth token (optional)",
									type: "password",
									className: "w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white"
								}),
								formError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-amber-300",
									children: formError
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: formBusy,
										onClick: () => void addServer(),
										className: "flex-1 rounded-xl bg-cyan-600 py-2 text-xs font-semibold text-white",
										children: formBusy ? "Testing…" : "Test & save"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowAdd(false),
										className: "rounded-xl bg-white/10 px-3 py-2 text-xs text-white",
										children: "Cancel"
									})]
								})
							]
						}),
						servers.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl border border-white/10 bg-white/5 p-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { className: "mt-1 h-4 w-4 text-violet-300" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold text-white",
												children: s.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "truncate text-[10px] text-slate-400",
												children: s.url
											}),
											s.lastTestOk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10px] text-emerald-400",
												children: [(s.tools || []).length, " tools"]
											}) : s.lastError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-amber-300",
												children: s.lastError
											}) : null
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busyId === s.id,
										onClick: () => void testServer(s),
										className: "text-[10px] text-cyan-200",
										children: busyId === s.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : "Test"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => persistServers(servers.filter((x) => x.id !== s.id)),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5 text-slate-400" })
									})
								]
							})
						}, s.id))
					]
				})
			})] })]
		})]
	});
}
async function generateD4Image(prompt) {
	try {
		const res = await fetch("/api/d4ai/image", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				prompt,
				width: 1024,
				height: 1024
			})
		});
		if (res.ok) {
			const data = await res.json();
			if (data.url) return {
				url: data.url,
				model: data.model || "flux",
				provider: data.provider
			};
		}
	} catch {}
	const model = pickImageModel(prompt);
	return {
		url: pollinationsImageUrl(prompt, {
			model,
			width: 1024,
			height: 1024,
			enhance: true
		}),
		model,
		provider: "pollinations"
	};
}
var STORE_KEY = "d4ai_conversations_v1";
var ACTIVE_KEY = "d4ai_active_id_v1";
var THEME_KEY = "d4ai_theme_v1";
var SPEAK_KEY = "d4ai_autospeak_v1";
var LOGO = "/d4ai-avatar.png";
var WELCOME_TEXT = "Hey! 👋 I'm D4AI — your personal AI assistant.\n\nI'm here anytime you need help: study, code, ideas, or just figuring something out. Talk to me like a friend.\n\nAsk me anything — what's on your mind?";
var WELCOME = {
	id: "welcome",
	role: "assistant",
	content: WELCOME_TEXT
};
var NICK_KEY = "d4ai_nickname_v1";
function loadStore() {
	try {
		const raw = localStorage.getItem(STORE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveStore(list) {
	try {
		localStorage.setItem(STORE_KEY, JSON.stringify(list.slice(0, 40)));
	} catch {}
}
function newId() {
	return `c-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function fmtTime(ts) {
	if (!ts) return "";
	return new Date(ts).toLocaleTimeString([], {
		hour: "numeric",
		minute: "2-digit"
	});
}
function fmtDay(ts) {
	const d = new Date(ts);
	const now = /* @__PURE__ */ new Date();
	if (d.toDateString() === now.toDateString()) return d.toLocaleTimeString([], {
		hour: "numeric",
		minute: "2-digit"
	});
	const yest = /* @__PURE__ */ new Date(now.getTime() - 864e5);
	if (d.toDateString() === yest.toDateString()) return "Yesterday";
	return d.toLocaleDateString([], {
		month: "short",
		day: "numeric"
	});
}
async function compressImage(file, maxSide = 1280) {
	const bitmap = await createImageBitmap(file);
	const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
	const w = Math.max(1, Math.round(bitmap.width * scale));
	const h = Math.max(1, Math.round(bitmap.height * scale));
	const canvas = document.createElement("canvas");
	canvas.width = w;
	canvas.height = h;
	const ctx = canvas.getContext("2d");
	if (!ctx) return await new Promise((res, rej) => {
		const r = new FileReader();
		r.onload = () => res(String(r.result));
		r.onerror = () => rej(r.error);
		r.readAsDataURL(file);
	});
	ctx.drawImage(bitmap, 0, 0, w, h);
	bitmap.close?.();
	return canvas.toDataURL("image/jpeg", .82);
}
async function extractPdfText(file) {
	try {
		const pdfjs = await import("../_libs/pdfjs-dist.mjs");
		if (pdfjs.GlobalWorkerOptions) pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
		const data = new Uint8Array(await file.arrayBuffer());
		const doc = await pdfjs.getDocument({ data }).promise;
		const maxPages = Math.min(doc.numPages, 8);
		const parts = [];
		for (let i = 1; i <= maxPages; i++) {
			const line = (await (await doc.getPage(i)).getTextContent()).items.map((it) => "str" in it ? String(it.str) : "").join(" ");
			if (line.trim()) parts.push(line.trim());
		}
		return parts.join("\n\n").slice(0, 18e3);
	} catch {
		return "";
	}
}
async function ocrImageDataUrl(dataUrl) {
	try {
		const { runImageOcr } = await import("./material-ocr-gE3kyabp.mjs");
		return (await runImageOcr(await (await fetch(dataUrl)).blob())).slice(0, 8e3);
	} catch {
		return "";
	}
}
var VOICE_KEY = "d4ai_voice_v2";
var SILENCE_MS = 1200;
/** Deepgram Aura-2 speakers via Cloudflare — exact 10 voices */
var VOICE_CHARS = [
	{
		id: "luna",
		name: "Luna",
		title: "Female · Soft · Calm",
		vibe: "Default soft calm voice",
		emoji: "🌙",
		sample: "Hi, I'm Luna, your calm D4AI companion.",
		rate: 1,
		pitch: 1.05,
		seVoice: "Samantha",
		gender: "female"
	},
	{
		id: "orion",
		name: "Orion",
		title: "Male · Deep · Serious",
		vibe: "Story and news",
		emoji: "🌌",
		sample: "I'm Orion. Deep, serious, ready for the news.",
		rate: .95,
		pitch: .85,
		seVoice: "Daniel",
		gender: "male"
	},
	{
		id: "asteria",
		name: "Asteria",
		title: "Female · Young · Happy",
		vibe: "Friendly chat",
		emoji: "✨",
		sample: "Hey! I'm Asteria — young, happy, and friendly.",
		rate: 1.08,
		pitch: 1.15,
		seVoice: "Karen",
		gender: "female"
	},
	{
		id: "thalia",
		name: "Thalia",
		title: "Female · Clear · Teacher",
		vibe: "Teaching and explaining",
		emoji: "📚",
		sample: "I'm Thalia. Clear teaching voice for learning.",
		rate: 1,
		pitch: 1.05,
		seVoice: "Moira",
		gender: "female"
	},
	{
		id: "andromeda",
		name: "Andromeda",
		title: "Female · Professional",
		vibe: "Business",
		emoji: "💼",
		sample: "Andromeda here — professional and precise.",
		rate: .98,
		pitch: 1,
		seVoice: "Samantha",
		gender: "female"
	},
	{
		id: "atlas",
		name: "Atlas",
		title: "Male · Strong · Confident",
		vibe: "Motivation",
		emoji: "💪",
		sample: "I'm Atlas. Strong, confident motivation.",
		rate: .95,
		pitch: .8,
		seVoice: "Alex",
		gender: "male"
	},
	{
		id: "helios",
		name: "Helios",
		title: "Male · Friendly · Warm",
		vibe: "Casual talk",
		emoji: "☀️",
		sample: "Helios here — warm and friendly for casual talk.",
		rate: 1.02,
		pitch: .95,
		seVoice: "Daniel",
		gender: "male"
	},
	{
		id: "callista",
		name: "Callista",
		title: "Female · Warm · Sweet",
		vibe: "Story and emotional",
		emoji: "🌸",
		sample: "I'm Callista. Warm, sweet, emotional stories.",
		rate: 1,
		pitch: 1.1,
		seVoice: "Victoria",
		gender: "female"
	},
	{
		id: "draco",
		name: "Draco",
		title: "Male · Deep · Trailer",
		vibe: "Drama",
		emoji: "🎬",
		sample: "Draco. Deep movie-trailer drama voice.",
		rate: .9,
		pitch: .75,
		seVoice: "Alex",
		gender: "male"
	},
	{
		id: "lyra",
		name: "Lyra",
		title: "Female · Sweet · Assistant",
		vibe: "Assistant",
		emoji: "🤖",
		sample: "I'm Lyra, your sweet assistant voice.",
		rate: 1.05,
		pitch: 1.12,
		seVoice: "Samantha",
		gender: "female"
	}
];
function loadVoicePreset() {
	try {
		const v = localStorage.getItem(VOICE_KEY);
		if (v && VOICE_CHARS.some((c) => c.id === v)) return v;
		return "luna";
	} catch {}
	return "ada";
}
function getVoiceChar(id) {
	return VOICE_CHARS.find((c) => c.id === id) || VOICE_CHARS.find((c) => c.id === "ada") || VOICE_CHARS[0];
}
function nativeSpeak(text, rate, pitch) {
	try {
		const d4 = window.D4Device;
		if (d4?.speak) {
			const res = d4.speak(text.slice(0, 3500), rate, pitch);
			return typeof res === "string" ? res.includes("\"ok\":true") || res.includes("\"ok\": true") : true;
		}
	} catch {}
	return false;
}
function pickVoice(preset) {
	try {
		const voices = window.speechSynthesis.getVoices();
		if (!voices.length) return null;
		const en = voices.filter((v) => /en[-_]?/i.test(v.lang));
		const pool = en.length ? en : [...voices];
		const wantName = (VOICE_CHARS.find((c) => c.id === preset)?.seVoice || "").toLowerCase();
		const wantMale = (/* @__PURE__ */ new Set([
			"chidi",
			"tunde",
			"kola",
			"robo",
			"baritone"
		])).has(preset);
		const hints = {
			ada: [
				"amy",
				"zira",
				"samantha",
				"karen",
				"moira",
				"female"
			],
			chidi: [
				"brian",
				"mark",
				"david",
				"daniel",
				"alex",
				"male"
			],
			tunde: [
				"matthew",
				"guy",
				"ravi",
				"thomas",
				"fred"
			],
			amaka: [
				"joanna",
				"jenny",
				"salli",
				"susan",
				"victoria"
			],
			ngozi: [
				"emma",
				"serena",
				"fiona",
				"kate"
			],
			kola: [
				"joey",
				"justin",
				"nathan",
				"james"
			],
			funke: [
				"ivy",
				"kathy",
				"princess",
				"tessa"
			],
			robo: [
				"microsoft david",
				"echo",
				"robot",
				"reed"
			],
			nova: [
				"natasha",
				"nicole",
				"salli",
				"zira"
			],
			baritone: [
				"thomas",
				"george",
				"daniel",
				"arthur"
			]
		}[preset] || [wantName];
		for (const h of hints) {
			const hit = pool.find((v) => v.name.toLowerCase().includes(h));
			if (hit) return hit;
		}
		const femaleRe = /female|woman|zira|samantha|karen|moira|susan|hazel|linda|heather|catherine|fiona|serena|joanna|salli|ivy|emma|amy|jenny|victoria|tessa|kate/i;
		const maleRe = /male|man|david|mark|daniel|george|thomas|fred|james|brian|matthew|joey|justin|ravi|arthur|guy|alex(?!a)/i;
		const females = pool.filter((v) => femaleRe.test(v.name));
		const males = pool.filter((v) => maleRe.test(v.name));
		const genderPool = wantMale ? males.length ? males : pool : females.length ? females : pool;
		const order = VOICE_CHARS.map((c) => c.id);
		const idx = Math.max(0, order.indexOf(preset));
		if (genderPool.length) return genderPool[idx % genderPool.length];
		return pool[idx % pool.length];
	} catch {
		return null;
	}
}
var activeAudio = null;
var recognitionRefGlobal = null;
var isAiSpeakingRefGlobal = false;
var speakingCancelled = false;
var speakQueueTail = Promise.resolve();
var speakSession = 0;
function friendlyError(raw) {
	const m = String(raw || "").toLowerCase();
	if (/failed to fetch|fetch failed|networkerror|load failed|network request failed/i.test(m)) return "I'm having trouble reaching the D4AI server right now. Please check your connection and try again in a moment.";
	if (/timeout|timed out|abort/i.test(m)) return "That took too long on my side. Please try again — a shorter question often works better.";
	if (/too_big|at most \d+ element/i.test(m)) return "This chat got very long. I trimmed the history — send your question once more.";
	if (m.length > 200 || /error|exception|stack/i.test(m)) return "Something went wrong on my side. Please try again in a moment.";
	return String(raw || "Something went wrong. Please try again.").slice(0, 220);
}
function punctuateSpeech(text) {
	let t = String(text || "").replace(/\s+/g, " ").trim();
	if (!t) return t;
	t = t.replace(/(^\s*\w|[.!?]\s+\w)/g, (m) => m.toUpperCase());
	if (/^(who|what|when|where|why|how|is|are|can|do|does|did|will|would|should|could)\b/i.test(t) && !/[?]$/.test(t)) t = t.replace(/[.!]*$/, "") + "?";
	else if (!/[.!?]$/.test(t)) t += ".";
	return t;
}
function stripForSpeech(text) {
	return String(text || "").replace(/```[\s\S]*?```/g, " ").replace(/[#*_>`\[\]()]/g, " ").replace(/\s+/g, " ").trim().slice(0, 2500);
}
function chunkSpeech(text, maxLen = 320) {
	const parts = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
	const out = [];
	let buf = "";
	for (const p of parts) {
		const t = p.trim();
		if (!t) continue;
		if ((buf + " " + t).trim().length > maxLen) {
			if (buf) out.push(buf.trim());
			buf = t.length > maxLen ? t.slice(0, maxLen) : t;
		} else buf = (buf + " " + t).trim();
	}
	if (buf) out.push(buf.trim());
	return out.length ? out : [text.slice(0, maxLen)];
}
function unlockAudio() {
	try {
		const a = new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA");
		a.volume = .01;
		a.play().catch(() => {});
	} catch {}
	try {
		const AC = window.AudioContext || window.webkitAudioContext;
		if (AC) {
			const ctx = new AC();
			ctx.resume();
			const osc = ctx.createOscillator();
			const g = ctx.createGain();
			g.gain.value = 1e-4;
			osc.connect(g);
			g.connect(ctx.destination);
			osc.start();
			osc.stop(ctx.currentTime + .05);
		}
	} catch {}
}
function speakText(text, opts) {
	const clean = stripForSpeech(text).slice(0, 4e3);
	if (!clean) {
		try {
			opts?.onend?.();
		} catch {}
		return;
	}
	if (!Boolean(opts?.append)) {
		speakingCancelled = true;
		speakSession++;
		try {
			if (activeAudio) {
				activeAudio.pause();
				activeAudio.src = "";
				activeAudio = null;
			}
		} catch {}
		try {
			window.speechSynthesis?.cancel();
		} catch {}
		try {
			recognitionRefGlobal?.stop?.();
		} catch {}
		isAiSpeakingRefGlobal = true;
		speakingCancelled = false;
		speakQueueTail = Promise.resolve();
		unlockAudio();
	}
	const session = speakSession;
	const preset = opts?.preset || loadVoicePreset();
	const char = getVoiceChar(preset);
	const playbackRate = Math.max(.7, Math.min(1.5, char.rate));
	let started = false;
	const startOnce = () => {
		if (started) return;
		started = true;
		isAiSpeakingRefGlobal = true;
		try {
			opts?.onstart?.();
		} catch {}
	};
	const finishAll = () => {
		isAiSpeakingRefGlobal = false;
		try {
			opts?.onend?.();
		} catch {}
	};
	const fetchPiece = async (piece) => {
		try {
			const res = await fetch("/api/d4ai/tts", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				credentials: "same-origin",
				body: JSON.stringify({
					text: piece,
					voice: char.id
				})
			});
			if (!res.ok) return null;
			if ((res.headers.get("content-type") || "").includes("application/json")) return null;
			const blob = await res.blob();
			if (!blob || blob.size < 80) return null;
			return URL.createObjectURL(blob);
		} catch {
			return null;
		}
	};
	const playObj = (obj, piece) => new Promise((resolve) => {
		const audio = new Audio(obj);
		audio.volume = 1;
		try {
			audio.playbackRate = playbackRate;
		} catch {}
		activeAudio = audio;
		let done = false;
		const fin = () => {
			if (done) return;
			done = true;
			try {
				URL.revokeObjectURL(obj);
			} catch {}
			resolve();
		};
		audio.onplay = () => startOnce();
		audio.onended = fin;
		audio.onerror = fin;
		const ms = Math.max(2e4, Math.ceil(piece.length * 140 / playbackRate) + 4e3);
		window.setTimeout(fin, ms);
		audio.play().catch(() => {
			try {
				URL.revokeObjectURL(obj);
			} catch {}
			if (window.speechSynthesis) {
				const u = new SpeechSynthesisUtterance(piece);
				u.rate = char.rate;
				u.pitch = Math.max(.1, Math.min(2, char.pitch));
				u.onstart = () => startOnce();
				u.onend = fin;
				u.onerror = fin;
				window.speechSynthesis.speak(u);
				window.setTimeout(fin, ms);
			} else fin();
		});
	});
	const runPieces = async (pieces) => {
		let nextFetch = null;
		for (let pi = 0; pi < pieces.length; pi++) {
			if (speakingCancelled || session !== speakSession) break;
			const piece = pieces[pi];
			const obj = await (nextFetch || fetchPiece(piece)) || null;
			if (pi + 1 < pieces.length) nextFetch = fetchPiece(pieces[pi + 1]);
			else nextFetch = null;
			if (obj) await playObj(obj, piece);
			else if (nativeSpeak(piece, char.rate, char.pitch)) await new Promise((r) => window.setTimeout(r, Math.min(12e3, 400 + piece.length * 55)));
			else if (window.speechSynthesis) await new Promise((resolve) => {
				const u = new SpeechSynthesisUtterance(piece);
				u.rate = char.rate;
				u.pitch = Math.max(.1, Math.min(2, char.pitch));
				try {
					const v = pickVoice(preset);
					if (v) u.voice = v;
				} catch {}
				u.onstart = () => startOnce();
				u.onend = () => resolve();
				u.onerror = () => resolve();
				window.speechSynthesis.resume();
				window.speechSynthesis.speak(u);
				window.setTimeout(() => resolve(), Math.max(2e4, Math.ceil(piece.length * 140 / playbackRate) + 4e3));
			});
		}
	};
	if (opts?.preview) {
		(async () => {
			unlockAudio();
			const pieces = [clean.slice(0, 200)];
			await runPieces(pieces);
			finishAll();
		})();
		return;
	}
	speakQueueTail = speakQueueTail.then(async () => {
		if (speakingCancelled || session !== speakSession) {
			finishAll();
			return;
		}
		const pieces = clean.length <= 240 ? [clean] : chunkSpeech(clean, 220);
		await runPieces(pieces);
		finishAll();
	});
}
function stopSpeaking() {
	speakingCancelled = true;
	speakSession++;
	speakQueueTail = Promise.resolve();
	try {
		window.speechSynthesis?.cancel();
	} catch {}
	try {
		if (activeAudio) {
			activeAudio.pause();
			activeAudio.src = "";
			activeAudio = null;
		}
	} catch {}
}
function dedupeTranscript(s) {
	let t = s.replace(/\s+/g, " ").trim();
	if (!t) return "";
	for (let n = 1; n <= 10; n++) {
		const parts = [];
		const words = t.split(" ");
		let i = 0;
		while (i < words.length) {
			if (i + 2 * n <= words.length) {
				if (words.slice(i, i + n).join(" ").toLowerCase() === words.slice(i + n, i + 2 * n).join(" ").toLowerCase()) {
					i += n;
					continue;
				}
			}
			parts.push(words[i]);
			i += 1;
		}
		t = parts.join(" ");
	}
	return t;
}
function prettyMath(raw) {
	let s = String(raw || "");
	s = s.replace(/\$\$/g, "\n").replace(/\$/g, "");
	s = s.replace(/\\\[/g, "\n").replace(/\\\]/g, "\n");
	s = s.replace(/\\\(/g, "").replace(/\\\)/g, "");
	for (let i = 0; i < 8; i++) s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)");
	s = s.replace(/\\pm\b/g, "±").replace(/\\mp\b/g, "∓").replace(/\\times\b/g, "×").replace(/\\div\b/g, "÷").replace(/\\cdot\b/g, "·").replace(/\\sqrt\{([^{}]+)\}/g, "√($1)").replace(/\\sqrt\s*([0-9a-zA-Z]+)/g, "√$1").replace(/\\leq\b/g, "≤").replace(/\\geq\b/g, "≥").replace(/\\neq\b/g, "≠").replace(/\\approx\b/g, "≈").replace(/\\infty\b/g, "∞").replace(/\\pi\b/g, "π").replace(/\\theta\b/g, "θ").replace(/\\alpha\b/g, "α").replace(/\\beta\b/g, "β").replace(/\\gamma\b/g, "γ").replace(/\\Delta\b/g, "Δ").replace(/\\sum\b/g, "Σ").replace(/\\int\b/g, "∫").replace(/\^2\b/g, "²").replace(/\^3\b/g, "³").replace(/\^\{2\}/g, "²").replace(/\^\{3\}/g, "³").replace(/\\left\(/g, "(").replace(/\\right\)/g, ")").replace(/\\left\[/g, "[").replace(/\\right\]/g, "]").replace(/\\,/g, " ").replace(/\\;/g, " ").replace(/\\\\/g, "\n").replace(/[{}]/g, "");
	s = s.replace(/\\[a-zA-Z]+/g, "");
	return s.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/  +/g, " ").trim();
}
function formatInline(text, dark) {
	let s = text.replace(/\^2\b/g, "²").replace(/\^3\b/g, "³").replace(/\bsqrt\(([^)]+)\)/gi, "√($1)").replace(/!=/g, "≠").replace(/<=/g, "≤").replace(/>=/g, "≥").replace(/->/g, "→");
	const nodes = [];
	const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
	let last = 0;
	let m;
	let key = 0;
	while ((m = re.exec(s)) !== null) {
		if (m.index > last) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.slice(last, m.index) }, key++));
		const tok = m[0];
		if (tok.startsWith("**") && tok.endsWith("**")) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
			className: "font-semibold",
			children: tok.slice(2, -2)
		}, key++));
		else if (tok.startsWith("*") && tok.endsWith("*")) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: tok.slice(1, -1) }, key++));
		else if (tok.startsWith("`") && tok.endsWith("`")) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: dark ? "rounded bg-white/10 px-1 text-[12px]" : "rounded bg-slate-100 px-1 text-[12px]",
			children: tok.slice(1, -1)
		}, key++));
		last = m.index + tok.length;
	}
	if (last < s.length) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.slice(last) }, key++));
	return nodes;
}
function MarkdownText({ text, dark }) {
	const parts = [];
	const re = /```([\w-]*)\n?([\s\S]*?)```/g;
	let last = 0;
	let m;
	while ((m = re.exec(text)) !== null) {
		if (m.index > last) parts.push({
			type: "text",
			content: text.slice(last, m.index)
		});
		parts.push({
			type: "code",
			lang: (m[1] || "").toLowerCase(),
			content: m[2].replace(/\n$/, "")
		});
		last = m.index + m[0].length;
	}
	if (last < text.length) parts.push({
		type: "text",
		content: text.slice(last)
	});
	if (!parts.length) parts.push({
		type: "text",
		content: text
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-w-0 max-w-full space-y-2 overflow-hidden",
		children: parts.map((p, i) => p.type === "code" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
			lang: p.lang || "",
			content: p.content,
			dark
		}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-1.5",
			children: p.content.split("\n").map((line, li) => {
				const t = line.trimEnd();
				if (!t) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2" }, li);
				if (/^#{1,3}\s+/.test(t)) {
					const body = t.replace(/^#{1,3}\s+/, "");
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[14px] font-bold leading-snug",
						children: formatInline(body, dark)
					}, li);
				}
				if (/^[-*•]\s+/.test(t)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex gap-2 text-[13px] leading-relaxed",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-cyan-400",
						children: "•"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatInline(t.replace(/^[-*•]\s+/, ""), dark) })]
				}, li);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[13px] leading-relaxed",
					children: formatInline(t, dark)
				}, li);
			})
		}, i))
	});
}
function CodeBlock({ lang, content, dark }) {
	const [preview, setPreview] = (0, import_react.useState)(false);
	const isHtml = /html|htm|xml|svg/.test(lang) || /^\s*<(!doctype|html|div|section|body)/i.test(content);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("max-w-full overflow-hidden rounded-xl border", dark ? "border-cyan-500/20 bg-[#061018]" : "border-slate-200 bg-slate-50"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 text-[11px]", dark ? "bg-white/5 text-cyan-200" : "bg-slate-100 text-slate-600"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium uppercase tracking-wide",
				children: lang || "code"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1",
				children: [isHtml ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "rounded-md px-2 py-0.5 font-semibold hover:bg-white/10",
					onClick: () => setPreview((v) => !v),
					children: preview ? "Hide" : "Play"
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "rounded-md px-2 py-0.5 font-semibold hover:bg-white/10",
					onClick: () => {
						navigator.clipboard.writeText(content);
					},
					children: "Copy"
				})]
			})]
		}), preview && isHtml ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
			title: "preview",
			sandbox: "allow-scripts",
			className: "h-56 w-full max-w-full border-0 bg-white",
			srcDoc: content
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: cn("max-h-64 max-w-full overflow-auto p-3 text-[11px] leading-relaxed break-all whitespace-pre-wrap sm:text-[12px]", dark ? "text-slate-100" : "text-slate-800"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: content })
		})]
	});
}
function D4Avatar({ size = 32, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: LOGO,
		alt: "D4AI",
		width: size,
		height: size,
		className: cn("rounded-full object-cover ring-1 ring-cyan-400/50 bg-[#04101f]", className),
		style: {
			width: size,
			height: size
		}
	});
}
function GlowHero({ compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center pt-4 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-7 rounded-full bg-cyan-500/20 blur-2xl" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-3 animate-[d4ai-pulse_3s_ease-in-out_infinite] rounded-full border border-cyan-400/40" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: LOGO,
						alt: "D4AI",
						className: cn("relative rounded-full object-cover shadow-[0_0_70px_rgba(34,211,238,0.35)] ring-2 ring-cyan-400/60", compact ? "h-24 w-24" : "h-36 w-36")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: cn("bg-gradient-to-r from-cyan-400 via-sky-400 to-fuchsia-500 bg-clip-text font-extrabold tracking-wide text-transparent", compact ? "mt-2 text-2xl" : "mt-5 text-4xl"),
				children: "D4AI"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] font-semibold tracking-[0.4em] text-slate-300",
				children: "D4TECH"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-[13px] text-cyan-200/80",
				children: "Creating Solutions. Innovating Lives."
			})
		]
	});
}
function TypingIndicator({ dark: _dark }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex w-full flex-col items-center gap-2 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex h-20 w-20 items-center justify-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "d4ai-ring absolute inset-0 rounded-full border-2 border-cyan-400/45" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "d4ai-ring absolute inset-0 rounded-full border-2 border-fuchsia-400/30",
					style: { animationDelay: "0.7s" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: LOGO,
					alt: "",
					className: "relative h-16 w-16 rounded-full object-cover shadow-[0_0_28px_rgba(34,211,238,0.35)] ring-2 ring-cyan-400/50"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "d4ai-write-label text-base font-bold tracking-[0.28em]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "d4ai-write-char",
					style: { animationDelay: "0ms" },
					children: "D"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "d4ai-write-char",
					style: { animationDelay: "120ms" },
					children: "4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "d4ai-write-char",
					style: { animationDelay: "240ms" },
					children: "A"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "d4ai-write-char",
					style: { animationDelay: "360ms" },
					children: "I"
				})
			]
		})]
	});
}
var GLOBAL_CSS = `
.d4ai-dot{animation:d4ai-bounce 1s ease-in-out infinite}
@keyframes d4ai-bounce{0%,80%,100%{transform:translateY(0);opacity:.4}40%{transform:translateY(-4px);opacity:1}}
.d4ai-orb{background:radial-gradient(circle at 35% 32%, #7dd3fc 0%, #3b82f6 40%, #172554 78%, #0b1023 100%);box-shadow:0 0 34px rgba(59,130,246,.55),0 0 12px rgba(217,70,239,.35)}
@keyframes d4ai-pulse{0%,100%{transform:scale(1);opacity:.55}50%{transform:scale(1.12);opacity:.95}}
.d4ai-ring{animation:d4ai-ring 1.8s ease-out infinite}
@keyframes d4ai-ring{0%{transform:scale(.85);opacity:.75}100%{transform:scale(1.55);opacity:0}}
.d4ai-write-label{background:linear-gradient(90deg,#67e8f9,#3b82f6,#c084fc,#67e8f9);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:d4ai-grad 2.4s linear infinite}
.d4ai-write-char{display:inline-block;opacity:0;animation:d4ai-write-in 1.6s ease-in-out infinite}
@keyframes d4ai-write-in{0%,10%{opacity:0;transform:translateY(4px)}20%,70%{opacity:1;transform:translateY(0)}85%,100%{opacity:.35}}
.d4ai-talk-mouth{position:absolute;left:50%;bottom:26%;width:30%;height:10%;margin-left:0;border-radius:0 0 50% 50%/0 0 100% 100%;background:linear-gradient(180deg,#67e8f9,#2563eb);box-shadow:0 0 10px rgba(34,211,238,.5);transform:translateX(-50%) scaleY(.4);transform-origin:50% 0%;opacity:.9}
.d4ai-talk-mouth.on{animation:d4ai-mouth .26s ease-in-out infinite alternate}
@keyframes d4ai-mouth{from{transform:translateX(-50%) scaleY(.3)}to{transform:translateX(-50%) scaleY(1.2)}}
.d4ai-write-cursor{display:inline-block;width:2px;height:1em;margin-left:3px;vertical-align:-2px;background:linear-gradient(180deg,#67e8f9,#3b82f6);animation:d4ai-blink .9s step-end infinite}
@keyframes d4ai-blink{0%,100%{opacity:1}50%{opacity:0}}
.d4ai-orb-talk{animation:d4ai-orb-bounce .9s ease-in-out infinite}
@keyframes d4ai-orb-bounce{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}

@keyframes d4ai-grad{0%{background-position:0% 50%}100%{background-position:200% 50%}}
.d4ai-title-grad{background:linear-gradient(90deg,#67e8f9 0%,#3b82f6 45%,#c084fc 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
`;
function D4AiPage() {
	const [showSplash, setShowSplash] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	const [conversations, setConversations] = (0, import_react.useState)([]);
	const [activeId, setActiveId] = (0, import_react.useState)(null);
	const [tab, setTab] = (0, import_react.useState)("home");
	const [drawer, setDrawer] = (0, import_react.useState)(false);
	const [historyOpen, setHistoryOpen] = (0, import_react.useState)(false);
	const [settingsOpen, setSettingsOpen] = (0, import_react.useState)(false);
	const [aboutOpen, setAboutOpen] = (0, import_react.useState)(false);
	const [toolsOpen, setToolsOpen] = (0, import_react.useState)(false);
	const [connectionsOpen, setConnectionsOpen] = (0, import_react.useState)(false);
	const [theme, setTheme] = (0, import_react.useState)("dark");
	const [autoSpeak, setAutoSpeak] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem(SPEAK_KEY) === "1";
		} catch {
			return false;
		}
	});
	const [historyQuery, setHistoryQuery] = (0, import_react.useState)("");
	const { data: session } = useSessionUser();
	const owner = isD4AiOwner(session);
	const [input, setInput] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [streaming, setStreaming] = (0, import_react.useState)(false);
	const [thoughtSeconds, setThoughtSeconds] = (0, import_react.useState)(0);
	const [welcomeTyped, setWelcomeTyped] = (0, import_react.useState)("");
	const [welcomeDone, setWelcomeDone] = (0, import_react.useState)(false);
	const thinkStartRef = (0, import_react.useRef)(0);
	const [status, setStatus] = (0, import_react.useState)(null);
	const [providerLabel, setProviderLabel] = (0, import_react.useState)(null);
	const [toast, setToast] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [imageB64, setImageB64] = (0, import_react.useState)(null);
	const [imagePreview, setImagePreview] = (0, import_react.useState)(null);
	const [viewerImage, setViewerImage] = (0, import_react.useState)(null);
	const [docText, setDocText] = (0, import_react.useState)(null);
	const [docName, setDocName] = (0, import_react.useState)(null);
	const [voiceOn, setVoiceOn] = (0, import_react.useState)(false);
	const voiceOnRef = (0, import_react.useRef)(false);
	const [voiceText, setVoiceText] = (0, import_react.useState)("");
	const [voiceSecs, setVoiceSecs] = (0, import_react.useState)(0);
	const [voicePaused, setVoicePaused] = (0, import_react.useState)(false);
	const [callMode, setCallMode] = (0, import_react.useState)(false);
	const [callMinimized, setCallMinimized] = (0, import_react.useState)(false);
	const callMinimizedRef = (0, import_react.useRef)(false);
	const [callBubbleOpen, setCallBubbleOpen] = (0, import_react.useState)(false);
	const [bubblePos, setBubblePos] = (0, import_react.useState)(null);
	const [nearBottom, setNearBottom] = (0, import_react.useState)(true);
	const [attachOpen, setAttachOpen] = (0, import_react.useState)(false);
	const [voicePickerOpen, setVoicePickerOpen] = (0, import_react.useState)(false);
	const [voicePreset, setVoicePreset] = (0, import_react.useState)(() => loadVoicePreset());
	const [ttsSpeaking, setTtsSpeaking] = (0, import_react.useState)(false);
	const [speakingMsgId, setSpeakingMsgId] = (0, import_react.useState)(null);
	const [nickname, setNickname] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem(NICK_KEY) || "";
		} catch {
			return "";
		}
	});
	const [longPress, setLongPress] = (0, import_react.useState)(null);
	const [editMsg, setEditMsg] = (0, import_react.useState)(null);
	const [editText, setEditText] = (0, import_react.useState)("");
	const [thumbs, setThumbs] = (0, import_react.useState)({});
	const bottomRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = bottomRef.current;
		if (!el) return;
		const obs = new IntersectionObserver(([entry]) => setNearBottom(Boolean(entry?.isIntersecting)), {
			root: null,
			threshold: .05
		});
		obs.observe(el);
		return () => obs.disconnect();
	}, [
		tab,
		activeId,
		streaming,
		busy
	]);
	const fileRef = (0, import_react.useRef)(null);
	const imageFileRef = (0, import_react.useRef)(null);
	const recognitionRef = (0, import_react.useRef)(null);
	const voiceTimer = (0, import_react.useRef)(null);
	const pressTimer = (0, import_react.useRef)(null);
	const typewriterRef = (0, import_react.useRef)(null);
	const finalTranscriptRef = (0, import_react.useRef)("");
	const voicePausedRef = (0, import_react.useRef)(false);
	const autoSpeakRef = (0, import_react.useRef)(autoSpeak);
	const voicePresetRef = (0, import_react.useRef)(voicePreset);
	const callModeRef = (0, import_react.useRef)(false);
	const silenceTimerRef = (0, import_react.useRef)(null);
	const ttsSpeakingRef = (0, import_react.useRef)(false);
	const isAiSpeakingRef = (0, import_react.useRef)(false);
	const welcomeTypedForRef = (0, import_react.useRef)(null);
	const audioFileRef = (0, import_react.useRef)(null);
	const cameraFileRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		autoSpeakRef.current = autoSpeak;
	}, [autoSpeak]);
	(0, import_react.useEffect)(() => {
		voicePresetRef.current = voicePreset;
	}, [voicePreset]);
	(0, import_react.useEffect)(() => {
		callModeRef.current = callMode;
	}, [callMode]);
	(0, import_react.useEffect)(() => {
		callMinimizedRef.current = callMinimized;
	}, [callMinimized]);
	(0, import_react.useEffect)(() => {
		ttsSpeakingRef.current = ttsSpeaking;
	}, [ttsSpeaking]);
	(0, import_react.useEffect)(() => {
		const color = theme === "dark" ? "#0b1a3a" : "#e8f1ff";
		const apply = () => {
			try {
				let meta = document.querySelector("meta[name=\"theme-color\"]");
				if (!meta) {
					meta = document.createElement("meta");
					meta.name = "theme-color";
					document.head.appendChild(meta);
				}
				meta.content = color;
				document.documentElement.style.backgroundColor = color;
				document.body.style.backgroundColor = color;
				const root = document.getElementById("root");
				if (root) root.style.backgroundColor = color;
			} catch {}
		};
		apply();
		(async () => {
			try {
				const plugins = window.Capacitor?.Plugins || {};
				if (plugins.StatusBar) {
					await plugins.StatusBar.setOverlaysWebView?.({ overlay: false });
					await plugins.StatusBar.setBackgroundColor?.({ color });
					await plugins.StatusBar.setStyle?.({ style: theme === "dark" ? "DARK" : "LIGHT" });
				}
				if (plugins.NavigationBar) {
					await plugins.NavigationBar.setColor?.({
						color,
						darkButtons: theme !== "dark"
					});
					await plugins.NavigationBar.setTransparency?.({ isTransparent: false });
				}
				try {
					const sb = await import("../_libs/capacitor__status-bar.mjs");
					await sb.StatusBar.setOverlaysWebView({ overlay: false });
					await sb.StatusBar.setBackgroundColor({ color });
					await sb.StatusBar.setStyle({ style: theme === "dark" ? sb.Style.Dark : sb.Style.Light });
				} catch {}
			} catch {}
			apply();
		})();
		return () => {
			try {
				const restore = "#0a1628";
				const m = document.querySelector("meta[name=\"theme-color\"]");
				if (m) m.content = restore;
			} catch {}
		};
	}, [theme]);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(VOICE_KEY, voicePreset);
		} catch {}
	}, [voicePreset]);
	(0, import_react.useEffect)(() => {
		if (!activeId) return;
		const conv = conversations.find((c) => c.id === activeId);
		if ((conv?.messages || []).filter((m) => m.id !== "welcome").length > 0) {
			const existing = (conv?.messages || []).find((m) => m.id === "welcome")?.content || WELCOME_TEXT;
			setWelcomeTyped(existing);
			setWelcomeDone(true);
			welcomeTypedForRef.current = activeId;
			return;
		}
		if (welcomeTypedForRef.current === activeId && welcomeDone) return;
		const full = "Hey! 👋 I'm D4AI — your personal AI assistant.\n\nI'm here anytime you need help: study, code, ideas, or just figuring something out. Talk to me like a friend.\n\nAsk me anything — what's on your mind?";
		let i = 0;
		let cancelled = false;
		setWelcomeTyped("");
		setWelcomeDone(false);
		const id = window.setInterval(() => {
			if (cancelled) return;
			i = Math.min(197, i + 1);
			setWelcomeTyped(full.slice(0, i));
			if (i >= 197) {
				window.clearInterval(id);
				setWelcomeDone(true);
				welcomeTypedForRef.current = activeId;
			}
		}, 32);
		return () => {
			cancelled = true;
			window.clearInterval(id);
		};
	}, [
		activeId,
		session?.fullName,
		nickname
	]);
	(0, import_react.useEffect)(() => {
		try {
			const load = () => window.speechSynthesis?.getVoices();
			load();
			window.speechSynthesis.onvoiceschanged = load;
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		try {
			const t = localStorage.getItem(THEME_KEY);
			if (t === "light" || t === "dark") setTheme(t);
			setAutoSpeak(localStorage.getItem(SPEAK_KEY) === "1");
		} catch {}
		const list = loadStore();
		let id = localStorage.getItem(ACTIVE_KEY);
		if (!list.length) {
			const c = {
				id: newId(),
				title: "New chat",
				updatedAt: Date.now(),
				messages: [WELCOME]
			};
			setConversations([c]);
			setActiveId(c.id);
			saveStore([c]);
			localStorage.setItem(ACTIVE_KEY, c.id);
			return;
		}
		id = [...list].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))[0]?.id || list[0].id;
		setConversations(list);
		setActiveId(id);
		try {
			localStorage.setItem(ACTIVE_KEY, id);
		} catch {}
		const activeConv = list.find((c) => c.id === id);
		if (activeConv && activeConv.messages.filter((m) => m.id !== "welcome").length > 0) {
			setTab("chat");
			window.setTimeout(() => {
				try {
					bottomRef.current?.scrollIntoView({
						behavior: "auto",
						block: "end"
					});
				} catch {}
			}, 120);
			window.setTimeout(() => {
				try {
					bottomRef.current?.scrollIntoView({
						behavior: "smooth",
						block: "end"
					});
				} catch {}
			}, 400);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (!toast) return;
		const t = setTimeout(() => setToast(null), 2200);
		return () => clearTimeout(t);
	}, [toast]);
	const active = (0, import_react.useMemo)(() => conversations.find((c) => c.id === activeId) ?? null, [conversations, activeId]);
	const messages = active?.messages ?? [WELCOME];
	const dark = theme === "dark";
	const persist = (0, import_react.useCallback)((list, id) => {
		setConversations(list);
		saveStore(list);
		if (id) {
			setActiveId(id);
			localStorage.setItem(ACTIVE_KEY, id);
		}
	}, []);
	const updateActiveMessages = (0, import_react.useCallback)((next) => {
		if (!activeId) return;
		setConversations((prev) => {
			const list = prev.map((c) => {
				if (c.id !== activeId) return c;
				const msgs = typeof next === "function" ? next(c.messages) : next;
				const firstUser = msgs.find((m) => m.role === "user");
				const title = firstUser?.content?.slice(0, 40) || firstUser?.docName || c.title || "Chat";
				return {
					...c,
					messages: msgs,
					title,
					updatedAt: Date.now()
				};
			});
			saveStore(list);
			return list;
		});
	}, [activeId]);
	const scrollDown = (smooth = false) => {
		try {
			bottomRef.current?.scrollIntoView({
				behavior: smooth ? "smooth" : "auto",
				block: "end"
			});
		} catch {}
	};
	const startNewChat = () => {
		const c = {
			id: newId(),
			title: "New chat",
			updatedAt: Date.now(),
			messages: [WELCOME]
		};
		persist([c, ...conversations].slice(0, 40), c.id);
		setDrawer(false);
		setHistoryOpen(false);
		setTab("home");
		setError(null);
	};
	const deleteChat = (id) => {
		const list = conversations.filter((c) => c.id !== id);
		if (!list.length) {
			const c = {
				id: newId(),
				title: "New chat",
				updatedAt: Date.now(),
				messages: [WELCOME]
			};
			persist([c], c.id);
			setTab("home");
		} else persist(list, id === activeId ? list[0].id : activeId);
	};
	const clearChat = () => {
		setDrawer(false);
		if (!activeId) return;
		updateActiveMessages([WELCOME]);
		setTab("home");
		setToast("Chat cleared");
	};
	const onPickFile = async (file) => {
		if (!file) return;
		if (file.type.startsWith("image/")) {
			setStatus("Preparing image…");
			try {
				const dataUrl = await compressImage(file);
				setImagePreview(dataUrl);
				setImageB64(dataUrl);
			} finally {
				setStatus(null);
			}
			return;
		}
		const name = file.name;
		setStatus("Reading document…");
		try {
			if (file.type === "application/pdf" || name.toLowerCase().endsWith(".pdf")) {
				const text = await extractPdfText(file);
				setDocName(name);
				setDocText(text.trim().length > 20 ? text : `[PDF "${name}" had little extractable text. Try a clearer PDF or photo of pages.]`);
			} else {
				setDocName(name);
				setDocText((await file.text()).slice(0, 18e3));
			}
		} finally {
			setStatus(null);
		}
	};
	const sendWithText = (0, import_react.useCallback)(async (text, opts) => {
		if (busy) return;
		const body = text.trim();
		const imgs = opts?.imgs;
		let dText = opts?.dText;
		const dName = opts?.dName;
		if (!body && !imgs?.length && !dText) return;
		setError(null);
		setBusy(true);
		setStreaming(false);
		setStatus(null);
		setTab("chat");
		if (!voiceOnRef.current) {
			setCallMode(false);
			callModeRef.current = false;
			setCallMinimized(false);
			callMinimizedRef.current = false;
			setVoiceOn(false);
			voiceOnRef.current = false;
		}
		unlockAudio();
		try {
			const silent = new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA=");
			silent.volume = .01;
			silent.play().catch(() => {});
		} catch {}
		const userMsg = {
			id: `u-${Date.now()}`,
			role: "user",
			content: body || (imgs?.length ? "Please analyse this image." : `Please use this document: ${dName}`),
			imagePreview: imgs?.[0],
			docName: dName || void 0,
			createdAt: Date.now()
		};
		if (!nickname && body && body.trim().split(/\s+/).length <= 3 && body.length <= 24 && !/[?]/.test(body)) {
			const name = body.trim().replace(/[^a-zA-Z0-9 \-']/g, "").slice(0, 24);
			if (name) {
				setNickname(name);
				try {
					localStorage.setItem(NICK_KEY, name);
				} catch {}
			}
		}
		if (body) try {
			const mem = extractFactsFromMessage(body);
			if (mem.displayName && mem.displayName !== nickname) {
				setNickname(mem.displayName);
				try {
					localStorage.setItem(NICK_KEY, mem.displayName);
				} catch {}
			}
		} catch {}
		updateActiveMessages((m) => {
			return [...m.some((x) => x.id === "welcome") ? m : [WELCOME, ...m], userMsg];
		});
		setStreaming(false);
		setStatus(null);
		scrollDown();
		if (body && isImageGenRequest(body)) {
			const prompt = extractImagePrompt(body);
			setStatus("Generating image…");
			const { url, model: imgModel } = await generateD4Image(prompt);
			const aid = `a-img-${Date.now()}`;
			try {
				await new Promise((resolve, reject) => {
					const im = new Image();
					im.onload = () => resolve();
					im.onerror = () => reject(/* @__PURE__ */ new Error("Image failed"));
					im.src = url;
					window.setTimeout(() => resolve(), 45e3);
				});
			} catch {}
			updateActiveMessages((m) => [...m, {
				id: aid,
				role: "assistant",
				content: `Here's what I created for you:\n\n**${prompt}**`,
				imageUrl: url,
				createdAt: Date.now()
			}]);
			setStatus(null);
			setBusy(false);
			setStreaming(false);
			scrollDown();
			return;
		}
		if (imgs?.[0] && !dText) {
			setStatus(null);
			const ocr = await ocrImageDataUrl(imgs[0]);
			if (ocr && ocr.replace(/\s/g, "").length > 12) dText = ocr;
			setStatus(null);
		}
		let history = [...active?.messages ?? [], userMsg].filter((m) => m.id !== "welcome").map((m) => ({
			role: m.role,
			content: m.content
		}));
		if (history.length > 20) history = history.slice(-20);
		try {
			const memBlock = memoryContextBlock();
			const mem = loadMemory();
			const profile = loadProfile();
			const name = nickname || mem.displayName || profile.displayName || "";
			if (history.length) {
				const last = history[history.length - 1];
				if (last.role === "user") {
					const bits = [];
					if (memBlock) bits.push(memBlock.trim());
					if (name) bits.push(`The user's name is ${name}. Address them by name when it feels natural.`);
					if (bits.length) last.content = bits.join("\n") + "\n\n" + last.content;
				}
			}
		} catch {
			if (nickname && history.length) {
				const last = history[history.length - 1];
				if (last.role === "user") last.content = `(Call me ${nickname}.)\n${last.content}`;
			}
		}
		if (!history.length) history = [{
			role: "user",
			content: userMsg.content
		}];
		try {
			thinkStartRef.current = Date.now();
			setThoughtSeconds(0);
			const thinkTimer = window.setInterval(() => {
				setThoughtSeconds(Math.max(1, Math.round((Date.now() - thinkStartRef.current) / 1e3)));
			}, 250);
			const aid = `a-${Date.now()}`;
			let assistantInserted = false;
			setStreaming(true);
			scrollDown();
			const ensureAssistant = (content) => {
				if (!assistantInserted) {
					assistantInserted = true;
					updateActiveMessages((m) => [...m, {
						id: aid,
						role: "assistant",
						content,
						createdAt: Date.now()
					}]);
				} else updateActiveMessages((list) => list.map((x) => x.id === aid ? {
					...x,
					content
				} : x));
				scrollDown();
			};
			const userText = body || userMsg.content;
			const identityQ = /\b(what('?s| is) (your|ur) name|who are you|your name|ur name|who made you|who created you)\b/i.test(userText);
			const askMyName = /\b(what('?s| is) my name|who am i|do you know (my|me)|remember (my )?name)\b/i.test(userText);
			let full = "";
			if (askMyName) {
				const known = (typeof getKnownName === "function" ? getKnownName() : "") || nickname || "";
				full = known ? `Your name is ${known}. I remember you — how can I help, ${known.split(" ")[0]}?` : "I don't have your name saved yet. Tell me your name and I'll remember it.";
				ensureAssistant(full);
				setStreaming(false);
				setBusy(false);
				setStatus(null);
				window.clearInterval(thinkTimer);
				try {
					updateChatSummary(userText, full);
				} catch {}
				return;
			}
			if (identityQ) full = /who (made|created) you|who is your (ceo|creator|founder)/i.test(userText) ? "I'm **D4AI** by **D4TECH** — your personal AI assistant. Creating solutions, innovating lives." : "I'm **D4AI** — your personal AI assistant. I help with study, code, ideas, and everyday questions. What do you need?";
			else {
				const ac = new AbortController();
				const to = window.setTimeout(() => ac.abort(), 9e4);
				let chatRes;
				try {
					chatRes = await fetch("/api/d4ai/chat", {
						method: "POST",
						headers: {
							"Content-Type": "application/json",
							Accept: "application/json"
						},
						body: JSON.stringify({
							message: userText,
							messages: history.slice(-4).map((m) => ({
								role: m.role,
								content: String(m.content || "").slice(0, 500)
							}))
						}),
						cache: "no-store",
						signal: ac.signal
					});
				} finally {
					window.clearTimeout(to);
				}
				let payload = {};
				try {
					payload = await chatRes.json();
				} catch {
					throw new Error("Invalid response from D4AI server");
				}
				if (!chatRes.ok || payload.ok === false || !String(payload.answer || "").trim()) throw new Error(payload.error || `HTTP ${chatRes.status}`);
				full = String(payload.answer).replace(/\n*Thought for [\d.]+s\s*$/i, "").replace(/\n*---\s*\n*[\d.]+s.*$/i, "").replace(/\n*⚡\s*[\d.]+s.*$/i, "").replace(/\b(My name is CR|I am CR|I'?m CR)[^.!?]*[.!?]?/gi, "I'm D4AI.").replace(/\bChatbot Response\b/gi, "D4AI").replace(/\bCharacter Recognition\b/gi, "D4AI").trim();
				if (payload.sources?.length) {
					const extra = payload.sources.filter((s) => !full.includes(s));
					if (extra.length) full += "\n\n" + extra.map((s) => `🔗 ${s}`).join("\n");
				}
			}
			if (callModeRef.current && voiceOnRef.current && !callMinimizedRef.current) {
				try {
					recognitionRef.current?.stop();
				} catch {}
				ensureAssistant(full);
				setTtsSpeaking(true);
				ttsSpeakingRef.current = true;
				isAiSpeakingRef.current = true;
				speakingCancelled = false;
				const callChunks = chunkSpeech(stripForSpeech(full), 180);
				let ci = 0;
				const speakCallNext = () => {
					if (speakingCancelled || ci >= callChunks.length) {
						setTtsSpeaking(false);
						ttsSpeakingRef.current = false;
						isAiSpeakingRef.current = false;
						if (callModeRef.current && voiceOnRef.current && !callMinimizedRef.current && !voicePausedRef.current) window.setTimeout(() => {
							if (callModeRef.current && voiceOnRef.current && !callMinimizedRef.current && !isAiSpeakingRef.current) {
								finalTranscriptRef.current = "";
								setVoiceText("");
								startVoice();
							}
						}, 400);
						return;
					}
					speakText(callChunks[ci++], {
						preset: voicePresetRef.current,
						append: ci > 1,
						onstart: () => {
							setTtsSpeaking(true);
							ttsSpeakingRef.current = true;
							isAiSpeakingRef.current = true;
						},
						onend: () => speakCallNext()
					});
				};
				speakCallNext();
			} else {
				let i = 0;
				const step = Math.max(16, Math.ceil(full.length / 14));
				const tickMs = 14;
				let doSpeak = Boolean(autoSpeakRef.current);
				try {
					if (!doSpeak && localStorage.getItem(SPEAK_KEY) === "1") {
						doSpeak = true;
						autoSpeakRef.current = true;
					}
				} catch {}
				const speechChunks = doSpeak ? chunkSpeech(stripForSpeech(full), 200) : [];
				let speakIdx = 0;
				let speakQueue = Promise.resolve();
				let speakStarted = false;
				const enqueueSpeak = (piece) => {
					if (!piece.trim()) return;
					speakQueue = speakQueue.then(() => new Promise((resolve) => {
						if (speakingCancelled) {
							resolve();
							return;
						}
						const isFirst = !speakStarted;
						speakStarted = true;
						speakText(piece, {
							preset: voicePresetRef.current,
							append: !isFirst,
							onstart: () => {
								setTtsSpeaking(true);
								ttsSpeakingRef.current = true;
								setSpeakingMsgId(aid);
							},
							onend: () => resolve()
						});
						window.setTimeout(() => resolve(), Math.max(9e4, piece.length * 250));
					}));
				};
				if (doSpeak && speechChunks.length > 0) {
					unlockAudio();
					enqueueSpeak(speechChunks[0]);
					speakIdx = 1;
				}
				await new Promise((resolve) => {
					typewriterRef.current = setInterval(() => {
						i = Math.min(full.length, i + step);
						ensureAssistant(full.slice(0, i));
						if (doSpeak) while (speakIdx < speechChunks.length) {
							const spokenSoFar = speechChunks.slice(0, speakIdx + 1).join(" ");
							const need = Math.min(full.length, Math.ceil(spokenSoFar.length / Math.max(1, stripForSpeech(full).length) * full.length * .95));
							if (i < (speakIdx === 1 ? Math.min(need, 80) : need)) break;
							enqueueSpeak(speechChunks[speakIdx++]);
						}
						if (i >= full.length) {
							if (typewriterRef.current) clearInterval(typewriterRef.current);
							typewriterRef.current = null;
							ensureAssistant(full);
							while (speakIdx < speechChunks.length) enqueueSpeak(speechChunks[speakIdx++]);
							speakQueue.then(() => {
								setTtsSpeaking(false);
								ttsSpeakingRef.current = false;
								setSpeakingMsgId(null);
							});
							resolve();
						}
					}, tickMs);
				});
			}
			window.clearInterval(thinkTimer);
			setThoughtSeconds(Math.max(1, Math.round((Date.now() - thinkStartRef.current) / 1e3)));
			try {
				if (body && full) updateChatSummary(body, full);
			} catch {}
			setStreaming(false);
		} catch (e) {
			const msg = friendlyError(e instanceof Error ? e.message : "Failed to reach D4AI");
			setError(msg);
			updateActiveMessages((m) => {
				const last = m[m.length - 1];
				if (last && last.role === "assistant" && !String(last.content || "").trim()) return m.map((x, i) => i === m.length - 1 ? {
					...x,
					content: msg
				} : x);
				if (last && last.role === "assistant" && last.content === msg) return m;
				return [...m, {
					id: `e-${Date.now()}`,
					role: "assistant",
					content: msg,
					createdAt: Date.now()
				}];
			});
		} finally {
			setBusy(false);
			setStreaming(false);
			setStatus(null);
			if (!callModeRef.current) {}
			scrollDown();
		}
	}, [
		busy,
		active?.messages,
		updateActiveMessages,
		owner,
		nickname
	]);
	const send = (0, import_react.useCallback)(async () => {
		const text = input.trim();
		const imgs = imageB64 ? [imageB64] : void 0;
		const dText = docText || void 0;
		const dName = docName || void 0;
		setInput("");
		setImageB64(null);
		setImagePreview(null);
		setDocText(null);
		setDocName(null);
		await sendWithText(text, {
			imgs,
			dText,
			dName
		});
	}, [
		input,
		imageB64,
		docText,
		docName,
		sendWithText
	]);
	const stopVoice = (clearText = true) => {
		try {
			recognitionRef.current?.stop();
		} catch {}
		recognitionRef.current = null;
		if (voiceTimer.current) clearInterval(voiceTimer.current);
		voiceTimer.current = null;
		if (silenceTimerRef.current) {
			clearTimeout(silenceTimerRef.current);
			silenceTimerRef.current = null;
		}
		setVoiceOn(false);
		voiceOnRef.current = false;
		setVoicePaused(false);
		voicePausedRef.current = false;
		if (clearText) {
			setVoiceText("");
			finalTranscriptRef.current = "";
		}
	};
	const startVoice = () => {
		try {
			const w = window;
			const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
			if (!SR) {
				setError("Voice needs Chrome or a supported browser. Allow microphone access.");
				setToast("Microphone / speech not available on this device");
				return;
			}
			try {
				recognitionRef.current?.stop();
			} catch {}
			recognitionRef.current = null;
			if (voiceTimer.current) {
				clearInterval(voiceTimer.current);
				voiceTimer.current = null;
			}
			setVoiceSecs(0);
			setVoiceOn(true);
			voiceOnRef.current = true;
			const rec = new SR();
			recognitionRef.current = rec;
			recognitionRefGlobal = rec;
			rec.continuous = true;
			rec.interimResults = true;
			rec.maxAlternatives = 1;
			rec.lang = "en-US";
			rec.onresult = (ev) => {
				if (ttsSpeakingRef.current || isAiSpeakingRef.current || isAiSpeakingRefGlobal) return;
				let interim = "";
				let added = "";
				for (let ri = ev.resultIndex; ri < ev.results.length; ri++) {
					const piece = String(ev.results[ri][0]?.transcript || "");
					if (!piece) continue;
					if (ev.results[ri].isFinal) added += piece + " ";
					else interim = piece;
				}
				if (added.trim()) finalTranscriptRef.current = dedupeTranscript((finalTranscriptRef.current + " " + added).trim());
				setVoiceText([finalTranscriptRef.current, interim].filter(Boolean).join(" ").trim());
				if (callModeRef.current && !voicePausedRef.current) {
					if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
					silenceTimerRef.current = setTimeout(() => {
						if (ttsSpeakingRef.current || isAiSpeakingRef.current) return;
						const text = (finalTranscriptRef.current || "").trim();
						if (text && callModeRef.current) finishCallTurn(text);
					}, SILENCE_MS);
				}
			};
			rec.onerror = (ev) => {
				const err = String(ev?.error || "");
				if (err === "no-speech" || err === "aborted" || err === "network") return;
				if (err === "not-allowed") {
					setError("Microphone permission denied.");
					stopVoice(true);
				}
			};
			rec.onend = () => {
				if (ttsSpeakingRef.current || isAiSpeakingRef.current) return;
				if (voicePausedRef.current) return;
				if (!voiceOnRef.current) return;
				if (recognitionRef.current !== rec) return;
				window.setTimeout(() => {
					try {
						if (voiceOnRef.current && !voicePausedRef.current && !ttsSpeakingRef.current && !isAiSpeakingRef.current && recognitionRef.current === rec) rec.start();
					} catch {}
				}, callModeRef.current ? 250 : 80);
			};
			try {
				rec.start();
				setVoiceOn(true);
				voiceOnRef.current = true;
				voiceTimer.current = setInterval(() => setVoiceSecs((x) => x + 1), 1e3);
			} catch {
				setError("Could not start microphone. Check permission.");
				setToast("Could not start microphone");
				try {
					recognitionRef.current = null;
					setVoiceOn(false);
					voiceOnRef.current = false;
				} catch {}
			}
		} catch (e) {
			console.error("startVoice", e);
			setError("Voice could not start. Try again.");
			setToast("Voice error — try again");
			setVoiceOn(false);
			voiceOnRef.current = false;
		}
	};
	const pauseVoice = () => {
		voicePausedRef.current = true;
		setVoicePaused(true);
		try {
			recognitionRef.current?.stop();
		} catch {}
		if (voiceTimer.current) {
			clearInterval(voiceTimer.current);
			voiceTimer.current = null;
		}
	};
	const resumeVoice = () => {
		voicePausedRef.current = false;
		setVoicePaused(false);
		try {
			recognitionRef.current?.start?.();
		} catch {
			const saved = finalTranscriptRef.current;
			startVoice();
			setTimeout(() => {
				finalTranscriptRef.current = saved;
				setVoiceText(saved);
			}, 50);
			return;
		}
		if (!voiceTimer.current) voiceTimer.current = setInterval(() => setVoiceSecs((x) => x + 1), 1e3);
	};
	const voiceToDraft = () => {
		if (callModeRef.current || callMode) {
			setCallMinimized(true);
			setCallBubbleOpen(false);
			setTab("chat");
			return;
		}
		const text = punctuateSpeech((finalTranscriptRef.current || voiceText).trim());
		stopVoice(false);
		setVoiceText("");
		finalTranscriptRef.current = "";
		if (text) setInput(text);
	};
	const expandCallFromBubble = () => {
		setCallMinimized(false);
		setCallBubbleOpen(false);
		setCallMode(true);
		callModeRef.current = true;
		setTab("chat");
	};
	const endCallSession = () => {
		setCallBubbleOpen(false);
		setCallMinimized(false);
		setCallMode(false);
		callModeRef.current = false;
		stopSpeaking();
		setTtsSpeaking(false);
		ttsSpeakingRef.current = false;
		isAiSpeakingRef.current = false;
		stopVoice(true);
	};
	const finishVoiceAndSend = async () => {
		const text = dedupeTranscript((finalTranscriptRef.current || voiceText).trim());
		stopVoice(true);
		if (!text) return;
		await sendWithText(text);
	};
	const finishCallTurn = async (text) => {
		const clean = punctuateSpeech(dedupeTranscript(text.trim()));
		if (!clean || busy) return;
		if (silenceTimerRef.current) {
			clearTimeout(silenceTimerRef.current);
			silenceTimerRef.current = null;
		}
		finalTranscriptRef.current = "";
		setVoiceText("");
		setTab("chat");
		await sendWithText(clean);
	};
	const startVoiceNote = () => {
		setCallMode(false);
		callModeRef.current = false;
		finalTranscriptRef.current = "";
		setVoiceText("");
		startVoice();
	};
	const startCallMode = () => {
		try {
			setCallMode(true);
			callModeRef.current = true;
			setCallMinimized(false);
			setCallBubbleOpen(false);
			setAutoSpeak(true);
			autoSpeakRef.current = true;
			try {
				localStorage.setItem(SPEAK_KEY, "1");
			} catch {}
			startVoice();
		} catch (e) {
			console.error("startCallMode", e);
			setToast("Could not start voice call");
			setError("Voice call could not start. Allow microphone and try again.");
		}
	};
	const doSpeak = (text, msgId) => {
		if (msgId && speakingMsgId === msgId) {
			stopSpeaking();
			setTtsSpeaking(false);
			ttsSpeakingRef.current = false;
			isAiSpeakingRef.current = false;
			setSpeakingMsgId(null);
			return;
		}
		stopSpeaking();
		try {
			recognitionRef.current?.stop();
		} catch {}
		if (silenceTimerRef.current) {
			clearTimeout(silenceTimerRef.current);
			silenceTimerRef.current = null;
		}
		if (msgId) setSpeakingMsgId(msgId);
		setTtsSpeaking(false);
		ttsSpeakingRef.current = false;
		speakText(text, {
			preset: voicePresetRef.current || voicePreset,
			onstart: () => {
				setTtsSpeaking(true);
				ttsSpeakingRef.current = true;
				if (msgId) setSpeakingMsgId(msgId);
			},
			onend: () => {
				setTtsSpeaking(false);
				ttsSpeakingRef.current = false;
				isAiSpeakingRef.current = false;
				setSpeakingMsgId(null);
			}
		});
	};
	const stopAi = () => {
		if (typewriterRef.current) {
			clearInterval(typewriterRef.current);
			typewriterRef.current = null;
		}
		setBusy(false);
		setStreaming(false);
		setStatus(null);
	};
	const goBack = () => {
		try {
			appNavigate(navigate, "/");
		} catch {
			navigate({ to: "/" });
		}
	};
	const toggleTheme = () => {
		const next = theme === "dark" ? "light" : "dark";
		setTheme(next);
		try {
			localStorage.setItem(THEME_KEY, next);
		} catch {}
	};
	const toggleAutoSpeak = () => {
		const next = !autoSpeak;
		if (next) unlockAudio();
		setAutoSpeak(next);
		autoSpeakRef.current = next;
		try {
			localStorage.setItem(SPEAK_KEY, next ? "1" : "0");
		} catch {}
		setToast(next ? "Voice replies on" : "Voice replies off");
	};
	const onPressStart = (m) => {
		if (pressTimer.current) clearTimeout(pressTimer.current);
		pressTimer.current = setTimeout(() => setLongPress(m), 550);
	};
	const onPressEnd = () => {
		if (pressTimer.current) {
			clearTimeout(pressTimer.current);
			pressTimer.current = null;
		}
	};
	const deleteMsg = (m) => {
		updateActiveMessages((list) => list.filter((x) => x.id !== m.id));
		setToast("Message deleted");
	};
	const shareMsg = async (m) => {
		try {
			if (navigator.share) await navigator.share({ text: m.content });
			else {
				await navigator.clipboard.writeText(m.content);
				setToast("Copied to share");
			}
		} catch {}
		setLongPress(null);
	};
	const filteredHistory = conversations.filter((c) => {
		if (!historyQuery.trim()) return true;
		const q = historyQuery.toLowerCase();
		return c.title.toLowerCase().includes(q) || c.messages.some((m) => m.content.toLowerCase().includes(q));
	});
	const search = Route.useSearch();
	const fromPage = typeof search?.from === "string" ? search.from : "";
	const showBack = fromPage === "messages" || fromPage === "materials";
	const header = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: cn("flex shrink-0 items-center gap-2 border-b px-3 py-2.5", dark ? "border-cyan-400/15 bg-[#0a1a33]/90" : "border-slate-200 bg-white/90"),
		style: { paddingTop: "max(0.5rem, env(safe-area-inset-top))" },
		children: [
			showBack ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					try {
						if (fromPage === "messages") appNavigate(navigate, "/student/messages");
						else if (fromPage === "materials") appNavigate(navigate, "/student/materials");
						else goBack();
					} catch {
						navigate({ to: fromPage === "materials" ? "/student/materials" : "/student/messages" });
					}
				},
				className: cn("rounded-xl p-2", dark ? "text-white/90 hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"),
				"aria-label": "Back",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" })
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(D4Avatar, { size: 38 }),
			!showBack ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(D4Avatar, { size: 32 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "d4ai-title-grad text-base font-bold",
					children: "D4AI"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-1 text-[11px] text-cyan-300/90",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" }), "Online · v5-Ultimate"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					const next = !autoSpeak;
					if (next) unlockAudio();
					setAutoSpeak(next);
					autoSpeakRef.current = next;
					try {
						localStorage.setItem(SPEAK_KEY, next ? "1" : "0");
					} catch {}
					setToast(next ? "Auto-talk on — AI will speak replies" : "Auto-talk off");
				},
				className: cn("mr-1 rounded-full px-2.5 py-1 text-[10px] font-bold", autoSpeak ? "bg-cyan-500/25 text-cyan-100 ring-1 ring-cyan-400/50" : dark ? "bg-white/5 text-slate-400 ring-1 ring-white/10" : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"),
				"aria-label": "Toggle auto-talk",
				children: autoSpeak ? "Auto-talk On" : "Auto-talk"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setDrawer(true),
				className: cn("rounded-xl p-2", dark ? "text-white/90 hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"),
				"aria-label": "Menu",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
			})
		]
	});
	const bubbleClasses = (role) => role === "user" ? "rounded-2xl rounded-br-md bg-gradient-to-br from-[#2563eb] to-[#3b82f6] text-white shadow-lg shadow-blue-900/30" : dark ? "rounded-2xl rounded-bl-md bg-[#0e2038] text-slate-100 ring-1 ring-cyan-400/15" : "rounded-2xl rounded-bl-md bg-white text-slate-800 ring-1 ring-slate-200 shadow-sm";
	const chatView = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex-1 space-y-3 overflow-y-auto px-3 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-md flex-col items-center px-2 pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlowHero, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("mt-6 w-full rounded-2xl p-3.5", dark ? "bg-[#0e2038] ring-1 ring-cyan-400/15" : "bg-white ring-1 ring-slate-200 shadow-sm"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(D4Avatar, {
							size: 28,
							className: "mt-0.5 shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: cn("whitespace-pre-wrap text-[13px] leading-relaxed", dark ? "text-slate-300" : "text-slate-700"),
							children: [welcomeTyped, !welcomeDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "d4ai-write-cursor ml-0.5 inline-block" }) : null]
						})]
					})
				})]
			}),
			messages.filter((m) => m.id !== "welcome" && !(m.role === "assistant" && !String(m.content || "").trim())).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("flex gap-2", m.role === "user" ? "justify-end" : "justify-start"),
				children: [m.role === "assistant" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(D4Avatar, {
					size: 30,
					className: "mt-1 shrink-0"
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("flex min-w-0 max-w-[min(85%,100%)] flex-col", m.role === "user" ? "items-end" : "items-start"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onPointerDown: (e) => {
							if (e.button !== 0) return;
							onPressStart(m);
						},
						onPointerUp: onPressEnd,
						onPointerCancel: onPressEnd,
						onPointerLeave: onPressEnd,
						onContextMenu: (e) => {
							e.preventDefault();
							setLongPress(m);
						},
						className: cn("px-3.5 py-2.5 text-[15px] leading-relaxed shadow select-none", bubbleClasses(m.role)),
						children: [
							m.imagePreview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: m.imagePreview,
								alt: "",
								className: "mb-2 max-h-48 w-full rounded-xl object-cover"
							}) : null,
							m.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: (e) => {
									e.stopPropagation();
									setViewerImage({
										url: m.imageUrl,
										caption: m.content
									});
								},
								className: "mb-2 block w-full overflow-hidden rounded-xl text-left",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: m.imageUrl,
									alt: "Generated",
									className: "max-h-[420px] w-full object-cover",
									loading: "lazy"
								})
							}) : null,
							m.docName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-1 flex items-center gap-1 text-xs opacity-90",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5" }),
									" ",
									m.docName
								]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownText, {
								text: prettyMath(m.content),
								dark
							})
						]
					}), m.role === "user" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 flex items-center gap-1 pr-1 text-[10px] text-slate-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtTime(m.createdAt) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "h-3 w-3 text-cyan-300" })]
					}) : m.content ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 flex items-center gap-0.5 pl-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => doSpeak(m.content, m.id),
								className: cn("rounded-lg p-1.5 hover:bg-white/5", speakingMsgId === m.id ? "text-cyan-300" : "text-slate-400 hover:text-cyan-300"),
								"aria-label": speakingMsgId === m.id ? "Stop" : "Speak",
								children: speakingMsgId === m.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3.5 w-3.5 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: async () => {
									try {
										await navigator.clipboard.writeText(m.content);
										setToast("Copied");
									} catch {}
								},
								className: "rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-cyan-300",
								"aria-label": "Copy",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setThumbs((p) => ({
									...p,
									[m.id]: p[m.id] === "up" ? "up" : "up"
								})),
								className: cn("rounded-lg p-1.5 hover:bg-white/5", thumbs[m.id] === "up" ? "text-cyan-300" : "text-slate-400 hover:text-cyan-300"),
								"aria-label": "Good response",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsUp, { className: "h-3.5 w-3.5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setThumbs((p) => ({
									...p,
									[m.id]: "down"
								})),
								className: cn("rounded-lg p-1.5 hover:bg-white/5", thumbs[m.id] === "down" ? "text-rose-400" : "text-slate-400 hover:text-rose-400"),
								"aria-label": "Bad response",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsDown, { className: "h-3.5 w-3.5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setLongPress(m),
								className: "rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-cyan-300",
								"aria-label": "More",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "h-3.5 w-3.5" })
							})
						]
					}) : null]
				})]
			}, m.id)),
			busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypingIndicator, {}) : null,
			status ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-2 px-2 text-xs text-cyan-200/80",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }),
					" ",
					status
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: bottomRef })
		]
	});
	const homeView = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex-1 space-y-3 overflow-y-auto px-3 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlowHero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("mx-auto mt-2 w-full max-w-md rounded-2xl p-3.5", dark ? "bg-[#0e2038] ring-1 ring-cyan-400/15" : "bg-white ring-1 ring-slate-200 shadow-sm"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(D4Avatar, {
						size: 28,
						className: "mt-0.5 shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: cn("whitespace-pre-wrap text-[13px] leading-relaxed", dark ? "text-slate-300" : "text-slate-700"),
						children: [welcomeTyped, !welcomeDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "d4ai-write-cursor ml-0.5 inline-block" }) : null]
					})]
				})
			}),
			active && active.messages.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setTab("chat"),
				className: cn("mx-auto flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold", dark ? "bg-cyan-500/15 text-cyan-200 ring-1 ring-cyan-400/30" : "bg-blue-50 text-blue-700 ring-1 ring-blue-200"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3.5 w-3.5" }), " Continue last conversation"]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: bottomRef })
		]
	});
	const composer = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("shrink-0 border-t px-2 py-2", dark ? "border-cyan-400/15 bg-[#081426]" : "border-slate-200 bg-white"),
		style: { paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" },
		children: [
			(imagePreview || docName) && !voiceOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-2 flex items-center gap-2 px-1 text-xs text-slate-300",
				children: [imagePreview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: imagePreview,
						alt: "",
						className: "h-12 w-12 rounded-lg object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "absolute -right-1 -top-1 rounded-full bg-[#0b1b3a] p-0.5 text-white",
						onClick: () => {
							setImageB64(null);
							setImagePreview(null);
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
					})]
				}) : null, docName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: cn("flex items-center gap-1 rounded-full px-2 py-1", dark ? "bg-white/10 text-slate-200" : "bg-slate-100 text-slate-700"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "max-w-[160px] truncate",
							children: docName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setDocText(null);
								setDocName(null);
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
						})
					]
				}) : null]
			}) : null,
			null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-2xl items-end gap-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setAttachOpen(true),
						className: cn("mb-1 grid h-9 w-9 shrink-0 place-items-center rounded-full", dark ? "text-white/90 hover:bg-white/10" : "text-slate-600 hover:bg-slate-100"),
						"aria-label": "Attach",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-5 w-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							try {
								startVoiceNote();
							} catch (e) {
								console.error(e);
								setToast("Voice note failed to start");
							}
						},
						className: cn("mb-1 grid h-9 w-9 shrink-0 place-items-center rounded-full", dark ? "text-white hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"),
						"aria-label": "Voice message",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-5 w-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: fileRef,
						type: "file",
						accept: ".pdf,.txt,.md,.csv,application/pdf,text/plain",
						className: "hidden",
						onChange: (e) => {
							onPickFile(e.target.files?.[0] ?? null);
							e.target.value = "";
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: imageFileRef,
						type: "file",
						accept: "image/*",
						className: "hidden",
						onChange: (e) => {
							onPickFile(e.target.files?.[0] ?? null);
							e.target.value = "";
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: cameraFileRef,
						type: "file",
						accept: "image/*",
						capture: "environment",
						className: "hidden",
						onChange: (e) => {
							onPickFile(e.target.files?.[0] ?? null);
							e.target.value = "";
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: audioFileRef,
						type: "file",
						accept: "audio/*,.mp3,.wav,.m4a,.ogg",
						className: "hidden",
						onChange: (e) => {
							onPickFile(e.target.files?.[0] ?? null);
							e.target.value = "";
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 1,
						value: input,
						onChange: (e) => setInput(e.target.value),
						onKeyDown: (e) => {
							if (e.key === "Enter" && !e.shiftKey) {
								e.preventDefault();
								send();
							}
						},
						placeholder: "Message D4AI…",
						className: cn("max-h-28 min-h-[42px] flex-1 resize-none rounded-2xl border px-3.5 py-2.5 text-sm focus:outline-none", dark ? "border-cyan-400/25 bg-white/5 text-white placeholder:text-slate-500 focus:border-cyan-400/60" : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-blue-400")
					}),
					busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							stopAi();
							stopSpeaking();
							setTtsSpeaking(false);
						},
						className: "mb-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8] text-white shadow-lg ring-2 ring-cyan-300/50",
						"aria-label": "Stop",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-4 w-4 fill-current" })
					}) : input.trim() || imageB64 || docText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void send(),
						className: "mb-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8] text-white shadow-lg",
						"aria-label": "Send",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-5 w-5" })
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: startCallMode,
						className: "mb-0.5 grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-b from-[#60a5fa] via-[#3b82f6] to-[#1d4ed8] text-white shadow-lg ring-2 ring-white/50 transition active:scale-95",
						"aria-label": "Talk with D4AI",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: LOGO,
							alt: "D4AI",
							className: "h-7 w-7 rounded-full object-cover"
						})
					})
				]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("fixed inset-0 z-[60] flex flex-col", dark ? "text-slate-100" : "text-slate-900"),
		style: { background: dark ? "radial-gradient(ellipse at top, #0b1a3a 0%, #050b18 45%, #020617 100%)" : "radial-gradient(ellipse at top, #e8f1ff 0%, #f5f9ff 45%, #ffffff 100%)" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: GLOBAL_CSS }),
			showSplash && !(typeof window !== "undefined" && window.__D4_NATIVE__) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(D4AiSplash, { onDone: () => setShowSplash(false) }) : null,
			tab === "chat" && !voiceOn && !nearBottom ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					try {
						bottomRef.current?.scrollIntoView({
							behavior: "smooth",
							block: "end"
						});
					} catch {}
				},
				className: "fixed bottom-28 right-3 z-[70] grid h-10 w-10 place-items-center rounded-full bg-gradient-to-b from-[#0e2038] to-[#050b18] text-cyan-300 shadow-lg ring-2 ring-cyan-400/35",
				"aria-label": "Scroll to latest",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-5 w-5 rotate-90" })
			}) : null,
			callMode && callMinimized ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed z-[90]",
				style: {
					left: bubblePos ? bubblePos.x : 12,
					top: bubblePos ? bubblePos.y : void 0,
					bottom: bubblePos ? void 0 : 96,
					touchAction: "none",
					transition: "none"
				},
				onPointerDown: (e) => {
					const startX = e.clientX;
					const startY = e.clientY;
					const rect = e.currentTarget.getBoundingClientRect();
					const origX = rect.left;
					const origY = rect.top;
					let moved = false;
					const onMove = (ev) => {
						ev.preventDefault();
						const dx = ev.clientX - startX;
						const dy = ev.clientY - startY;
						if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
						const nx = Math.max(4, Math.min(window.innerWidth - 76, origX + dx));
						const ny = Math.max(56, Math.min(window.innerHeight - 120, origY + dy));
						setBubblePos({
							x: nx,
							y: ny
						});
					};
					const onUp = () => {
						window.removeEventListener("pointermove", onMove);
						window.removeEventListener("pointerup", onUp);
						setBubblePos((p) => {
							const cur = p || {
								x: origX,
								y: origY
							};
							const mid = window.innerWidth / 2;
							return {
								x: cur.x + 32 < mid ? 10 : window.innerWidth - 78,
								y: cur.y
							};
						});
						if (!moved) setCallBubbleOpen((o) => !o);
					};
					window.addEventListener("pointermove", onMove, { passive: false });
					window.addEventListener("pointerup", onUp);
				},
				children: [callBubbleOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-1/2 z-[20] -translate-y-1/2",
					style: {
						left: (bubblePos?.x ?? 12) > (typeof window !== "undefined" ? window.innerWidth / 2 : 200) ? void 0 : 72,
						right: (bubblePos?.x ?? 12) > (typeof window !== "undefined" ? window.innerWidth / 2 : 200) ? 72 : void 0
					},
					onPointerDown: (e) => e.stopPropagation(),
					onClick: (e) => e.stopPropagation(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-28 w-28 pointer-events-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onPointerDown: (e) => e.stopPropagation(),
								onClick: (e) => {
									e.stopPropagation();
									e.preventDefault();
									if (voicePaused) resumeVoice();
									else pauseVoice();
									setCallBubbleOpen(false);
								},
								className: "absolute left-1/2 top-0 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full bg-[#0b1a3a] text-white shadow-lg ring-1 ring-cyan-400/50",
								"aria-label": "Pause",
								children: voicePaused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3.5 w-3.5 fill-current" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onPointerDown: (e) => e.stopPropagation(),
								onClick: (e) => {
									e.stopPropagation();
									e.preventDefault();
									endCallSession();
								},
								className: "absolute bottom-0 left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full bg-red-600 text-white shadow-lg",
								"aria-label": "Cancel",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onPointerDown: (e) => e.stopPropagation(),
								onClick: (e) => {
									e.stopPropagation();
									e.preventDefault();
									expandCallFromBubble();
								},
								className: "absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#0b1a3a] text-white shadow-lg ring-1 ring-cyan-400/50",
								"aria-label": "Keyboard / expand",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keyboard, { className: "h-4 w-4" })
							})
						]
					})
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative grid h-16 w-16 place-items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "d4ai-ring absolute inset-[-6px] rounded-full border border-cyan-400/40" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "d4ai-ring absolute inset-[-12px] rounded-full border border-blue-400/25",
							style: { animationDelay: "0.5s" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: cn("relative z-[1] grid h-14 w-14 place-items-center overflow-hidden rounded-full bg-gradient-to-b from-[#60a5fa] to-[#1d4ed8] shadow-[0_0_28px_rgba(59,130,246,0.55)]", ttsSpeaking && "d4ai-orb-talk"),
							"aria-label": "Call options",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: LOGO,
								alt: "D4AI",
								className: "h-10 w-10 rounded-full object-cover pointer-events-none"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("d4ai-talk-mouth", ttsSpeaking && "on"),
								"aria-hidden": true
							})]
						})
					]
				})]
			}) : null,
			historyOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-[70] flex flex-col",
				style: { background: dark ? "radial-gradient(ellipse at top, #0b1a3a 0%, #050b18 45%, #020617 100%)" : "radial-gradient(ellipse at top, #e8f1ff 0%, #f5f9ff 45%, #ffffff 100%)" },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: cn("flex shrink-0 items-center gap-2 border-b px-3 py-3", dark ? "border-cyan-400/15 bg-[#0a1a33]/90" : "border-slate-200 bg-white/90"),
						style: { paddingTop: "max(0.5rem, env(safe-area-inset-top))" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setHistoryOpen(false),
								className: cn("rounded-xl p-2", dark ? "text-white/90 hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"),
								"aria-label": "Back",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: cn("flex-1 text-lg font-bold", dark ? "text-white" : "text-slate-900"),
								children: "Chat History"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: startNewChat,
								className: "grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8] text-white",
								"aria-label": "New chat",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-5 w-5" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-3 py-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("flex items-center gap-2 rounded-xl border px-3 py-2", dark ? "border-cyan-400/25 bg-white/5" : "border-slate-200 bg-white"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-4 w-4 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: historyQuery,
								onChange: (e) => setHistoryQuery(e.target.value),
								placeholder: "Search conversations…",
								className: cn("w-full bg-transparent text-sm outline-none", dark ? "text-white placeholder:text-slate-500" : "text-slate-900 placeholder:text-slate-400")
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 space-y-2 overflow-y-auto px-3 pb-6",
						children: [filteredHistory.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("mt-8 text-center text-sm", dark ? "text-slate-400" : "text-slate-500"),
							children: "No conversations found."
						}) : null, filteredHistory.map((c) => {
							const last = [...c.messages].reverse().find((m) => m.id !== "welcome");
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("flex items-center gap-3 rounded-2xl px-3 py-2.5", c.id === activeId ? dark ? "bg-cyan-500/10 ring-1 ring-cyan-400/30" : "bg-blue-50 ring-1 ring-blue-200" : dark ? "bg-[#0e2038] ring-1 ring-cyan-400/10" : "bg-white ring-1 ring-slate-200"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "flex min-w-0 flex-1 items-center gap-3 text-left",
									onClick: () => {
										persist(conversations, c.id);
										setHistoryOpen(false);
										setTab("chat");
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(D4Avatar, { size: 40 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: cn("truncate text-sm font-semibold", dark ? "text-white" : "text-slate-900"),
												children: c.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "shrink-0 text-[10px] text-slate-400",
												children: fmtDay(c.updatedAt)
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-[11px] text-slate-400",
											children: last ? last.content.slice(0, 70) : "New conversation"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: cn("rounded-lg p-2", dark ? "text-slate-500 hover:text-rose-400" : "text-slate-400 hover:text-rose-500"),
									onClick: () => deleteChat(c.id),
									"aria-label": "Delete conversation",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})]
							}, c.id);
						})]
					})
				]
			}) : null,
			settingsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-[70] flex flex-col",
				style: { background: dark ? "radial-gradient(ellipse at top, #0b1a3a 0%, #050b18 45%, #020617 100%)" : "radial-gradient(ellipse at top, #e8f1ff 0%, #f5f9ff 45%, #ffffff 100%)" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: cn("flex shrink-0 items-center gap-2 border-b px-3 py-3", dark ? "border-cyan-400/15 bg-[#0a1a33]/90" : "border-slate-200 bg-white/90"),
					style: { paddingTop: "max(0.5rem, env(safe-area-inset-top))" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSettingsOpen(false),
						className: cn("rounded-xl p-2", dark ? "text-white/90 hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"),
						"aria-label": "Back",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: cn("flex-1 text-lg font-bold", dark ? "text-white" : "text-slate-900"),
						children: "Settings"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 space-y-5 overflow-y-auto px-4 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("flex items-center gap-3 rounded-2xl px-4 py-3.5", dark ? "bg-[#0e2038] ring-1 ring-cyan-400/15" : "bg-white ring-1 ring-slate-200 shadow-sm"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(D4Avatar, { size: 48 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: cn("text-base font-bold", dark ? "text-white" : "text-slate-900"),
									children: "D4AI"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-cyan-300/90",
									children: "Your personal AI assistant"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider", dark ? "text-slate-400" : "text-slate-500"),
							children: "Preferences"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("overflow-hidden rounded-2xl", dark ? "bg-[#0e2038] ring-1 ring-cyan-400/15" : "bg-white ring-1 ring-slate-200 shadow-sm"),
							children: [
								{
									icon: theme === "dark" ? Moon : Sun,
									label: "Appearance",
									value: theme === "dark" ? "Dark" : "Light",
									action: toggleTheme
								},
								{
									icon: Volume2,
									label: "Auto-speak replies",
									value: autoSpeak ? "On" : "Off",
									action: toggleAutoSpeak
								},
								{
									icon: Globe,
									label: "Language",
									value: "English",
									action: () => setToast("Language: English")
								}
							].map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: row.action,
								className: cn("flex w-full items-center gap-3 px-4 py-3.5 text-left transition", i > 0 && (dark ? "border-t border-white/5" : "border-t border-slate-100"), dark ? "hover:bg-white/5" : "hover:bg-slate-50"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("flex h-9 w-9 items-center justify-center rounded-xl", dark ? "bg-cyan-500/15" : "bg-cyan-50"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(row.icon, { className: "h-[18px] w-[18px] text-cyan-400" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("flex-1 text-sm font-medium", dark ? "text-white" : "text-slate-900"),
										children: row.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-slate-400",
										children: row.value
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 text-slate-500" })
								]
							}, row.label))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex items-center justify-between px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("text-[11px] font-semibold uppercase tracking-wider", dark ? "text-slate-400" : "text-slate-500"),
								children: "Voice"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-cyan-400",
								children: "Tap to preview · select to use"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: VOICE_CHARS.map((c) => {
								const active = voicePreset === c.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setVoicePreset(c.id);
										try {
											localStorage.setItem(VOICE_KEY, c.id);
										} catch {}
										speakText(c.sample, { preset: c.id });
									},
									className: cn("flex flex-col items-start gap-1 rounded-2xl border px-3 py-3 text-left transition", active ? "border-cyan-400/60 bg-cyan-500/15 ring-1 ring-cyan-400/40" : dark ? "border-white/10 bg-white/5 hover:bg-white/10" : "border-slate-200 bg-white hover:bg-slate-50"),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex w-full items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xl",
													children: c.emoji
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: cn("flex-1 text-sm font-bold", dark ? "text-white" : "text-slate-900"),
													children: c.name
												}),
												active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-full bg-cyan-500/20 px-1.5 py-0.5 text-[9px] font-semibold text-cyan-300",
													children: "Active"
												}) : null
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-slate-400",
											children: c.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("text-[10px] leading-snug", dark ? "text-slate-500" : "text-slate-400"),
											children: c.vibe
										})
									]
								}, c.id);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider", dark ? "text-slate-400" : "text-slate-500"),
							children: "About"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("overflow-hidden rounded-2xl", dark ? "bg-[#0e2038] ring-1 ring-cyan-400/15" : "bg-white ring-1 ring-slate-200 shadow-sm"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setSettingsOpen(false);
									try {
										appNavigate(navigate, "/privacy");
									} catch {
										navigate({ to: "/privacy" });
									}
								},
								className: cn("flex w-full items-center gap-3 px-4 py-3.5 text-left", dark ? "hover:bg-white/5" : "hover:bg-slate-50"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("flex h-9 w-9 items-center justify-center rounded-xl", dark ? "bg-cyan-500/15" : "bg-cyan-50"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-[18px] w-[18px] text-cyan-400" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("flex-1 text-sm font-medium", dark ? "text-white" : "text-slate-900"),
										children: "Privacy & Security"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 text-slate-500" })
								]
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "pb-6 text-center text-[11px] text-slate-500",
							children: "D4AI · D4TECH · Creating Solutions"
						})
					]
				})]
			}) : null,
			!historyOpen && !settingsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				header,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(D4AiConnectionsSheet, {
					open: connectionsOpen,
					onClose: () => setConnectionsOpen(false),
					session: session ?? null
				}),
				tab === "home" ? homeView : chatView,
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-4 pb-1 text-xs text-amber-300",
					children: error
				}) : null,
				composer
			] }) : null,
			drawer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-[75] flex",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "absolute inset-0 bg-black/60",
					onClick: () => setDrawer(false),
					"aria-label": "Close menu"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: cn("relative z-10 flex h-full w-[84%] max-w-sm flex-col shadow-2xl", dark ? "bg-[#071428]" : "bg-white"),
					style: { paddingTop: "max(0.5rem, env(safe-area-inset-top))" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 px-4 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(D4Avatar, { size: 44 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: cn("text-base font-bold", dark ? "text-white" : "text-slate-900"),
										children: "D4AI"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1 text-[11px] text-cyan-300/90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" }), " Online · v5-Ultimate"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setDrawer(false),
									className: cn("p-1", dark ? "text-white/70" : "text-slate-500"),
									"aria-label": "Close",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 px-3 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: startNewChat,
								className: "flex w-full items-center gap-3 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] px-3 py-2.5 text-sm font-semibold text-white shadow-lg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-7 w-7 place-items-center rounded-lg bg-white/15",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
								}), "New Chat"]
							}), [
								{
									icon: History,
									label: "Chat History",
									action: () => {
										setDrawer(false);
										setHistoryOpen(true);
									}
								},
								{
									icon: Wrench,
									label: "Tools & Integrations",
									action: () => {
										setDrawer(false);
										setConnectionsOpen(true);
									}
								},
								{
									icon: Phone,
									label: "Voice & Call",
									action: () => {
										setDrawer(false);
										startCallMode();
									}
								},
								{
									icon: Settings,
									label: "Settings",
									action: () => {
										setDrawer(false);
										setSettingsOpen(true);
									}
								},
								{
									icon: Info,
									label: "About D4AI",
									action: () => {
										setDrawer(false);
										setAboutOpen(true);
									}
								}
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: item.action,
								className: cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium", dark ? "text-slate-200 hover:bg-white/5" : "text-slate-700 hover:bg-slate-100"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4.5 w-4.5 h-[18px] w-[18px] text-cyan-300" }), item.label]
							}, item.label))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("px-4 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-wider", dark ? "text-slate-500" : "text-slate-400"),
							children: "Quick Actions"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 px-3 pb-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: clearChat,
									className: cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium", dark ? "text-slate-200 hover:bg-white/5" : "text-slate-700 hover:bg-slate-100"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-[18px] w-[18px] text-cyan-300" }), " Clear Chat"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium", dark ? "text-slate-200" : "text-slate-700"),
									children: [
										dark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-[18px] w-[18px] text-cyan-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-[18px] w-[18px] text-cyan-300" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex-1",
											children: "Dark/Light Mode"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: toggleTheme,
											className: cn("relative h-6 w-11 rounded-full transition", theme === "dark" ? "bg-cyan-500" : "bg-slate-300"),
											"aria-label": "Toggle dark mode",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", theme === "dark" ? "left-[22px]" : "left-0.5") })
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setDrawer(false);
										try {
											appNavigate(navigate, "/support");
										} catch {
											navigate({ to: "/support" });
										}
									},
									className: cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium", dark ? "text-slate-200 hover:bg-white/5" : "text-slate-700 hover:bg-slate-100"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-[18px] w-[18px] text-cyan-300" }), " Help & Support"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: goBack,
									className: cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium", dark ? "text-slate-200 hover:bg-white/5" : "text-slate-700 hover:bg-slate-100"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-[18px] w-[18px] text-cyan-300" }), " Exit"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-auto pb-3 text-center text-[10px] text-slate-500",
							children: "D4AI · Creating Solutions. Innovating Lives."
						})
					]
				})]
			}) : null,
			voiceOn && !callMinimized ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-[80] flex flex-col",
				style: { background: dark ? "radial-gradient(ellipse at top, #0b1a3a 0%, #050b18 45%, #020617 100%)" : "radial-gradient(ellipse at top, #e0f2fe 0%, #f8fafc 55%, #ffffff 100%)" },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 px-3 py-3",
						style: { paddingTop: "max(0.5rem, env(safe-area-inset-top))" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(D4Avatar, { size: 38 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: cn("text-base font-bold", dark ? "text-white" : "text-slate-900"),
									children: "D4AI"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1 text-[11px] text-cyan-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" }), " Online · v5-Ultimate"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									try {
										recognitionRef.current?.stop();
									} catch {}
									setVoicePickerOpen(true);
								},
								className: cn("flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold", dark ? "border-cyan-500/40 bg-[#0c1a33] text-cyan-100" : "border-slate-200 bg-white text-slate-700"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm",
										children: getVoiceChar(voicePreset).emoji
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "max-w-[7rem] truncate",
										children: getVoiceChar(voicePreset).name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "opacity-60",
										children: "▾"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 flex-col items-center justify-center px-6 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative grid h-40 w-40 place-items-center",
								children: [!voicePaused && !ttsSpeaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "d4ai-ring absolute inset-0 rounded-full border-2 border-cyan-400/50" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "d4ai-ring absolute inset-0 rounded-full border-2 border-blue-400/40",
										style: { animationDelay: "0.6s" }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "d4ai-ring absolute inset-0 rounded-full border-2 border-fuchsia-400/30",
										style: { animationDelay: "1.2s" }
									})
								] }) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										if (ttsSpeakingRef.current || isAiSpeakingRef.current) {
											try {
												stopSpeaking();
											} catch {}
											setTtsSpeaking(false);
											ttsSpeakingRef.current = false;
											isAiSpeakingRef.current = false;
											finalTranscriptRef.current = "";
											setVoiceText("");
											voicePausedRef.current = false;
											setVoicePaused(false);
											startVoice();
											return;
										}
										if (voicePaused) resumeVoice();
										else pauseVoice();
									},
									className: "relative z-10 grid h-28 w-28 place-items-center overflow-hidden rounded-full bg-gradient-to-b from-[#60a5fa] to-[#1d4ed8] shadow-[0_0_40px_rgba(59,130,246,0.55)] ring-4 ring-cyan-300/30",
									"aria-label": "Tap to speak",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "relative inline-flex h-16 w-16 items-center justify-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: LOGO,
											alt: "D4AI",
											className: "h-16 w-16 rounded-full object-cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("d4ai-talk-mouth", ttsSpeaking && "on"),
											"aria-hidden": true
										})]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("mt-6 text-lg font-semibold", dark ? "text-white" : "text-slate-900"),
								children: ttsSpeaking ? "D4AI is speaking…" : voicePaused ? "Paused" : "Tap to speak"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("mt-1 text-sm", dark ? "text-slate-400" : "text-slate-500"),
								children: ttsSpeaking ? "Talk to interrupt" : voicePaused ? "Tap mic to resume" : callMode ? "Live call · talk and D4AI replies" : "Voice note · tap Send when done"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: cn("mt-1 font-mono text-sm", dark ? "text-cyan-300/80" : "text-blue-600"),
								children: [
									String(Math.floor(voiceSecs / 60)).padStart(2, "0"),
									":",
									String(voiceSecs % 60).padStart(2, "0")
								]
							}),
							callMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: cn("mt-5 max-h-28 w-full max-w-sm overflow-y-auto rounded-2xl px-4 py-3 text-sm", dark ? "bg-[#0e2038] text-slate-200" : "bg-white text-slate-800 shadow"),
								children: ttsSpeaking ? "Listening after I finish…" : "Listening…"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: voiceText,
								onChange: (e) => {
									const v = e.target.value;
									setVoiceText(v);
									finalTranscriptRef.current = v;
								},
								onFocus: () => {
									try {
										recognitionRef.current?.stop();
									} catch {}
								},
								placeholder: "Speak or type here — edit before Send",
								rows: 3,
								className: cn("mt-5 max-h-32 w-full max-w-sm resize-none rounded-2xl px-4 py-3 text-sm outline-none ring-1", dark ? "bg-[#0e2038] text-slate-100 ring-cyan-400/25 placeholder:text-slate-500" : "bg-white text-slate-800 ring-slate-200 shadow placeholder:text-slate-400")
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-center gap-3 px-4 pb-3",
						children: callMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (voicePaused) resumeVoice();
								else pauseVoice();
							},
							className: cn("flex items-center gap-1.5 rounded-full px-6 py-2.5 text-xs font-semibold", dark ? "bg-white/10 text-cyan-100" : "bg-slate-100 text-slate-700"),
							children: [voicePaused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3.5 w-3.5" }), voicePaused ? "Resume" : "Pause"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (voicePaused) resumeVoice();
								else pauseVoice();
							},
							className: cn("flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold", dark ? "bg-white/10 text-cyan-100" : "bg-slate-100 text-slate-700"),
							children: [voicePaused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3.5 w-3.5" }), voicePaused ? "Resume" : "Pause"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void finishVoiceAndSend(),
							className: "flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] px-5 py-2 text-xs font-semibold text-white shadow-lg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-3.5 w-3.5" }), " Send"]
						})] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-center gap-10 px-6 pb-6",
						style: { paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: voiceToDraft,
								className: cn("grid h-12 w-12 place-items-center rounded-full", dark ? "bg-white/10 text-white" : "bg-slate-100 text-slate-700"),
								"aria-label": "Type instead",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keyboard, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-16 w-16 place-items-center overflow-hidden rounded-full bg-gradient-to-b from-[#60a5fa] to-[#1d4ed8] text-white shadow-xl ring-4 ring-cyan-400/30",
								"aria-hidden": true,
								children: callMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: LOGO,
									alt: "",
									className: "h-10 w-10 rounded-full object-cover"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-7 w-7 text-white" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									stopSpeaking();
									stopVoice(true);
								},
								className: cn("grid h-12 w-12 place-items-center rounded-full", dark ? "bg-white/10 text-white" : "bg-slate-100 text-slate-700"),
								"aria-label": "Close",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
							})
						]
					})
				]
			}) : null,
			voicePickerOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-[90] flex flex-col bg-black/60",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "absolute inset-0",
					"aria-label": "Close",
					onClick: () => setVoicePickerOpen(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("relative z-10 mt-auto max-h-[85%] overflow-hidden rounded-t-3xl border-t shadow-2xl", dark ? "border-cyan-500/20 bg-[#071428]" : "border-slate-200 bg-white"),
					style: { paddingBottom: "max(1rem, env(safe-area-inset-bottom))" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("text-base font-bold", dark ? "text-white" : "text-slate-900"),
								children: "Choose a voice"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-400",
								children: "13 personality voices · CEO default · tap to preview"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setVoicePickerOpen(false);
									if (callModeRef.current && voiceOn && !ttsSpeakingRef.current) window.setTimeout(() => startVoice(), 300);
								},
								className: "rounded-full p-2 text-slate-400 hover:bg-white/10",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-8",
							style: {
								WebkitOverflowScrolling: "touch",
								maxHeight: "55vh"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2 sm:grid-cols-3",
								children: VOICE_CHARS.map((c) => {
									const active = voicePreset === c.id;
									const isActiveVoice = c.id === voicePreset;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setVoicePreset(c.id);
											try {
												localStorage.setItem(VOICE_KEY, c.id);
												localStorage.setItem("d4ai-voice-file", c.id);
											} catch {}
											setToast(`${c.emoji} ${c.name} — preview`);
											stopSpeaking();
											try {
												recognitionRef.current?.stop();
											} catch {}
											isAiSpeakingRef.current = true;
											speakText(c.sample, {
												preset: c.id,
												preview: true,
												onend: () => {
													isAiSpeakingRef.current = false;
													isAiSpeakingRefGlobal = false;
												}
											});
										},
										className: cn("flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-center transition active:scale-[0.98]", active && isActiveVoice ? "border-amber-400 bg-amber-500/20 ring-2 ring-amber-400/60" : active ? dark ? "border-cyan-400/60 bg-cyan-500/15 ring-1 ring-cyan-400/40" : "border-blue-400 bg-blue-50 ring-1 ring-blue-200" : isActiveVoice ? "border-amber-400/50 bg-amber-500/10" : dark ? "border-white/10 bg-white/5 hover:bg-white/10" : "border-slate-200 bg-slate-50 hover:bg-slate-100"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-cyan-500/30 via-blue-600/40 to-fuchsia-500/30 text-2xl ring-2 ring-cyan-300/30",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "d4ai-write-char",
													style: { animationDuration: "2.4s" },
													children: c.emoji
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: LOGO,
													alt: "",
													className: "absolute inset-0 h-full w-full rounded-full object-cover opacity-25"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cn("text-sm font-bold", dark ? "text-white" : "text-slate-900"),
												children: c.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-slate-400",
												children: c.title
											}),
											active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-semibold text-cyan-300",
												children: "Selected"
											}) : null
										]
									}, c.id);
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 pb-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setVoicePickerOpen(false),
								className: "w-full rounded-full bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] py-2.5 text-sm font-semibold text-white",
								children: "Done"
							})
						})
					]
				})]
			}) : null,
			attachOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-[85] flex items-end justify-center bg-black/50 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "absolute inset-0",
					onClick: () => setAttachOpen(false),
					"aria-label": "Close"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("relative z-10 w-full max-w-sm overflow-hidden rounded-2xl border shadow-xl", dark ? "border-cyan-500/20 bg-[#0c1a33]" : "border-slate-200 bg-white"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("px-4 py-3 text-sm font-semibold", dark ? "text-white" : "text-slate-900"),
							children: "Add to message"
						}),
						[
							{
								icon: Image$1,
								label: "Image / Gallery",
								action: () => imageFileRef.current?.click()
							},
							{
								icon: Camera,
								label: "Camera",
								action: () => cameraFileRef.current?.click()
							},
							{
								icon: FileText,
								label: "Document / File",
								action: () => fileRef.current?.click()
							},
							{
								icon: Music2,
								label: "Audio",
								action: () => audioFileRef.current?.click()
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: cn("flex w-full items-center gap-3 border-t px-4 py-3.5 text-left text-sm", dark ? "border-white/10 text-white hover:bg-white/5" : "border-slate-100 text-slate-800 hover:bg-slate-50"),
							onClick: () => {
								setAttachOpen(false);
								item.action();
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-5 w-5 text-cyan-400" }), item.label]
						}, item.label)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: cn("flex w-full items-center justify-center border-t px-4 py-3 text-sm font-medium", dark ? "border-white/10 text-slate-400" : "border-slate-100 text-slate-500"),
							onClick: () => setAttachOpen(false),
							children: "Cancel"
						})
					]
				})]
			}) : null,
			longPress ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-[80] flex items-end justify-center bg-black/50 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "absolute inset-0",
					onClick: () => setLongPress(null),
					"aria-label": "Close"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("relative z-10 w-full max-w-sm overflow-hidden rounded-2xl shadow-2xl", dark ? "bg-[#0c2244] ring-1 ring-cyan-400/20" : "bg-white ring-1 ring-slate-200"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-4 pt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("text-xs font-semibold uppercase tracking-wide", dark ? "text-slate-400" : "text-slate-500"),
							children: longPress.role === "user" ? "Your message" : "D4AI message"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLongPress(null),
							className: cn("p-1", dark ? "text-slate-400" : "text-slate-500"),
							"aria-label": "Close",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: cn("flex w-full items-center gap-3 px-4 py-3 text-left text-sm", dark ? "text-white hover:bg-white/5" : "text-slate-800 hover:bg-slate-50"),
							onClick: async () => {
								try {
									await navigator.clipboard.writeText(longPress.content);
									setToast("Copied");
								} catch {}
								setLongPress(null);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4 text-cyan-300" }), " Copy"]
						}), longPress.role === "user" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: cn("flex w-full items-center gap-3 px-4 py-3 text-left text-sm", dark ? "text-white hover:bg-white/5" : "text-slate-800 hover:bg-slate-50"),
								onClick: () => {
									setEditMsg(longPress);
									setEditText(longPress.content);
									setLongPress(null);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4 text-cyan-300" }), " Edit (your message)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: cn("flex w-full items-center gap-3 px-4 py-3 text-left text-sm", dark ? "text-white hover:bg-white/5" : "text-slate-800 hover:bg-slate-50"),
								onClick: () => {
									const content = longPress.content;
									setLongPress(null);
									sendWithText(content);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4 text-cyan-300" }), " Resend"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: cn("flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-rose-400", dark ? "hover:bg-white/5" : "hover:bg-slate-50"),
								onClick: () => {
									deleteMsg(longPress);
									setLongPress(null);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), " Delete"]
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: cn("flex w-full items-center gap-3 px-4 py-3 text-left text-sm", dark ? "text-white hover:bg-white/5" : "text-slate-800 hover:bg-slate-50"),
								onClick: () => {
									doSpeak(longPress.content, longPress.id);
									setLongPress(null);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4 text-cyan-300" }), " Speak (Text to Speech)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: cn("flex w-full items-center gap-3 px-4 py-3 text-left text-sm", dark ? "text-white hover:bg-white/5" : "text-slate-800 hover:bg-slate-50"),
								onClick: () => void shareMsg(longPress),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-4 w-4 text-cyan-300" }), " Share"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: cn("flex w-full items-center gap-3 px-4 py-3 text-left text-sm", dark ? "text-white hover:bg-white/5" : "text-slate-800 hover:bg-slate-50"),
								onClick: () => {
									setLongPress(null);
									setToast("Reported. Thank you.");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-4 w-4 text-cyan-300" }), " Report"]
							})
						] })]
					})]
				})]
			}) : null,
			editMsg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-[90] flex items-center justify-center bg-black/60 p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("w-full max-w-sm rounded-2xl p-4 shadow-2xl", dark ? "bg-[#0c2244] ring-1 ring-cyan-400/20" : "bg-white ring-1 ring-slate-200"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: cn("text-sm font-bold", dark ? "text-white" : "text-slate-900"),
							children: "Edit (your message)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: editText,
							onChange: (e) => setEditText(e.target.value),
							rows: 4,
							className: cn("mt-2 w-full rounded-xl border px-3 py-2 text-sm focus:outline-none", dark ? "border-white/15 bg-white/5 text-white" : "border-slate-200 bg-slate-50 text-slate-900")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: cn("flex-1 rounded-xl py-2 text-sm", dark ? "bg-white/10 text-white" : "bg-slate-100 text-slate-700"),
								onClick: () => setEditMsg(null),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "flex-1 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] py-2 text-sm font-semibold text-white",
								onClick: () => {
									const t = editText.trim();
									setEditMsg(null);
									if (t) sendWithText(t);
								},
								children: "Resend"
							})]
						})
					]
				})
			}) : null,
			toolsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-[85] flex items-center justify-center bg-black/60 p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("w-full max-w-sm rounded-2xl p-5 text-center shadow-2xl", dark ? "bg-[#0c2244] ring-1 ring-cyan-400/20" : "bg-white ring-1 ring-slate-200"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-cyan-500/15",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-6 w-6 text-cyan-300" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: cn("text-base font-bold", dark ? "text-white" : "text-slate-900"),
							children: "Tools & Integrations"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("mt-1 text-sm", dark ? "text-slate-400" : "text-slate-600"),
							children: "Connect GitHub, Lovable, Supabase, and MCP servers to supercharge D4AI."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: cn("flex-1 rounded-xl py-2 text-sm", dark ? "bg-white/10 text-white" : "bg-slate-100 text-slate-700"),
								onClick: () => setToolsOpen(false),
								children: "Close"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "flex-1 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] py-2 text-sm font-semibold text-white",
								onClick: () => {
									setToolsOpen(false);
									setConnectionsOpen(true);
								},
								children: "Connect"
							})]
						})
					]
				})
			}) : null,
			aboutOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-[85] flex items-center justify-center bg-black/60 p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("w-full max-w-sm rounded-2xl p-5 text-center shadow-2xl", dark ? "bg-[#0c2244] ring-1 ring-cyan-400/20" : "bg-white ring-1 ring-slate-200"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: LOGO,
							alt: "D4AI",
							className: "mx-auto h-20 w-20 rounded-full object-cover ring-2 ring-cyan-400/50"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 bg-gradient-to-r from-cyan-400 via-sky-400 to-fuchsia-500 bg-clip-text text-2xl font-extrabold text-transparent",
							children: "D4AI"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold tracking-[0.35em] text-slate-400",
							children: "D4TECH"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("mt-3 text-sm leading-relaxed", dark ? "text-slate-300" : "text-slate-600"),
							children: "D4AI is your all-round AI assistant — learning, research, coding, cybersecurity and more. D4AI by D4TECH — Creating solutions, innovating lives."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-cyan-300/80",
							children: "Creating Solutions. Innovating Lives."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-4 w-full rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] py-2 text-sm font-semibold text-white",
							onClick: () => setAboutOpen(false),
							children: "Got it"
						})
					]
				})
			}) : null,
			viewerImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-[200] flex flex-col bg-black/95",
				role: "dialog",
				"aria-modal": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 px-3 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setViewerImage(null),
								className: "rounded-full bg-white/10 px-3 py-1.5 text-sm text-white",
								children: "Close"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-white/60",
								children: "D4AI image"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-16" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-1 items-center justify-center overflow-auto px-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: viewerImage.url,
							alt: "Preview",
							className: "max-h-full max-w-full rounded-xl object-contain"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-2 border-t border-white/10 px-3 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-100 ring-1 ring-cyan-400/40",
								onClick: async () => {
									try {
										const a = document.createElement("a");
										a.href = viewerImage.url;
										a.download = `d4ai-${Date.now()}.png`;
										a.click();
										setToast("Saving image…");
									} catch {
										setToast("Could not save — long-press the image instead");
									}
								},
								children: "Save"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20",
								onClick: async () => {
									try {
										if (navigator.share) {
											const blob = await (await fetch(viewerImage.url)).blob();
											const file = new File([blob], "d4ai.png", { type: blob.type || "image/png" });
											await navigator.share({
												files: [file],
												title: "D4AI image"
											});
										} else {
											await navigator.clipboard.writeText(viewerImage.url);
											setToast("Image link copied");
										}
									} catch {
										setToast("Share cancelled");
									}
								},
								children: "Share"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20",
								onClick: () => {
									setInput((prev) => prev ? prev : "Edit this image: make it ");
									setViewerImage(null);
									setTab("chat");
									setToast("Describe the changes you want");
								},
								children: "Edit"
							})
						]
					})
				]
			}) : null,
			toast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute bottom-28 left-1/2 z-[95] -translate-x-1/2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("rounded-full px-4 py-2 text-xs font-semibold shadow-xl", dark ? "bg-[#0e2038] text-cyan-200 ring-1 ring-cyan-400/30" : "bg-slate-900 text-white"),
					children: toast
				})
			}) : null
		]
	});
}
export { D4AiPage as component };
