import partnerAsset from "@/assets/shopify-partner-original.png.asset.json";

export function ShopifyPartnerBadge() {
  return (
    <div className="shopify-partner-badge" aria-label="Shopify Partner">
      <img
        className="shopify-partner-artwork"
        src={partnerAsset.url}
        alt=""
        width={142}
        height={110}
      />
      <span className="shopify-partner-divider" aria-hidden="true" />
      <span className="shopify-partner-label">SHOPIFY<br />PARTNER</span>
    </div>
  );
}