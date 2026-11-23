"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { CartItemsType, ShippingFormInputs } from "../types";
import { ArrowRight, Trash2 } from "lucide-react";
import { Suspense, useState } from "react";
import ShippingForm from "../components/ShippingForm";
import PaymentForm from "../components/PaymentForm";
import Image from "next/image";

const steps = [
  { id: 1, title: "კალათი" },
  { id: 2, title: "მიტანის მისამართი" },
  { id: 3, title: "გადახდის მეთოდი" },
];

const cartItems: CartItemsType = [
  {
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
    quantity: 2,
    selectedSize: "90x200",
    selectedColor: "beige",
  },
  {
    id: 2,
    name: "DreamCore Hybrid Pocket Spring",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 499.9,
    sizes: ["140x200", "160x200", "180x200", "200x200"],
    colors: ["gray", "blue", "white"],
    images: {
      gray: "/products/2/gray.png",
      blue: "/products/2/blue.png",
      white: "/products/2/white.png",
    },
    quantity: 1,
    selectedSize: "180x200",
    selectedColor: "blue",
  },
  {
    id: 3,
    name: "OrthoFirm Support Mattress",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 279.9,
    sizes: ["90x200", "120x200", "140x200", "160x200"],
    colors: ["white", "beige"],
    images: {
      white: "/products/3/white.png",
      beige: "/products/3/beige.png",
    },
    quantity: 4,
    selectedSize: "90x200",
    selectedColor: "beige",
  },
];
function CartContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [shippingForm, setShippingForm] = useState<ShippingFormInputs | null>(
    null,
  );
  const activeStep = parseInt(searchParams.get("step") || "1");
  return (
    <div className="flex flex-col gap-8 items-center justify-center mt-12">
      {/* title */}
      <h1 className="text-2xl font-medium">კალათი</h1>
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        {steps.map((step) => (
          <div
            className={`flex items-center gap-2 border-b-2 pb-4 ${step.id === activeStep ? "border-gray-800" : "border-gray-400"}`}
            key={step.id}
          >
            <div
              className={`w-6 h-6 rounded-full text-white p-4 flex items-center justify-center ${step.id === activeStep ? "bg-gray-800" : "bg-gray-400"}`}
            >
              {step.id}
            </div>
            <p
              className={`text-sm font-medium ${step.id === activeStep ? "text-gray-800" : "text-gray-400"}`}
            >
              {step.title}
            </p>
          </div>
        ))}
      </div>
      {/* steps and details */}
      <div className="w-full flex flex-col lg:flex-row gap-16">
        {/* steps */}
        <div className="w-full lg:w-7/12 shadow-lg border border-gray-100 p-8 rounded-lg flex flex-col gap-8">
          {activeStep === 1 ? (
            cartItems.map((item) => (
              // Single Cart Item
              <div className="flex items-center justify-between" key={item.id}>
                {/* Image and details */}
                <div className="flex gap-8">
                  {/* Image */}
                  <div className="relative w-32 h-32 bg-gray-50 rounded-lg overflow-hidden">
                    <Image
                      src={item.images[item.selectedColor]}
                      alt={item.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  {/* Item Details */}
                  <div className="flex flex-col justify-between">
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-gray-500">
                        რაოდენობა: {item.quantity}
                      </p>
                      <p className="text-xs text-gray-500">
                        ზომა: {item.selectedSize}
                      </p>
                      <p className="text-xs text-gray-500">
                        ფერი: {item.selectedColor}
                      </p>
                    </div>
                    <p className="font-medium">{item.price.toFixed(2)} ₾</p>
                  </div>
                </div>
                {/* Delete Button */}
                <button className="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 transition-all duration-300 text-red-400 flex items-center justify-center cursor-pointer">
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))
          ) : activeStep === 2 ? (
            <ShippingForm setShippingForm={setShippingForm} />
          ) : activeStep === 3 && shippingForm ? (
            <PaymentForm />
          ) : (
            <p className="text-sm text-gray-500">
              გასაგრძელებლად გთხოვთ, შეავსოთ მიტანის შესახებ ინფორმაცია
            </p>
          )}
        </div>
        {/* details */}
        <div className="w-full lg:w-5/12 shadow-lg border border-gray-100 p-8 rounded-lg flex flex-col gap-8 h-max">
          <h2 className="font-semibold">კალათის დეტალები</h2>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between text-sm ">
              <p className=" text-gray-500">სულ</p>
              <p className="font-medium">
                {cartItems
                  .reduce((acc, item) => acc + item.price * item.quantity, 0)
                  .toFixed(2)}
                ₾
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between text-sm ">
              <p className=" text-gray-500">ფასდაკლება 10%</p>
              <p className="font-medium">10₾</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between text-sm ">
              <p className=" text-gray-500">მიტანის საფასური</p>
              <p className="font-medium">10₾</p>
            </div>
            <hr className="border-gray-200" />
            <div className="flex justify-between">
              <p className=" text-gray-800 font-semibold">სულ ჯამი</p>
              <p className="font-medium">
                {cartItems
                  .reduce((acc, item) => acc + item.price * item.quantity, 0)
                  .toFixed(2)}
                ₾
              </p>
            </div>
          </div>
          {activeStep === 1 && (
            <button
              onClick={() => router.push("/cart?step=2", { scroll: false })}
              className="w-full bg-gray-800 hover:bg-gray-900 transition-all duration-300 text-white p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2"
            >
              გაგრძელება
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CartPage() {
  return (
    <Suspense fallback={null}>
      <CartContent />
    </Suspense>
  );
}
