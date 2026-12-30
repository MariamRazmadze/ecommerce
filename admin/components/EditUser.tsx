"use client";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller } from "react-hook-form";
import { FieldGroup, FieldLabel, Field, FieldError } from "./ui/field";
import { Input } from "./ui/input";

import { SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";

import { Button } from "./ui/button";

const formSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს." })
    .max(50, { message: "სახელი უნდა შეიცავდეს მაქსიმუმ 50 სიმბოლოს." }),
  email: z.email({ message: "ელ. ფოსტის მისამართი არასწორია." }),
  phone: z
    .string()
    .min(9, { message: "ტელეფონის ნომერი უნდა შეიცავდეს მინიმუმ 9 სიმბოლოს." })
    .max(15, {
      message: "ტელეფონის ნომერი უნდა შეიცავდეს მაქსიმუმ 15 სიმბოლოს.",
    }),
  address: z
    .string()
    .min(2, { message: "მისამართი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს." }),
  city: z
    .string()
    .min(2, { message: "ქალაქი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს." }),
});
export default function EditUser() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "მარიამ რაზმაძე",
      email: "test@gmail.com",
      phone: "599123123",
      address: "სატესტო მისამართი",
      city: "სატესტო ქალაქი",
    },
  });
  function onSubmit(data: z.infer<typeof formSchema>) {
    console.log("submitted", data);
  }
  return (
    <div>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="mb-4">მომხმარებლის რედაქტირება</SheetTitle>

          <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="fullName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-username">
                      მომხმარებლის სახელი
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-username"
                      aria-invalid={fieldState.invalid}
                      placeholder="ტესტი სახელი"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-email">ელ. ფოსტა</FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-email"
                      placeholder="test@gmail.com"
                      aria-invalid={fieldState.invalid}
                      autoComplete="off"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="phone"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-phone">
                      ტელეფონის ნომერი
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-phone"
                      aria-invalid={fieldState.invalid}
                      placeholder="599123123"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="address"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-address">
                      მისამართი
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-address"
                      aria-invalid={fieldState.invalid}
                      placeholder="სატესტო მისამართი"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="city"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-city">ქალაქი</FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-city"
                      aria-invalid={fieldState.invalid}
                      placeholder="სატესტო ქალაქი"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
            <Button type="submit" className="my-4">
              შენახვა
            </Button>
          </form>
        </SheetHeader>
      </SheetContent>
    </div>
  );
}
