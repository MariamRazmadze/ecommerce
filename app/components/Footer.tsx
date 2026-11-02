import React from "react";
import Image from "next/image";
import Link from "next/link";
export default function Footer() {
  return (
    <div className="mt-16 flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between md:gap-0 bg-gray-800 p-8 rounded-lg">
      <div className="flex flex-col gap-4 items-center md:items-start">
        <Link href="/" className="flex items-center">
          <Image src="/logo-white.png" alt="Logo" width={36} height={36} />
          <p className="hidden md:block text-md font-medium tracking-wider text-white">
            KOSMO
          </p>
        </Link>
        <p className="text-sm text-gray-400">&copy; 2026 KOSMO</p>
        <p className="text-sm text-gray-400">ყველა უფლება დაცულია</p>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">ბმულები</p>
        <Link href="/">მთავარი</Link>
        <Link href="/contact">კონტაქტი</Link>
        <Link href="/terms">წესები და პირობები</Link>
        <Link href="/pricavy">კონფიდენციალურობის პოლიტიკა</Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">ბმულები</p>
        <Link href="/">პროდუქცია</Link>
        <Link href="/contact">სიახლე</Link>
        <Link href="/terms">ყველაზე გაყიდვადი</Link>
        <Link href="/pricavy">შეთავაზებები</Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">ბმულები</p>
        <Link href="/">ჩვენს შესახებ</Link>
        <Link href="/contact">კონტაქტი</Link>
        <Link href="/terms">ბლოგი</Link>
        <Link href="/pricavy">მიწოდების პირობები</Link>
      </div>
    </div>
  );
}
