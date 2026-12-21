import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogArticleView } from "@/components/blog-article";
import { NotFoundPage } from "@/components/not-found-page";
import { getBlogPost } from "@/components/blog-posts-data";
import { blogModifiedDates } from "@/components/blog-seo-data";
import { createBlogPostingSchema, createSeoHead, FOUNDER_ID } from "@/lib/seo";

export const Route = createFileRoute("/blog_/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Article Unavailable — Theorem Team" }, { name: "robots", content: "noindex" }] };
    const { post } = loaderData;
    const path = `/blog/${post.slug}`;
    const image = { url: post.featuredImage.shareSrc, width: 1200, height: 630, alt: post.featuredImage.alt };
    const modifiedDate = blogModifiedDates[post.slug];
    const wordCount = post.bodyHtml
      .replace(/<[^>]*>/g, " ")
      .replace(/&[a-z#0-9]+;/gi, " ")
      .split(/\s+/)
      .filter(Boolean)
      .length;
    return createSeoHead({
      title: post.seoTitle,
      description: post.description,
      path,
      image,
      type: "article",
      publishedTime: post.publishDate,
      ...(modifiedDate ? { modifiedTime: modifiedDate } : {}),
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path }],
      schemas: [createBlogPostingSchema({
        title: post.title,
        description: post.description,
        path,
        image,
        author: post.author,
        ...(post.authorRole ? { authorId: FOUNDER_ID } : {}),
        publishedDate: post.publishDate,
        ...(modifiedDate ? { modifiedDate } : {}),
        section: post.section ?? post.category,
        tags: post.tags,
        wordCount,
      })],
    });
  },
  notFoundComponent: NotFoundPage,
  component: BlogArticleRoute,
});

function BlogArticleRoute() {
  const { post } = Route.useLoaderData();
  return <BlogArticleView post={post} />;
}
