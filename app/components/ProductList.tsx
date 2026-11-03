import { Suspense } from "react";
import Categories from "./Categories";
import products from "../Products";
import ProductCard from "./ProductCard";

export default function ProductList() {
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
    </div>
  );
}
