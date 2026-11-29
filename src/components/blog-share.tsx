import { useState } from "react";
import { Check, Copy, Linkedin } from "lucide-react";

const XMark = () => <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16"><path fill="currentColor" d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" /></svg>;

export function BlogShare({ title, canonical }: { title: string; canonical: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(canonical);
      setCopied(true); setFailed(false);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setFailed(true);
    }
  }
  return <div className="blog-share" aria-label="Share this article">
    <span>SHARE THIS ARTICLE</span>
    <div>
      <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(canonical)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X"><XMark /> X</a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonical)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn"><Linkedin aria-hidden="true" /> LinkedIn</a>
      <button type="button" onClick={copyLink}>{copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />} {copied ? "COPIED" : "COPY LINK"}</button>
    </div>
    <span className="sr-only" role="status">{failed ? "Could not copy the link. Please copy it from your browser address bar." : copied ? "Article link copied." : ""}</span>
  </div>;
}
