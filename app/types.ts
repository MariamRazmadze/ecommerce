import { z } from "zod";

export type ProductType = {
  id: string | number;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: string[];
  colors: string[];
  images: Record<string, string>;
};

export type ProductsType = ProductType[];

export type CartItemType = ProductType & {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};

export type CartItemsType = CartItemType[];

export const shippingFormSchema = z.object({
  name: z.string().min(3, "სახელი აუცილებელია!"),
  email: z.email().min(3, "ელ. ფოსტა აუცილებელია!"),
  phone: z
    .string()
    .min(9, "ტელეფონის ნომერი უნდა შეიცავდეს 9 ციფრს!")
    .regex(/^\d+$/, "ტელეფონის ნომერი უნდა შეიცავდეს მხოლოდ ციფრებს"),
  address: z.string().min(3, "მისამართი აუცილებელია!"),
  city: z.string().min(3, "ქალაქი აუცილებელია!"),
});

export type ShippingFormInputs = z.infer<typeof shippingFormSchema>;
