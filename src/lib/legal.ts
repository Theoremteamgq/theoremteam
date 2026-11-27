export type LegalBlock =
  | { type: "p"; text: string; strong?: boolean }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };
export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };

const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Parses the owner-supplied legal markdown (## sections, ### subheads, - lists, **bold** lines). */
export function parseLegal(md: string): LegalSection[] {
  const sections: LegalSection[] = [];
  let list: string[] | null = null;
  for (const raw of md.split("\n")) {
    const line = raw.trim();
    const cur = sections[sections.length - 1];
    if (!line.startsWith("- ")) list = null;
    if (!line) continue;
    if (line.startsWith("## ")) {
      const title = line.slice(3);
      sections.push({ id: slug(title), title, blocks: [] });
    } else if (!cur) continue;
    else if (line.startsWith("### ")) cur.blocks.push({ type: "h3", text: line.slice(4) });
    else if (line.startsWith("- ")) {
      if (!list) { list = []; cur.blocks.push({ type: "ul", items: list }); }
      list.push(line.slice(2));
    } else if (/^\*\*.*\*\*$/.test(line)) cur.blocks.push({ type: "p", text: line.slice(2, -2), strong: true });
    else cur.blocks.push({ type: "p", text: line });
  }
  return sections;
}
