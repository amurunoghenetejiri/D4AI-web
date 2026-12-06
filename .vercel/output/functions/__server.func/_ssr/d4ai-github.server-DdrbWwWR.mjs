import { t as createServerRpc } from "./createServerRpc-Dj9Euk3b.mjs";
import { i as createServerFn } from "./server-BtbbrrVP.mjs";
import { r as stringType, t as objectType } from "../_libs/zod.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-uaQV3tuQ.mjs";
// node_modules/.nitro/vite/services/ssr/assets/d4ai-github.server-DdrbWwWR.js
async function gh(path, token, init) {
	const res = await fetch(`https://api.github.com${path}`, {
		...init,
		headers: {
			Accept: "application/vnd.github+json",
			Authorization: `Bearer ${token}`,
			"X-GitHub-Api-Version": "2022-11-28",
			"Content-Type": "application/json",
			...init?.headers || {}
		}
	});
	const text = await res.text();
	let json = null;
	try {
		json = text ? JSON.parse(text) : null;
	} catch {
		json = { raw: text.slice(0, 500) };
	}
	if (!res.ok) return {
		ok: false,
		error: typeof json === "object" && json && "message" in json ? String(json.message) : text.slice(0, 300),
		status: res.status
	};
	return {
		ok: true,
		json,
		status: res.status
	};
}
var d4aiGithubVerify_createServerFn_handler = createServerRpc({
	id: "818d937c6cc10367cd909b2576e9504477b03558ef73f07cf2bb4775fba55acb",
	name: "d4aiGithubVerify",
	filename: "src/lib/d4ai-github.server.ts"
}, (opts) => d4aiGithubVerify.__executeServer(opts));
var d4aiGithubVerify = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((data) => objectType({ token: stringType().min(8).max(400) }).parse(data)).handler(d4aiGithubVerify_createServerFn_handler, async ({ data }) => {
	const r = await gh("/user", data.token);
	if (!r.ok) return {
		ok: false,
		error: r.error
	};
	const u = r.json;
	return {
		ok: true,
		login: u.login || "",
		name: u.name || ""
	};
});
export { d4aiGithubVerify_createServerFn_handler };
