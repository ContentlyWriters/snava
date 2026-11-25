import { freeShippingThreshold } from "@/lib/sale";

// Small line under the price on product pages, so the delivery charge isn't a
// surprise in the cart. Matches the real rule: free delivery from ₹440
// (₹400 during a sale — see lib/sale.ts).
export default function FreeDeliveryNote({ total }: { total: number }) {
  const from = freeShippingThreshold();
  const free = total >= from;
  return (
    <p className="mt-2 text-[0.78rem]" style={{ color: "rgba(243,236,226,0.7)" }}>
      🚚{" "}
      {free ? (
        <span style={{ color: "#4ade80", fontWeight: 600 }}>Free delivery on this order</span>
      ) : (
        <>
          <span style={{ color: "#8FD4F1", fontWeight: 600 }}>Free delivery</span> on orders above ₹{from}
        </>
      )}
    </p>
  );
}
