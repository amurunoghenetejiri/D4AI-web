/** D4AI brain — Pollinations "openai" model for text, reasoning and vision. */

const SYSTEM = `You are D4AI — a personal AI assistant by D4TECH (Creating Solutions, Innovating Lives).
Creator: Amurun Destiny O, founder and CEO of D4TECH.
Always identify as D4AI only. Be clear, helpful, and COMPLETE every answer.

CRITICAL for code:
- Always return FULL working code, never cut off mid-function or mid-file.
- Put every code sample in a fenced markdown block with a language tag, e.g. \`\`\`python
- Prefer one complete file (or clear multi-file sections) so the user can copy the whole block.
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
          choices?: { message?: { content?: string }; finish_reason?: string }[];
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

  // Stream fallback for longer answers (coding)
  try {
    const res = await fetch("https://text.pollinations.ai/openai", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "text/event-stream" },
      body: JSON.stringify({ ...body, stream: true }),
      signal: signal ?? null,
      cache: "no-store",
    });
    if (res.ok && res.body) {
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let out = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;
          const payload = trimmed.slice(5).trim();
          if (!payload || payload === "[DONE]") continue;
          try {
            const j = JSON.parse(payload) as {
              choices?: { delta?: { content?: string }; message?: { content?: string } }[];
            };
            out += j.choices?.[0]?.delta?.content || j.choices?.[0]?.message?.content || "";
          } catch {
            /* skip */
          }
        }
      }
      if (out.trim()) return out.trim();
    }
  } catch {
    /* ignore */
  }

  const prompt = encodeURIComponent(
    `You are D4AI. Reply with COMPLETE answers. For code use full fenced blocks.\n\nUser: ${message}`,
  );
  const res2 = await fetch(`https://text.pollinations.ai/${prompt}`, {
    signal: signal ?? null,
    cache: "no-store",
  });
  const t = (await res2.text()).trim();
  if (t && !t.startsWith("<")) return t;
  throw new Error("D4AI model unreachable. Check internet and try again.");
}
