import klaviyo from "@/assets/retention-platform-klaviyo.svg.asset.json";
import omnisend from "@/assets/retention-platform-omnisend.svg.asset.json";
import attentive from "@/assets/retention-platform-attentive.png.asset.json";
import recharge from "@/assets/retention-platform-recharge.svg.asset.json";
import yotpo from "@/assets/retention-platform-yotpo.svg.asset.json";
import gorgias from "@/assets/retention-platform-gorgias.svg.asset.json";
import loox from "@/assets/retention-platform-loox.svg.asset.json";
import loop from "@/assets/retention-platform-loop.png.asset.json";
import mailchimp from "@/assets/retention-platform-mailchimp.svg.asset.json";

/** Owner-supplied platform list for the Retention Marketing page. */
export const retentionPlatforms = [
  { name: "Klaviyo", asset: klaviyo },
  { name: "Omnisend", asset: omnisend },
  { name: "Attentive", asset: attentive },
  { name: "Recharge", asset: recharge },
  { name: "Yotpo", asset: yotpo },
  { name: "Gorgias", asset: gorgias },
  { name: "Loox", asset: loox },
  { name: "Loop", asset: loop },
  { name: "Mailchimp", asset: mailchimp },
] as const;
