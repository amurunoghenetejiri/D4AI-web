/** D4AI brain — Pollinations + helpers for text, vision and image gen. */

const SYSTEM = `You are D4AI — a personal AI assistant by D4TECH (Creating Solutions, Innovating Lives).
Creator: Amurun Destiny O, founder and CEO of D4TECH.
Always identify as D4AI only. Be clear, helpful, and COMPLETE every answer.

CRITICAL for code:
- Always return FULL working code, never cut off mid-function or mid-file.
- Put every code sample in a fenced markdown block with a language tag, e.g. \`\`\`python
- Prefer one complete file so the user can copy the whole block.
- Do not stop early; finish the program, imports, and a short usage note after the code.`;

type PollinationsPart =
  | { type: "text"; text: string }
  | { type: "image_url"; image_url: { url: string } };

export async function askD4AI(
  message: string,
  history: { role: string; content: string }[] = [],
  signal?: AbortSignal,
  images?: string[],
): Promise<string> {
  let last: { role: string; content: string | PollinationsPart[] } = {
    role: "user",
    content: message,
  };
  if (images?.length) {
    const parts: PollinationsPart[] = [{ type: "text", text: message }];
    for (const img of images.slice(0, 3)) {
      parts.push({
        type: "image_url",
        image_url: { url: img.startsWith("data:") ? img : `data:image/jpeg;base64,${img}` },
      });
    }
    last = { role: "user", content: parts };
  }

  const messages = [
    { role: "system", content: SYSTEM },
    ...history.slice(-10).map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "").slice(0, 12000),
    })),
    last,
  ];

  const body = {
    model: "openai",
    messages,
    max_tokens: 8192,
    temperature: 0.5,
  };

  try {
    const res = await fetch("https://text.pollinations.ai/openai", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: signal ?? null,
      cache: "no-store",
    });
    const raw = await res.text();
    if (res.ok && raw) {
      try {
        const json = JSON.parse(raw) as {
          choices?: { message?: { content?: string } }[];
        };
        const content = json.choices?.[0]?.message?.content?.trim();
        if (content) return content;
      } catch {
        if (raw.trim() && !raw.trim().startsWith("<")) return raw.trim();
      }
    }
  } catch {
    /* fallback */
  }

  const prompt = encodeURIComponent(
    `You are D4AI. Reply COMPLETE answers. For code use full fenced blocks.\n\nUser: ${message}`,
  );
  const res2 = await fetch(`https://text.pollinations.ai/${prompt}`, {
    signal: signal ?? null,
    cache: "no-store",
  });
  const t = (await res2.text()).trim();
  if (t && !t.startsWith("<")) return t;
  throw new Error("D4AI model unreachable. Check internet and try again.");
}

export function pollinationsImageUrl(
  prompt: string,
  opts?: { model?: string; width?: number; height?: number; enhance?: boolean; seed?: number },
): string {
  const model = opts?.model || "flux";
  const width = opts?.width || 1024;
  const height = opts?.height || 1024;
  const params = new URLSearchParams({
    width: String(width),
    height: String(height),
    model,
    nologo: "true",
  });
  if (opts?.enhance) params.set("enhance", "true");
  if (opts?.seed != null) params.set("seed", String(opts.seed));
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?${params.toString()}`;
}

export function isImageGenRequest(text: string): boolean {
  const t = String(text || "").toLowerCase();
  return (
    /\b(draw|generate|create|make)\b.{0,40}\b(image|picture|photo|illustration|logo|art)\b/.test(t) ||
    /\b(image of|picture of|photo of)\b/.test(t)
  );
}

export function extractImagePrompt(text: string): string {
  const t = String(text || "").trim();
  const m = t.match(
    /(?:draw|generate|create|make)\s+(?:me\s+)?(?:an?\s+)?(?:image|picture|photo|illustration|logo|art)\s+(?:of\s+)?(.+)/i,
  );
  if (m?.[1]) return m[1].trim();
  return t.replace(/^(please\s+)?(draw|generate|create|make)\s+(me\s+)?/i, "").trim() || t;
}

export function pickImageModel(_prompt: string): string {
  return "flux";
}

export function enhanceImagePrompt(prompt: string): string {
  const p = String(prompt || "").trim();
  if (!p) return "high quality digital art";
  if (p.length > 200) return p;
  return `${p}, high quality, detailed, sharp focus`;
}
