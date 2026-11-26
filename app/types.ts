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
  name: z.string().trim().min(2, "შეიყვანეთ სახელი"),
  email: z.email("შეიყვანეთ სწორი ელ. ფოსტა"),
  phone: z
    .string()
    .trim()
    .regex(/^5\d{8}$/, "შეიყვანეთ 9-ნიშნა ნომერი, მაგ. 555123456"),
  address: z.string().trim().min(3, "შეიყვანეთ მისამართი"),
  city: z.string().trim().min(2, "შეიყვანეთ ქალაქი"),
});

export type ShippingFormInputs = z.infer<typeof shippingFormSchema>;

export const paymentFormSchema = z.object({
  cardHolder: z.string().trim().min(3, "შეიყვანეთ ბარათის მფლობელის სახელი"),
  cardNumber: z
    .string()
    .trim()
    .regex(/^\d{16}$/, "ბარათის ნომერი უნდა შეიცავდეს 16 ციფრს"),
  expirationDate: z
    .string()
    .trim()
    .regex(
      /^(0[1-9]|1[0-2])\/\d{2}$/,
      "მიუთითეთ მოქმედების ვადა თთ/წწ ფორმატით, მაგ. 08/28",
    ),
  cvv: z
    .string()
    .trim()
    .regex(/^\d{3}$/, "CVV კოდი უნდა შეიცავდეს 3 ციფრს"),
});

export type PaymentFormInputs = z.infer<typeof paymentFormSchema>;

export type CartStoreStateType = {
  cart: CartItemsType;
  hasHydrated: boolean;
};

export type CartStoreActionsType = {
  addToCart: (product: CartItemType) => void;
  removeFromCart: (product: CartItemType) => void;
  clearCart: () => void;
};
