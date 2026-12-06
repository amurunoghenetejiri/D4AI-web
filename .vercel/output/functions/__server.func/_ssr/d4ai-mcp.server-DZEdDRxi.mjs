import { t as createServerRpc } from "./createServerRpc-Dj9Euk3b.mjs";
import { i as createServerFn } from "./server-BtbbrrVP.mjs";
import { i as unknownType, n as recordType, r as stringType, t as objectType } from "../_libs/zod.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-uaQV3tuQ.mjs";
// node_modules/.nitro/vite/services/ssr/assets/d4ai-mcp.server-DZEdDRxi.js
var OWNER_EMAILS = () => (process.env.D4AI_OWNER_EMAILS || "amurundestiny@gmail.com").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
function assertOwner(email) {
	const e = String(email || "").trim().toLowerCase();
	if (!e || !OWNER_EMAILS().includes(e)) throw new Error("Forbidden: only the D4AI owner can manage MCP servers.");
}
var serverConfigSchema = objectType({
	url: stringType().url().max(2e3),
	name: stringType().min(1).max(120).optional(),
	authToken: stringType().max(4e3).optional(),
	headers: recordType(stringType(), stringType()).optional()
});
async function mcpPost(url, body, authToken, extraHeaders) {
	const headers = {
		"Content-Type": "application/json",
		Accept: "application/json, text/event-stream",
		...extraHeaders || {}
	};
	if (authToken?.trim()) headers.Authorization = authToken.startsWith("Bearer ") ? authToken.trim() : `Bearer ${authToken.trim()}`;
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), 45e3);
	try {
		const res = await fetch(url, {
			method: "POST",
			headers,
			body: JSON.stringify(body),
			signal: controller.signal
		});
		const raw = await res.text();
		if (!res.ok) return {
			ok: false,
			error: `MCP HTTP ${res.status}: ${raw.slice(0, 300) || res.statusText}`
		};
		let jsonText = raw.trim();
		if (jsonText.includes("data:")) {
			const lines = jsonText.split("\n").filter((l) => l.startsWith("data:"));
			jsonText = lines[lines.length - 1]?.replace(/^data:\s*/, "") || jsonText;
		}
		try {
			const data = JSON.parse(jsonText);
			if (data.error) return {
				ok: false,
				error: data.error.message || JSON.stringify(data.error)
			};
			return {
				ok: true,
				data,
				raw
			};
		} catch {
			return {
				ok: false,
				error: `Invalid MCP response: ${raw.slice(0, 200)}`
			};
		}
	} catch (e) {
		return {
			ok: false,
			error: e instanceof Error ? e.name === "AbortError" ? "MCP server timed out" : e.message : "MCP request failed"
		};
	} finally {
		clearTimeout(timer);
	}
}
/** Test MCP HTTP endpoint: initialize + tools/list */
var d4aiMcpTest_createServerFn_handler = createServerRpc({
	id: "fa872835db029c97eb0e78c2f115539056df563f6ed03e8e508160249d6c5fbc",
	name: "d4aiMcpTest",
	filename: "src/lib/d4ai-mcp.server.ts"
}, (opts) => d4aiMcpTest.__executeServer(opts));
var d4aiMcpTest = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((data) => serverConfigSchema.parse(data)).handler(d4aiMcpTest_createServerFn_handler, async ({ data, context }) => {
	assertOwner(context.userEmail);
	const init = await mcpPost(data.url, {
		jsonrpc: "2.0",
		id: 1,
		method: "initialize",
		params: {
			protocolVersion: "2024-11-05",
			capabilities: {},
			clientInfo: {
				name: "d4exam-d4ai",
				version: "1.0.0"
			}
		}
	}, data.authToken, data.headers);
	if (!init.ok) return {
		ok: false,
		error: init.error,
		tools: []
	};
	await mcpPost(data.url, {
		jsonrpc: "2.0",
		method: "notifications/initialized",
		params: {}
	}, data.authToken, data.headers).catch(() => void 0);
	const listed = await mcpPost(data.url, {
		jsonrpc: "2.0",
		id: 2,
		method: "tools/list",
		params: {}
	}, data.authToken, data.headers);
	if (!listed.ok) return {
		ok: true,
		warning: listed.error,
		serverInfo: init.data.result?.serverInfo ?? null,
		tools: []
	};
	const tools = (listed.data.result?.tools || []).map((t) => ({
		name: t.name,
		description: t.description
	}));
	return {
		ok: true,
		serverInfo: init.data.result?.serverInfo ?? null,
		tools
	};
});
var d4aiMcpCallTool_createServerFn_handler = createServerRpc({
	id: "dbf5e66cd8d89ea6ad3dc7bb257812090b12dfe780dad0211cd2843c222b2825",
	name: "d4aiMcpCallTool",
	filename: "src/lib/d4ai-mcp.server.ts"
}, (opts) => d4aiMcpCallTool.__executeServer(opts));
var d4aiMcpCallTool = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((data) => objectType({
	url: stringType().url().max(2e3),
	authToken: stringType().max(4e3).optional(),
	headers: recordType(stringType(), stringType()).optional(),
	toolName: stringType().min(1).max(200),
	arguments: recordType(stringType(), unknownType()).optional()
}).parse(data)).handler(d4aiMcpCallTool_createServerFn_handler, async ({ data, context }) => {
	assertOwner(context.userEmail);
	await mcpPost(data.url, {
		jsonrpc: "2.0",
		id: 1,
		method: "initialize",
		params: {
			protocolVersion: "2024-11-05",
			capabilities: {},
			clientInfo: {
				name: "d4exam-d4ai",
				version: "1.0.0"
			}
		}
	}, data.authToken, data.headers);
	const called = await mcpPost(data.url, {
		jsonrpc: "2.0",
		id: 3,
		method: "tools/call",
		params: {
			name: data.toolName,
			arguments: data.arguments || {}
		}
	}, data.authToken, data.headers);
	if (!called.ok) return {
		ok: false,
		error: called.error
	};
	return {
		ok: true,
		result: called.data.result
	};
});
export { d4aiMcpCallTool_createServerFn_handler, d4aiMcpTest_createServerFn_handler };
