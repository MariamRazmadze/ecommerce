"use client";

import {
  ShoppingBasket,
  Cloud,
  Layers,
  ShieldCheck,
  Leaf,
  Baby,
  Snowflake,
  BedDouble,
} from "lucide-react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

const categories = [
  {
    name: "All",
    icon: <ShoppingBasket className="w-4 h-4" />,
    slug: "all",
  },
  {
    name: "Memory Foam",
    icon: <Cloud className="w-4 h-4" />,
    slug: "memory-foam",
  },
  {
    name: "Hybrid & Spring",
    icon: <Layers className="w-4 h-4" />,
    slug: "hybrid",
  },
  {
    name: "Orthopedic",
    icon: <ShieldCheck className="w-4 h-4" />,
    slug: "orthopedic",
  },
  {
    name: "Organic & Latex",
    icon: <Leaf className="w-4 h-4" />,
    slug: "organic",
  },
  {
    name: "Kids",
    icon: <Baby className="w-4 h-4" />,
    slug: "kids",
  },
  {
    name: "Cooling",
    icon: <Snowflake className="w-4 h-4" />,
    slug: "cooling",
  },
  {
    name: "Bedding & Toppers",
    icon: <BedDouble className="w-4 h-4" />,
    slug: "bedding",
  },
];

export default function Categories() {
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("category");
  const router = useRouter();
  const pathname = usePathname();
  const handleChange = (value: string | null) => {
    const params = new URLSearchParams(searchParams);
    params.set("category", value || "all");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 bg-gray-100 p-2 rounded-lg mb-4 text-sm">
      {categories.map((category) => (
        <div
          className={`flex items-center justify-center gap-2 cursor-pointer px-2 py-1 rounded-md ${category.slug === selectedCategory ? "bg-white" : "text-gray-500"}`}
          key={category.name}
          onClick={() => handleChange(category.slug)}
        >
          {category.icon}
          {category.name}
        </div>
      ))}
    </div>
  );
}
