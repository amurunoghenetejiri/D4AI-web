import { o as __toESM } from "../_runtime.mjs";
// node_modules/.nitro/vite/services/ssr/assets/material-ocr-gE3kyabp.js
async function runImageOcr(source, onProgress) {
	const { createWorker } = await import("../_libs/tesseract.js.mjs").then((m) => /* @__PURE__ */ __toESM(m.default));
	const worker = await createWorker("eng", 1, { logger: (m) => {
		if (!onProgress) return;
		const progress = typeof m.progress === "number" ? m.progress : 0;
		onProgress({
			status: String(m.status || "processing"),
			progress
		});
	} });
	try {
		return ((await worker.recognize(source)).data?.text || "").replace(/\r\n/g, "\n").trim();
	} finally {
		await worker.terminate().catch(() => void 0);
	}
}
export { runImageOcr };
