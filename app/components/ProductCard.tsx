import React from "react";
import { ProductType } from "../types";

export default function ProductCard({ product }: { product: ProductType }) {
  return <div>{product.name}</div>;
}
