import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogArticleView } from "@/components/blog-article";
import { getBlogPost } from "@/components/blog-posts-data";

const base = "https://theoremteam.lovable.app";

export const Route = createFileRoute("/blog_/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Article Unavailable — Theorem Team" }, { name: "robots", content: "noindex" }] };
    const { post } = loaderData;
    const canonical = `${base}/blog/${post.slug}`;
    const image = `${base}${post.featuredImage.shareSrc}`;
    return {
      meta: [
        { title: post.seoTitle },
        { name: "description", content: post.description },
        { property: "og:title", content: post.seoTitle },
        { property: "og:description", content: post.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonical },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "article:published_time", content: post.publishDate },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.publishDate,
        author: { "@type": "Organization", name: post.author },
        image,
        mainEntityOfPage: canonical,
      }) }],
    };
  },
  component: BlogArticleRoute,
});

function BlogArticleRoute() {
  const { post } = Route.useLoaderData();
  return <BlogArticleView post={post} />;
}
