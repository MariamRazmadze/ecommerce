import { useForm } from "react-hook-form";
import { ShippingFormInputs, shippingFormSchema } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";

export default function ShippingForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingFormInputs>({
    resolver: zodResolver(shippingFormSchema),
  });
  return (
    <form className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="name">სახელი</label>
        <input
          type="text"
          placeholder="შეიყვანეთ სახელი"
          {...register("name")}
        />
        {errors.name && <p>{errors.name.message}</p>}
      </div>
    </form>
  );
}
