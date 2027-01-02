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
  name: z.string().min(1, { message: "სახელი სავალდებულოა." }),
});
export default function AddCategory() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });
  function onSubmit(data: z.infer<typeof formSchema>) {
    console.log("submitted", data);
  }
  return (
    <div>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="mb-4">კატეგორიის დამატება</SheetTitle>
          <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-name">
                      კატეგორიის სახელი
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-name"
                      aria-invalid={fieldState.invalid}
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
