import google from "@/assets/trust-google.svg.asset.json";
import trustpilot from "@/assets/trust-trustpilot.svg.asset.json";
import goodFirms from "@/assets/review-goodfirms.png.asset.json";
import clutch from "@/assets/review-clutch.png.asset.json";
import techBehemoths from "@/assets/trust-techbehemoths-logo.png.asset.json";
import designRush from "@/assets/review-designrush.png.asset.json";

export const googleReviewUrl = "https://g.page/r/Caf3xGq6B6yuEBM/review";
export const googleProfileUrl = "https://share.google/o0gg9hBBfFj1O8vIm";
export const trustpilotProfileUrl = "https://trustpilot.com/review/theoremteam.net";

export type ReviewPlatform = {
  id: string;
  name: string;
  category: string;
  description: string;
  logo: string;
  profileLabel: string;
  profileHref: string;
  reviewHref?: string;
  verificationLabel?: string;
  verificationHref?: string;
};

export const reviewPlatforms: ReviewPlatform[] = [
  {
    id: "google",
    name: "Google",
    category: "GOOGLE BUSINESS PROFILE",
    description: "Find Theorem Team on Google, explore our business profile, and share your experience working with us. Your review helps other businesses looking for Shopify expertise discover our work.",
    logo: google.url,
    profileLabel: "VIEW GOOGLE PROFILE",
    profileHref: googleProfileUrl,
    reviewHref: googleReviewUrl,
  },
  {
    id: "trustpilot",
    name: "Trustpilot",
    category: "CLIENT REVIEWS",
    description: "Read independent reviews from people who have worked with Theorem Team and share your own experience with our services.",
    logo: trustpilot.url,
    profileLabel: "VIEW TRUSTPILOT",
    profileHref: trustpilotProfileUrl,
    reviewHref: trustpilotProfileUrl,
  },
  {
    id: "goodfirms",
    name: "GoodFirms",
    category: "AGENCY DIRECTORY",
    description: "Explore our GoodFirms profile, company information, services, and client feedback.",
    logo: goodFirms.url,
    profileLabel: "VIEW GOODFIRMS PROFILE",
    profileHref: "https://www.goodfirms.co/company/theorem-team",
  },
  {
    id: "clutch",
    name: "Clutch",
    category: "B2B REVIEWS",
    description: "Explore our Clutch profile, service information, project experience, and verified client reviews.",
    logo: clutch.url,
    profileLabel: "VIEW CLUTCH PROFILE",
    profileHref: "https://clutch.co/profile/theorem-team",
  },
  {
    id: "techbehemoths",
    name: "TechBehemoths",
    category: "TECHNOLOGY DIRECTORY",
    description: "Discover Theorem Team on TechBehemoths and explore our company profile, services, and portfolio.",
    logo: techBehemoths.url,
    profileLabel: "VIEW TECHBEHEMOTHS PROFILE",
    profileHref: "https://techbehemoths.com/company/theorem-team",
    verificationLabel: "Verified on TechBehemoths",
    verificationHref: "https://techbehemoths.com/company/theorem-team",
  },
  {
    id: "designrush",
    name: "DesignRush",
    category: "AGENCY DIRECTORY",
    description: "Explore Theorem Team through DesignRush and discover our agency profile, capabilities, and work.",
    logo: designRush.url,
    profileLabel: "VIEW DESIGNRUSH PROFILE",
    profileHref: "https://www.designrush.com/agency/profile/theorem-team",
  },
];
