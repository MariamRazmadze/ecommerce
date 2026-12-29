"use client";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import React from "react";

export default function Filter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const handleFilter = (value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("sort", value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };
  return (
    <div className="flex items-center justify-end gap-2 text-sm text-gray-500 my-6">
      <span>აირჩიეთ სორტირების ტიპი:</span>
      <select
        name="sort"
        id="sort"
        className="ring-1 ring-gray-200 shadow-md p-1 rounded-sm"
        onChange={(e) => {
          handleFilter(e.target.value);
        }}
      >
        <option value="newest">ახალი</option>
        <option value="oldest">ძველი</option>
        <option value="asc">ფასი ზრდადობით</option>
        <option value="desc">ფასი კლებადობით</option>
      </select>
    </div>
  );
}
