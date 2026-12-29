import Image from "next/image";
import ProductList from "./components/ProductList";

export default function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <div className="">
      <div className="relative aspect-3/1 mb-12">
        <Image src="/kosmoCover.jpg" alt="Kosmo Cover" fill />
      </div>
      <ProductList searchParams={searchParams} variant="homepage" />
    </div>
  );
}
