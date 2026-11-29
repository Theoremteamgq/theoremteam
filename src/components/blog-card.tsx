import { Link } from "@tanstack/react-router";
import { ArrowRight, AppWindow, Globe2, KeyRound, LineChart, Map, MapPin, Search, Store, Trophy, Truck, Video } from "lucide-react";
import type { BlogPost, BlogTopicIcon, BlogVisual } from "./blog-posts-data";
import { imageDimensions } from "@/lib/image-dimensions";

const icons: Record<BlogTopicIcon, typeof Store> = { store: Store, truck: Truck, search: Search, pin: MapPin, key: KeyRound, apps: AppWindow, video: Video, globe: Globe2, chart: LineChart, trophy: Trophy, map: Map };

function Visual({ visual }: { visual: BlogVisual }) {
  if (visual.kind === "logos") return <div className="blog-card-visual">{visual.logos.map((logo, index) => <span key={logo.alt} className="blog-card-logos">{index > 0 && <span className="blog-card-x" aria-hidden="true">×</span>}<img src={logo.src} alt={logo.alt} {...imageDimensions(logo.src)} loading="lazy" decoding="async" /></span>)}</div>;
  if (visual.kind === "award") return <div className="blog-card-visual">{visual.badges.map((badge) => <img key={badge.alt} className="blog-card-badge" src={badge.src} alt={badge.alt} {...imageDimensions(badge.src)} loading="lazy" decoding="async" />)}</div>;
  return <div className="blog-card-visual blog-card-topic" aria-hidden="true">
    <div className="blog-card-icons">{visual.icons.map((key, index) => { const Icon = icons[key]; return <span key={key + index} className="blog-card-icon"><Icon size={30} strokeWidth={1.6} /></span>; })}{visual.logo && <><span className="blog-card-x">×</span><img src={visual.logo.src} alt="" {...imageDimensions(visual.logo.src)} loading="lazy" decoding="async" /></>}</div>
    <span className="blog-card-topic-label">{visual.label}</span>
  </div>;
}

export function BlogCard({ post }: { post: BlogPost }) {
  return <Link className="blog-card" to="/blog/$slug" params={{ slug: post.slug }}>
    <Visual visual={post.visual} />
    <div className="blog-card-body">
      <span className="blog-card-pill">{post.category}</span>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
      <span className="blog-card-cta">READ ARTICLE <ArrowRight size={16} aria-hidden="true" /></span>
    </div>
  </Link>;
}
