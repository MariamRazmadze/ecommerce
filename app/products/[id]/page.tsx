import { ProductType } from "@/app/types";
import Image from "next/image";
import { Suspense } from "react";

const product: ProductType = {
  id: 1,
  name: "CloudRest Memory Foam Mattress",
  shortDescription:
    "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
  description:
    "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
  price: 349.9,
  sizes: ["90x200", "120x200", "140x200", "160x200", "180x200"],
  colors: ["white", "gray", "beige"],
  images: {
    white: "/products/1/white.png",
    gray: "/products/1/gray.png",
    beige: "/products/1/beige.png",
  },
};

type SearchParams = Promise<{ color?: string; size?: string }>;

export default function ProductPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row md:gap-12 mt-12">
      {/* IMAGE */}
      <div className="w-full lg:w-5/12 relative aspect-2/3">
        <Suspense fallback={<ProductImage color={product.colors[0]} />}>
          <SelectedProductImage searchParams={searchParams} />
        </Suspense>
      </div>
      {/* DETAILS */}
      <div className="w-full lg:w-7/12"></div>
    </div>
  );
}

async function SelectedProductImage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { color } = await searchParams;
  const selectedColor = color || product.colors[0];
  return <ProductImage color={selectedColor} />;
}

function ProductImage({ color }: { color: string }) {
  return (
    <Image
      src={product.images[color]}
      alt={product.name}
      fill
      className="object-contain rounded-md"
    />
  );
}
