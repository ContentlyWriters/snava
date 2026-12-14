import type { Metadata } from "next";
import { pageSeo, productSchema } from "@/lib/seo";
import JsonLd from "@/components/Seo/JsonLd";
import ProductReviews from "@/components/Product/ProductReviews";
import { getProductReviews } from "@/lib/judgeme";
import Navbar from "@/components/Global/Navbar";
import Footer from "@/components/Global/Footer";
import GiftBox from "@/components/Product/GiftBox";
import { CRUNCH_BOX, DESERT_CACAO, EARTH_CRUNCH } from "@/lib/products";

export const metadata: Metadata = pageSeo({
  title: "The Crunch Box | Desert Cacao + Earth Crunch Peanut Butter",
  description:
    "The Crunch Box: Desert Cacao (millet crisp chocolate) + Earth Crunch, 2 × 500g. Two kinds of crunch in one box. Free shipping and Cash on Delivery across India.",
  path: "/products/crunch-box",
  image: "/squad-duo.png",
});

export const revalidate = 300;

export default async function CrunchBoxPage() {
  const reviews = await getProductReviews("crunch-box");
  return (
    <>
      <Navbar />
      <JsonLd data={productSchema(CRUNCH_BOX, String(metadata.description), ["/squad-duo.png"], reviews)} />
      <GiftBox
        box={CRUNCH_BOX}
        inside={[DESERT_CACAO, EARTH_CRUNCH]}
        titleTop="The Crunch"
        titleBottom="Box"
        insideHeading="Millet crunch. Peanut crunch."
        ctaLabel="Add Crunch Box to Cart"
      />
      <ProductReviews name={CRUNCH_BOX.name} reviews={reviews} />
      <Footer />
    </>
  );
}
