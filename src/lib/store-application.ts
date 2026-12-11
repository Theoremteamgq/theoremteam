import { z } from "zod";
import { prebuiltNiches, prebuiltPackages } from "@/components/prebuilt-store-data";

const yesNo = ["Yes", "No"] as const;
const optionalChoice = (options: readonly string[]) => z.string().refine(value => value === "" || options.includes(value), "Choose a valid option.");
const text = z.string().trim().max(3000, "Keep this answer under 3,000 characters.");
const optionalUrl = z.string().trim().max(2048).refine(value => {
  if (!value) return true;
  try { const url = new URL(value); return ["https:", "http:"].includes(url.protocol) && url.hostname.includes("."); } catch { return false; }
}, "Enter a full website address, including https://.");
export const countryCodes = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
export const applicationBaseSchema = z.object({
  name: z.string().trim().min(1, "Enter your full name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(255),
  whatsapp: z.string().trim().max(40).refine(value => /^[+\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 7 && value.replace(/\D/g, "").length <= 15, "Enter a valid WhatsApp number with country code."),
  country: z.string().refine(value => countryCodes.includes(value), "Select your country."),
  brand_name: z.string().trim().min(1, "Enter your brand name.").max(150),
  has_brand: optionalChoice(["Yes", "No, I'm starting from scratch"]),
  sells: text.min(1, "Tell us what your business sells."),
  niche: z.enum(prebuiltNiches, { error: "Select your niche." }),
  has_logo: optionalChoice(yesNo),
  has_brand_style: optionalChoice(yesNo),
  has_shopify: optionalChoice(yesNo),
  shopify_url: optionalUrl,
  products_ready: optionalChoice(["Yes, all products are ready", "Some products are ready", "No, I'm still preparing them"]),
  product_count: z.string().trim().refine(value => value === "" || (/^\d+$/.test(value) && Number(value) <= 100000), "Enter a whole number between 0 and 100,000."),
  product_images: optionalChoice(["Yes", "No", "Some"]),
  product_descriptions: optionalChoice(["Yes", "No", "Some"]),
  goal: optionalChoice(["Launch a new brand", "Improve an existing store", "Start dropshipping", "Sell my own products", "Test a new product", "Other"]),
  design: text,
  example_url: optionalUrl,
  specific_requests: text,
  timeline: optionalChoice(["ASAP", "Within 1–2 weeks", "Within 1 month", "I'm flexible"]),
  confirmed: z.boolean().refine(value => value, "Confirm that your information is accurate before continuing."),
});
export const applicationSchema = applicationBaseSchema.superRefine((data, ctx) => {
  if (data.has_shopify === "Yes" && !data.shopify_url) ctx.addIssue({ code: "custom", path: ["shopify_url"], message: "Enter your Shopify store URL." });
});
export type ApplicationDraft = Record<Exclude<keyof z.infer<typeof applicationBaseSchema>, "confirmed">, string> & { confirmed: boolean };
export type ApplicationField = Exclude<keyof ApplicationDraft, "confirmed">;
type Field = { key: ApplicationField; label: string; kind?: "email" | "tel" | "number" | "url" | "textarea" | "country"; options?: readonly string[]; required?: boolean; placeholder?: string };
export const applicationFields: Field[][] = [
  [
    { key: "name", label: "Full Name", required: true },
    { key: "email", label: "Email Address", kind: "email", required: true },
    { key: "whatsapp", label: "WhatsApp Number", kind: "tel", required: true, placeholder: "+234…" },
    { key: "country", label: "Country", kind: "country", required: true },
  ],
  [
    { key: "brand_name", label: "What's your brand name?", required: true },
    { key: "has_brand", label: "Do you already have a brand?", options: ["Yes", "No, I'm starting from scratch"] },
    { key: "sells", label: "What does your business sell?", kind: "textarea", required: true },
    { key: "niche", label: "What niche is your business in?", options: prebuiltNiches, required: true },
    { key: "has_logo", label: "Do you already have a logo?", options: yesNo },
    { key: "has_brand_style", label: "Do you already have brand colors/fonts?", options: yesNo },
  ],
  [
    { key: "has_shopify", label: "Do you already have a Shopify store?", options: yesNo },
    { key: "shopify_url", label: "Shopify Store URL", kind: "url", required: true },
    { key: "products_ready", label: "Do you already have your products ready?", options: ["Yes, all products are ready", "Some products are ready", "No, I'm still preparing them"] },
    { key: "product_count", label: "How many products do you currently plan to sell?", kind: "number" },
    { key: "product_images", label: "Do you have product images?", options: ["Yes", "No", "Some"] },
    { key: "product_descriptions", label: "Do you have product descriptions?", options: ["Yes", "No", "Some"] },
    { key: "goal", label: "What is the main goal for this store?", options: ["Launch a new brand", "Improve an existing store", "Start dropshipping", "Sell my own products", "Test a new product", "Other"] },
    { key: "design", label: "What do you want your store to look like?", kind: "textarea", placeholder: "Tell us about the style, brands, websites, or visual direction you like." },
    { key: "example_url", label: "Do you have examples of websites you like?", kind: "url" },
    { key: "specific_requests", label: "Is there anything specific you want included in the store?", kind: "textarea" },
    { key: "timeline", label: "When would you ideally like to launch?", options: ["ASAP", "Within 1–2 weeks", "Within 1 month", "I'm flexible"] },
  ],
];
export const emptyApplication: ApplicationDraft = {
  name: "", email: "", whatsapp: "", country: "", brand_name: "", has_brand: "", sells: "", niche: "", has_logo: "", has_brand_style: "", has_shopify: "", shopify_url: "", products_ready: "", product_count: "", product_images: "", product_descriptions: "", goal: "", design: "", example_url: "", specific_requests: "", timeline: "", confirmed: false,
};
export const applicationSubmissionSchema = z.object({
  id: z.uuid(), package_id: z.string().refine(value => prebuiltPackages.some(p => p.id === value), "Select a valid store package."), answers: applicationSchema,
});
export const checkoutApplicationSchema = applicationSubmissionSchema.extend({
  proof: z.string().regex(/^[a-f0-9]{64}$/),
  checkout_id: z.string().regex(/^chk_[A-Za-z0-9]{4,120}$/).optional(),
  attempt: z.number().int().min(1).max(100),
});
export type ApplicationSubmission = z.infer<typeof applicationSubmissionSchema>;
export type CheckoutApplication = z.infer<typeof checkoutApplicationSchema>;

const encoder = new TextEncoder();
async function applicationHmac(data: ApplicationSubmission, secret: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(JSON.stringify(data)));
  return Array.from(new Uint8Array(signature), value => value.toString(16).padStart(2, "0")).join("");
}
function signaturesEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let index = 0; index < a.length; index++) difference |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return difference === 0;
}
/** Proves checkout follows an application whose two emails were accepted, without storing the application. */
export const signApplicationSubmission = (data: ApplicationSubmission, secret: string) => applicationHmac(data, secret);
export async function verifyApplicationSubmission(data: ApplicationSubmission, proof: string, secret: string) {
  if (!secret) return false;
  return signaturesEqual(await applicationHmac(data, secret), proof);
}

export function applicationPackage(id: string) {
  const result = prebuiltPackages.find(p => p.id === id);
  if (!result) throw new Error("Select a valid store package.");
  return result;
}