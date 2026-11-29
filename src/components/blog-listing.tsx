import { ChevronDown } from "lucide-react";
import { blogFilters, filterBlogPosts } from "./blog-posts-data";
import { BlogCard } from "./blog-card";

export function BlogListing({ topic, onTopic }: { topic: string; onTopic: (id: string) => void }) {
  const posts = filterBlogPosts(topic);
  const active = blogFilters.some((filter) => filter.id === topic) ? topic : "all";
  return <section className="blog-listing" aria-labelledby="blog-listing-title">
    <h2 id="blog-listing-title" className="sr-only">All articles</h2>
    <label className="blog-filter-select">
      <span className="sr-only">Filter articles by topic</span>
      <select value={active} onChange={(event) => onTopic(event.target.value)}>
        {blogFilters.map((filter) => <option key={filter.id} value={filter.id}>{filter.label} ({filterBlogPosts(filter.id).length})</option>)}
      </select>
      <ChevronDown size={18} aria-hidden="true" />
    </label>
    <div className="blog-filters" role="group" aria-label="Filter articles by topic">
      {blogFilters.map((filter) => <button key={filter.id} type="button" className="blog-filter" aria-pressed={active === filter.id} onClick={() => onTopic(filter.id)}>{filter.label}<span className="blog-filter-count">{filterBlogPosts(filter.id).length}</span></button>)}
    </div>
    <ul className="blog-grid">{posts.map((post) => <li key={post.slug}><BlogCard post={post} /></li>)}</ul>
  </section>;
}
