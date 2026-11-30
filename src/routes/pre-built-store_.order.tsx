import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { getStoreOrderStatus } from "@/lib/store-application.functions";

export const Route = createFileRoute("/pre-built-store_/order")({
  validateSearch: (search: Record<string, unknown>) => ({ checkout_id: typeof search["checkout_id"] === "string" ? search["checkout_id"] : "" }),
  head: () => ({ meta: [
    { title: "Your Order | Theorem Team" },
    { name: "description", content: "Check the payment status of your Theorem Team Pre-Built Shopify Store order." },
    { property: "og:title", content: "Your Order | Theorem Team" },
    { property: "og:description", content: "Check the payment status of your Theorem Team Pre-Built Shopify Store order." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: OrderPage,
});

function OrderPage() {
  const { checkout_id } = Route.useSearch();
  const fetchStatus = useServerFn(getStoreOrderStatus);
  const valid = /^chk_[A-Za-z0-9]{4,120}$/.test(checkout_id);
  const query = useQuery({
    queryKey: ["store-order", checkout_id],
    queryFn: () => fetchStatus({ data: { checkout_id } }),
    enabled: valid,
    refetchInterval: q => (q.state.data?.status === "paid" || q.state.dataUpdateCount > 40 ? false : 3000),
  });
  const order = query.data;
  const confirmed = order?.status === "paid";
  return (
    <div className="theorem-page">
      <SiteNav />
      <main className="prebuilt-page">
        <section className="store-order-status" aria-live="polite">
          <p className="prebuilt-eyebrow">PAYMENT RECEIVED</p>
          <h1>{!valid || (query.isFetched && !order) ? "We couldn't find this order." : confirmed ? "PAYMENT CONFIRMED" : "PAYMENT PROCESSING"}</h1>
          {valid && order && <>
            <p>Your Pre-Built Shopify Store order has been received.</p>
            <p>{confirmed ? "Your payment is confirmed and your order is being processed. A confirmation email is on its way." : "Your order is being processed. We're waiting for Bachs to confirm your payment — this page updates automatically."}</p>
            <dl className="store-application-summary">
              <div><dt>Order reference</dt><dd>{order.reference}</dd></div>
              <div><dt>Store package</dt><dd>{order.packageName}</dd></div>
            </dl>
          </>}
          <Link to="/pre-built-store" className="store-order-back">Back to Pre-Built Stores</Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
