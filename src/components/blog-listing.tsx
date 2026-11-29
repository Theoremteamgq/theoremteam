import { ArrowRight, ChevronDown, AppWindow, Globe2, KeyRound, LineChart, Map, MapPin, Search, Store, Trophy, Truck, Video } from "lucide-react";
import { blogFilters, filterBlogPosts, type BlogPost, type BlogTopicIcon } from "./blog-posts-data";

const icons: Record<BlogTopicIcon, typeof Store> = { store: Store, truck: Truck, search: Search, pin: MapPin, key: KeyRound, apps: AppWindow, video: Video, globe: Globe2, chart: LineChart, trophy: Trophy, map: Map };

function Visual({ visual }: { visual: BlogPost["visual"] }) {
  if (visual.kind === "logos") return <div className="blog-card-visual">{visual.logos.map((l, i) => <span key={l.alt} className="blog-card-logos">{i > 0 && <span className="blog-card-x" aria-hidden="true">×</span>}<img src={l.src} alt={l.alt} loading="lazy" /></span>)}</div>;
  if (visual.kind === "award") return <div className="blog-card-visual">{visual.badges.map(b => <img key={b.alt} className="blog-card-badge" src={b.src} alt={b.alt} loading="lazy" />)}</div>;
  return <div className="blog-card-visual blog-card-topic" aria-hidden="true">
    <div className="blog-card-icons">{visual.icons.map((k, i) => { const I = icons[k]; return <span key={k + i} className="blog-card-icon"><I size={30} strokeWidth={1.6} /></span>; })}{visual.logo && <><span className="blog-card-x">×</span><img src={visual.logo.src} alt="" loading="lazy" /></>}</div>
    <span className="blog-card-topic-label">{visual.label}</span>
  </div>;
}

export function BlogListing({ topic, onTopic }: { topic: string; onTopic: (id: string) => void }) {
  const posts = filterBlogPosts(topic);
  const active = blogFilters.some(f => f.id === topic) ? topic : "all";
  return <section className="blog-listing" aria-labelledby="blog-listing-title">
    <h2 id="blog-listing-title" className="sr-only">All articles</h2>
    <label className="blog-filter-select">
      <span className="sr-only">Filter articles by topic</span>
      <select value={active} onChange={e => onTopic(e.target.value)}>
        {blogFilters.map(f => <option key={f.id} value={f.id}>{f.label} ({filterBlogPosts(f.id).length})</option>)}
      </select>
      <ChevronDown size={18} aria-hidden="true" />
    </label>
    <div className="blog-filters" role="group" aria-label="Filter articles by topic">
      {blogFilters.map(f => <button key={f.id} type="button" className="blog-filter" aria-pressed={active === f.id} onClick={() => onTopic(f.id)}>{f.label}<span className="blog-filter-count">{filterBlogPosts(f.id).length}</span></button>)}
    </div>
    <ul className="blog-grid">{posts.map(p => <li key={p.href}>
      <a className="blog-card" href={p.href}>
        <Visual visual={p.visual} />
        <div className="blog-card-body">
          <span className="blog-card-pill">{p.category}</span>
          <h3>{p.title}</h3>
          <p>{p.hint}</p>
          <span className="blog-card-cta">READ ARTICLE <ArrowRight size={16} aria-hidden="true" /></span>
        </div>
      </a>
    </li>)}</ul>
  </section>;
}
