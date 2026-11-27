import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { awardBadges } from "@/components/award-badges";
import { ShopifyPartnerBadge } from "@/components/shopify-partner-badge";
import logo from "@/assets/theorem-team-logo.png.asset.json";

type FooterItem = { label: string; anchor?: string; page?: "/case-studies"; enquiry?: boolean };
const groups: { heading: string; items: FooterItem[] }[] = [
  { heading: "SERVICES", items: [
    { label: "Shopify Build", anchor: "services-heading" },
    { label: "Landing Pages", anchor: "services-heading" },
    { label: "AI Ecom", anchor: "services-heading" },
    { label: "Retention", anchor: "services-heading" },
    { label: "CRO", anchor: "services-heading" },
    { label: "Pre-Built Store" },
  ] },
  { heading: "COMPANY", items: [
    { label: "About", anchor: "about-theorem" },
    { label: "Awards", anchor: "recognition-heading" },
    { label: "Contact", enquiry: true },
    { label: "FAQ", anchor: "faq" },
  ] },
  { heading: "RESOURCES", items: [
    { label: "Blog" }, { label: "Case Studies", page: "/case-studies" },
    { label: "ROI Calculator" }, { label: "Partner", anchor: "hero-heading" },
    { label: "Find & Review Us", anchor: "reviews-heading" },
  ] },
  { heading: "LEGAL", items: [
    { label: "Terms & Conditions" }, { label: "Privacy Policy" }, { label: "Refund Policy" },
  ] },
];

export function SiteFooter() {
  const [unavailable, setUnavailable] = useState<string | null>(null);
  function footerLink(item: FooterItem) {
    if (item.page) return <Link className="footer-link" to={item.page}>{item.label}</Link>;
    if (item.anchor) return <a className="footer-link" href={`#${item.anchor}`}>{item.label}</a>;
    if (item.enquiry) return <DialogTrigger asChild><Button className="footer-link" variant="link">{item.label}</Button></DialogTrigger>;
    return <Button className="footer-link" variant="link" onClick={() => setUnavailable(item.label)}>{item.label}</Button>;
  }
  return (
    <>
      <footer className="site-footer" aria-label="Theorem Team footer">
        <div className="footer-grid">
          <div className="footer-newsletter">
            <h2>CONVERSION CRUSADER</h2>
            <p>Weekly ecommerce insights, Shopify strategies, CRO tactics, and practical ideas to help you build a better-performing store.</p>
            <div className="footer-signup" aria-label="Newsletter signup">
              <label className="sr-only" htmlFor="newsletter-email">Enter your email</label>
              <input id="newsletter-email" type="email" placeholder="Enter your email" autoComplete="email" disabled aria-describedby="newsletter-status" />
              <Button variant="project" disabled>SUBSCRIBE <ArrowRight aria-hidden="true" /></Button>
              <small id="newsletter-status">Subscriptions opening soon.</small>
            </div>
            <div className="footer-socials" aria-label="Social profiles">
              {[
                { name: "Instagram", icon: Instagram }, { name: "Facebook", icon: Facebook },
                { name: "YouTube", icon: Youtube }, { name: "LinkedIn", icon: Linkedin },
              ].map(({ name, icon: Icon }) => (
                <span key={name} title={`${name} profile coming soon`}><Button variant="outline" size="icon" disabled aria-label={name}><Icon aria-hidden="true" /></Button></span>
              ))}
              <span title="X profile coming soon" className="footer-social-x"><Button variant="outline" size="icon" disabled aria-label="X"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22H17l-4.9-7.4L5.6 22H2.4l8.2-9.5L.8 2h6.4l4.5 6.8L18.9 2Zm-1.1 18h1.7L6.2 4H4.4l13.4 16Z" fill="currentColor" /></svg></Button></span>
            </div>
          </div>
          <div className="footer-right">
            <nav className="footer-navigation" aria-label="Footer navigation">
              {groups.map(group => <div className="footer-group" key={group.heading}><h3>{group.heading}</h3><ul>{group.items.map(item => <li key={item.label}>{footerLink(item)}</li>)}</ul></div>)}
            </nav>
            <div className="footer-recognition">
              <h3>RECOGNITION &amp; PARTNERS</h3>
              <ShopifyPartnerBadge />
              <div className="footer-awards">{awardBadges.map(award => <img key={award.id} src={award.imageUrl} alt={award.name} title={award.name} width={award.width} height={award.height} loading="lazy" />)}</div>
            </div>
          </div>
          <div className="footer-company"><img src={logo.url} alt="Theorem Team" width={379} height={128} /><p>THEOREM TEAM LTD</p></div>
        </div>
        <div className="footer-legal-bar">
          <p>© 2026 Theorem Team. All rights reserved.</p>
          <nav aria-label="Footer legal links">{footerLink({ label: "Privacy" })}<span aria-hidden="true">·</span>{footerLink({ label: "Terms" })}<span aria-hidden="true">·</span>{footerLink({ label: "Refund Policy" })}</nav>
        </div>
      </footer>
      <Dialog open={unavailable !== null} onOpenChange={open => { if (!open) setUnavailable(null); }}>
        <DialogContent><DialogTitle>{unavailable}</DialogTitle><DialogDescription>This page is coming soon.</DialogDescription></DialogContent>
      </Dialog>
    </>
  );
}