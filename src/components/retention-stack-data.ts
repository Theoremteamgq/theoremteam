import shopify from "@/assets/platform-shopify.webp.asset.json";
import klaviyo from "@/assets/retention-platform-klaviyo.svg.asset.json";
import omnisend from "@/assets/retention-platform-omnisend.svg.asset.json";
import attentive from "@/assets/retention-platform-attentive.png.asset.json";
import recharge from "@/assets/retention-platform-recharge.svg.asset.json";
import yotpo from "@/assets/retention-platform-yotpo.svg.asset.json";
import gorgias from "@/assets/retention-platform-gorgias.svg.asset.json";
import loox from "@/assets/retention-platform-loox.svg.asset.json";
import loop from "@/assets/retention-platform-loop.png.asset.json";
import mailchimp from "@/assets/retention-platform-mailchimp.svg.asset.json";

export const retentionStackContent = {
  eyebrow: "THE TOOLS BEHIND THE RETENTION SYSTEM.",
  heading: ["A FOCUSED STACK.", "BUILT FOR RETENTION."],
  intro: "We use a focused stack of ecommerce and retention platforms to build, automate, and optimize customer journeys that turn first purchases into repeat revenue.",
  platforms: [
    {
      name: "Shopify",
      badge: "ECOMMERCE PLATFORM",
      description: "The foundation for the storefront, products, orders, customers, and ecommerce experience.",
      asset: shopify,
    },
    {
      name: "Klaviyo",
      badge: "RETENTION & EMAIL",
      description: "For customer segmentation, lifecycle marketing, automated flows, campaigns, and retention analytics.",
      asset: klaviyo,
    },
    {
      name: "Omnisend",
      badge: "EMAIL & SMS",
      description: "For ecommerce email and SMS automation across the customer lifecycle.",
      asset: omnisend,
    },
    {
      name: "Attentive",
      badge: "SMS MARKETING",
      description: "For personalized SMS engagement, campaigns, and lifecycle communication.",
      asset: attentive,
    },
    {
      name: "Recharge",
      badge: "SUBSCRIPTIONS",
      description: "For subscription commerce, recurring purchases, and improving customer retention.",
      asset: recharge,
    },
    {
      name: "Yotpo",
      badge: "LOYALTY & REVIEWS",
      description: "For loyalty, reviews, customer engagement, and experiences that encourage repeat purchases.",
      asset: yotpo,
    },
    {
      name: "Gorgias",
      badge: "CUSTOMER EXPERIENCE",
      description: "For connecting customer support and customer experience with the broader retention journey.",
      asset: gorgias,
    },
    {
      name: "Loox",
      badge: "SOCIAL PROOF",
      description: "For customer reviews and visual social proof that help build trust and support repeat purchases.",
      asset: loox,
    },
    {
      name: "Loop",
      badge: "RETURNS & RETENTION",
      description: "For turning returns into better customer experiences and opportunities to retain more customers.",
      asset: loop,
    },
    {
      name: "Mailchimp",
      badge: "EMAIL MARKETING",
      description: "For email campaigns, customer communication, segmentation, and lifecycle marketing.",
      asset: mailchimp,
    },
  ],
} as const;
