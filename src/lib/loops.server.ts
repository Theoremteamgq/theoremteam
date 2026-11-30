// Server-only Loops client for the Conversion Crusaders newsletter. Resend stays separate.
const GATEWAY_URL = "https://connector-gateway.lovable.dev/loops";
export const NEWSLETTER_LIST_NAME = "Conversion Crusaders";
export type NewsletterSource = "blog-hero" | "blog-section" | "footer";

async function loops(path: string, init: { method?: string; body?: unknown; query?: Record<string, string> } = {}) {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const loopsKey = process.env["LOOPS_API_KEY"];
  if (!lovableKey || !loopsKey) throw new Error("Loops is not configured");
  const url = new URL(`${GATEWAY_URL}${path}`);
  for (const [k, v] of Object.entries(init.query ?? {})) url.searchParams.set(k, v);
  const res = await fetch(url, {
    method: init.method ?? "GET",
    headers: { Authorization: `Bearer ${lovableKey}`, "X-Connection-Api-Key": loopsKey, "Content-Type": "application/json" },
    body: init.body === undefined ? null : JSON.stringify(init.body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Loops ${path} failed [${res.status}]: ${text}`);
  return text ? JSON.parse(text) : null;
}

let cachedListId: string | null = null;
async function listId() {
  if (cachedListId) return cachedListId;
  const lists = (await loops("/lists")) as { id: string; name: string }[];
  const match = lists.find((l) => l.name.trim().toLowerCase() === NEWSLETTER_LIST_NAME.toLowerCase());
  if (!match) throw new Error(`Loops mailing list "${NEWSLETTER_LIST_NAME}" not found`);
  cachedListId = match.id;
  return match.id;
}

/** Upserts the contact (never duplicates), joins the list, keeps the first source and an existing unsubscribe. */
export async function subscribeToConversionCrusaders(email: string, source: NewsletterSource) {
  const id = await listId();
  const found = (await loops("/contacts/find", { query: { email } })) as { subscribed?: boolean; newsletterSource?: string }[];
  const existing = found[0];
  const body: Record<string, unknown> = { email, mailingLists: { [id]: true }, newsletterLastSource: source };
  if (!existing) { body["subscribed"] = true; body["newsletterSource"] = source; body["source"] = "website newsletter"; }
  else if (!existing.newsletterSource) body["newsletterSource"] = source;
  await loops("/contacts/update", { method: "PUT", body });
}
