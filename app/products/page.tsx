import ProductList from "../components/ProductList";

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <div className="">
      <ProductList searchParams={searchParams} variant="products" />
    </div>
  );
}
