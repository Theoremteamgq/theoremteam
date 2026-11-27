import vivianPhoto from "@/assets/review-vivian-rodvik.png.asset.json";
import fabioPhoto from "@/assets/review-fabio-gaich.png.asset.json";
import barryPhoto from "@/assets/review-barry-joyce.png.asset.json";
import jamesPhoto from "@/assets/review-james-rodgers.png.asset.json";
import markPhoto from "@/assets/review-mark-carroll.png.asset.json";
import angelaPhoto from "@/assets/review-angela.png.asset.json";
import janePhoto from "@/assets/review-jane-oneill.png.asset.json";
import oloyedePhoto from "@/assets/review-oloyede-abdullah.png.asset.json";
import oliviaPhoto from "@/assets/review-olivia.png.asset.json";
import basmaayyasPhoto from "@/assets/review-basmaayyas.png.asset.json";
import adesewaPhoto from "@/assets/review-adesewa.png.asset.json";

export type ClientReview = { quote: string; name: string; role?: string; photo?: string };

// Owner-supplied testimonials: keep wording exactly as given.
export const clientReviews: ClientReview[] = [
  { quote: "Great job! Your work was exceptional and exceeded my expectations. I appreciate your attention to detail and your timely delivery of the project.", name: "Vivian Rodvik", role: "Shopify Store Owner", photo: vivianPhoto.url },
  { quote: "Excellent professional, we are starting a journey of collaboration aimed at making my eshop profitable for now everything ok", name: "Fabio Gaich", role: "Shopify Store Owner", photo: fabioPhoto.url },
  { quote: "Theorem Team boosted our ecommerce sales by 30% in just months! Responsive, knowledgeable, and goal-driven. Highly recommend!", name: "Barry Joyce", role: "Author", photo: barryPhoto.url },
  { quote: "Great work very very knowledgeable and very responsive in fulfilling All the needs that I needed. I really really appreciate it. Thank you.", name: "James Rodgers", role: "JJR Enteprise", photo: jamesPhoto.url },
  { quote: "Theorem Team saved the day! Innovative strategies, significant traffic & conversion growth. Truly experts in ecommerce marketing!", name: "Mark Carroll", role: "Shopify Store Owner", photo: markPhoto.url },
  { quote: "Absolutely thrilled with the app. An app on Apple & Google that links to my store. Quality and more. I recommend this company 100%", name: "Jane O’Neill", photo: janePhoto.url },
  { quote: "I was struggling with setting up automation emails for my company. I received a message from the Theorem Team offering help. They have been so good, they set out the scope of work and carried it out in a clear way and timely manner. They communicated with me through the whole process. I found the person I worked with to be quick and diligent in his work. I would highly recommend this team for any website work you need.", name: "Angela", photo: angelaPhoto.url },
  { quote: "I was finding a conversion rate optimization for me and my partner brand and fortunately for me, I find Theorem Team, they handle everything from Page development to A/B testing and It was a great experience with Remilekun and his team", name: "Oloyede Abdullah", photo: oloyedePhoto.url },
  { quote: "Top Shopify service provider I ever since my starting in e-commerce space, I met them Replo agency service directory listing page and they deliver expectational work. Thanks, I will work again", name: "Adesewa", photo: adesewaPhoto.url },
  { quote: "Remilekun was engaging and very helpful. Waiting to see results hopefully.", name: "Olivia", photo: oliviaPhoto.url },
  { quote: "I had the privilege of working with Theorem Team recently, and I am beyond impressed with their outstanding service. I highly recommend Theorem Team for anyone seeking top-quality work and a truly remarkable experience.", name: "Basmaayyas", photo: basmaayyasPhoto.url },
];

export function initials(name: string) {
  const parts = name.replace(/[^\p{L}\s]/gu, "").trim().split(/\s+/);
  const first = parts[0] ?? "";
  const last = parts[parts.length - 1] ?? "";
  return (parts.length > 1 ? first.charAt(0) + last.charAt(0) : first.slice(0, 2)).toUpperCase();
}
