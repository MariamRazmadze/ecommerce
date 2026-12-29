import ProductInteraction from "@/app/components/ProductInteraction";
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

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  // TODO: get the product by id from db
  // TEMPORARY:
  return {
    title: product.name,
    description: product.description,
  };
};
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
      <div className="w-full lg:w-7/12 flex flex-col gap-4">
        <h1 className="text-2xl font-medium">{product.name}</h1>
        <p className="text-gray-500">{product.description}</p>
        <h2 className="text-2xl font-semibold">{product.price.toFixed(2)} ₾</h2>
        <Suspense
          fallback={
            <ProductInteraction
              product={product}
              selectedSize={product.sizes[0]}
              selectedColor={product.colors[0]}
            />
          }
        >
          <SelectedProductInteraction searchParams={searchParams} />
        </Suspense>
        {/* CARD INFO */}
        <div className="flex items-center gap-2 mt-4">
          <Image
            src="/cards.png"
            alt="cards"
            width={50}
            height={25}
            className="rounded-md"
          />
        </div>
      </div>
    </div>
  );
}

// Reads ?size= and ?color=, falling back to the product's first options.
async function getSelection(searchParams: SearchParams) {
  const { size, color } = await searchParams;
  return {
    selectedSize: size || product.sizes[0],
    selectedColor: color || product.colors[0],
  };
}

async function SelectedProductImage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { selectedColor } = await getSelection(searchParams);
  return <ProductImage color={selectedColor} />;
}

async function SelectedProductInteraction({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { selectedSize, selectedColor } = await getSelection(searchParams);
  return (
    <ProductInteraction
      product={product}
      selectedSize={selectedSize}
      selectedColor={selectedColor}
    />
  );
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
