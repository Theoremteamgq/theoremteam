import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, Linkedin, Youtube, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ShopifyPartnerBadge } from "@/components/shopify-partner-badge";
import logo from "@/assets/theorem-team-logo.png.asset.json";
import conversionCrusaderLogo from "@/assets/conversion-crusader-by-theorem-team.png.asset.json";
import lovablePartner from "@/assets/lovable-partner-mono.svg.asset.json";
import klaviyoPartner from "@/assets/klaviyo-partner-mono.png.asset.json";
import { socialProfiles } from "@/components/social-profiles-data";

type FooterItem = { label: string; anchor?: string; page?: "/case-studies" | "/blog" | "/about" | "/terms-and-conditions" | "/privacy-policy" | "/refund-policy" | "/contact" | "/faq" | "/roi-calculator" | "/partners" | "/find-review-us" | "/awards" | "/pre-built-store" | "/shopify-build" | "/landing-pages" | "/ai-ecom" | "/services/retention" | "/services/cro"; enquiry?: boolean };
export const groups: { heading: string; items: FooterItem[] }[] = [
  { heading: "SERVICES", items: [
    { label: "Shopify Build", page: "/shopify-build" },
    { label: "Landing Pages", page: "/landing-pages" },
    { label: "AI Ecom", page: "/ai-ecom" },
    { label: "Retention", page: "/services/retention" },
    { label: "CRO", page: "/services/cro" },
    { label: "Pre-Built Store", page: "/pre-built-store" },
  ] },
  { heading: "COMPANY", items: [
    { label: "About", page: "/about" },
    { label: "Awards", page: "/awards" },
    { label: "Contact", page: "/contact" },
    { label: "FAQ", page: "/faq" },
  ] },
  { heading: "RESOURCES", items: [
    { label: "Blog", page: "/blog" }, { label: "Case Studies", page: "/case-studies" },
    { label: "ROI Calculator", page: "/roi-calculator" }, { label: "Partner", page: "/partners" },
    { label: "Find & Review Us", page: "/find-review-us" },
  ] },
  { heading: "LEGAL", items: [
    { label: "Terms & Conditions", page: "/terms-and-conditions" }, { label: "Privacy Policy", page: "/privacy-policy" }, { label: "Refund Policy", page: "/refund-policy" },
  ] },
];

const socials: { name: string; icon: LucideIcon; href: string | null }[] = [
  { name: "Instagram", icon: Instagram, href: socialProfiles.Instagram },
  { name: "YouTube", icon: Youtube, href: socialProfiles.YouTube },
  { name: "LinkedIn", icon: Linkedin, href: socialProfiles.LinkedIn },
];

export function SiteFooter() {
  const [unavailable, setUnavailable] = useState<string | null>(null);
  function footerLink(item: FooterItem) {
    if (item.page) return <Link className="footer-link" to={item.page}>{item.label}</Link>;
    if (item.anchor) return <a className="footer-link" href={`/#${item.anchor}`}>{item.label}</a>;
    if (item.enquiry) return <DialogTrigger asChild><Button className="footer-link" variant="link">{item.label}</Button></DialogTrigger>;
    return <Button className="footer-link" variant="link" onClick={() => setUnavailable(item.label)}>{item.label}</Button>;
  }
  return (
    <>
      <footer className="site-footer" aria-label="Theorem Team footer">
        <div className="footer-grid">
          <div className="footer-newsletter">
            <h2><img className="footer-newsletter-logo" src={conversionCrusaderLogo.url} alt="Conversion Crusader by Theorem Team" width={318} height={290} /></h2>
            <p>Weekly ecommerce insights, Shopify strategies, CRO tactics, and practical ideas to help you build a better-performing store.</p>
            <div className="footer-signup" aria-label="Newsletter signup">
              <label className="sr-only" htmlFor="newsletter-email">Enter your email</label>
              <input id="newsletter-email" type="email" placeholder="Enter your email" autoComplete="email" disabled aria-describedby="newsletter-status" />
              <Button variant="project" disabled>SUBSCRIBE <ArrowRight aria-hidden="true" /></Button>
              <small id="newsletter-status">Subscriptions opening soon.</small>
            </div>
            <div className="footer-socials" aria-label="Social profiles">
              {socials.map(({ name, icon: Icon, href }) => (
                <span key={name} title={href ? name : `${name} profile coming soon`}>{href ? <Button asChild variant="outline" size="icon"><a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon aria-hidden="true" /></a></Button> : <Button variant="outline" size="icon" disabled aria-label={name}><Icon aria-hidden="true" /></Button>}</span>
              ))}
              <span title="X" className="footer-social-x"><Button asChild variant="outline" size="icon"><a href={socialProfiles.X} target="_blank" rel="noopener noreferrer" aria-label="X"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22H17l-4.9-7.4L5.6 22H2.4l8.2-9.5L.8 2h6.4l4.5 6.8L18.9 2Zm-1.1 18h1.7L6.2 4H4.4l13.4 16Z" fill="currentColor" /></svg></a></Button></span>
            </div>
          </div>
          <div className="footer-right">
            <nav className="footer-navigation" aria-label="Footer navigation">
              {groups.map(group => <div className="footer-group" key={group.heading}><h3>{group.heading}</h3><ul>{group.items.map(item => <li key={item.label}>{footerLink(item)}</li>)}</ul></div>)}
            </nav>
            <div className="footer-recognition">
              <h3>OFFICIAL PARTNER</h3>
              <ShopifyPartnerBadge />
              <div className="footer-partner-logos">
                <img src={lovablePartner.url} alt="Lovable Certified Partner 2026" width={522} height={176} />
                <img src={klaviyoPartner.url} alt="Klaviyo Partner" width={894} height={376} />
              </div>
            </div>
          </div>
          <div className="footer-company"><img src={logo.url} alt="Theorem Team" width={379} height={128} /><div className="footer-company-id"><p>THEOREM TEAM LTD</p><p>RC - 8227250</p></div></div>
        </div>
        <div className="footer-legal-bar">
          <p>© 2026 Theorem Team. All rights reserved.</p>
        </div>
      </footer>
      <Dialog open={unavailable !== null} onOpenChange={open => { if (!open) setUnavailable(null); }}>
        <DialogContent><DialogTitle>{unavailable}</DialogTitle><DialogDescription>This page is coming soon.</DialogDescription></DialogContent>
      </Dialog>
    </>
  );
}