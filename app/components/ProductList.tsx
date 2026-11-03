import { Suspense } from "react";
import Categories from "./Categories";
import products from "../Products";
import ProductCard from "./ProductCard";
import Link from "next/link";

export default function ProductList({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <div className="w-full">
      <Suspense fallback={null}>
        <Categories />
      </Suspense>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Suspense fallback={null}>
        {searchParams.then(({ category }) => (
          <Link
            href={category ? `/products/?category=${category}` : "/products"}
            className="flex justify-end mt-4 underline text-sm text-gray-400"
          >
            ყველა პროდუქტი
          </Link>
        ))}
      </Suspense>
    </div>
  );
}
