"use client";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller } from "react-hook-form";
import { FieldGroup, FieldLabel, Field, FieldError } from "./ui/field";
import { Input } from "./ui/input";

import { SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";

import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { statusLabels } from "@/lib/statusLabels";

const formSchema = z.object({
  amount: z
    .number({ message: "თანხა სავალდებულოა." })
    .min(1, { message: "თანხა უნდა იყოს მინიმუმ 1." }),
  userId: z.string().min(1, { message: "მომხმარებლის ID სავალდებულოა." }),
  status: z.enum(["pending", "processing", "success", "failed"], {
    message: "სტატუსი სავალდებულოა.",
  }),
});

export default function AddOrder() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { userId: "" },
  });
  function onSubmit(data: z.infer<typeof formSchema>) {
    console.log("submitted", data);
  }
  return (
    <div>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="mb-4">შეკვეთის დამატება</SheetTitle>

          <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="amount"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-amount">თანხა</FieldLabel>
                    <Input
                      {...field}
                      type="number"
                      value={field.value ?? ""}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value === ""
                            ? undefined
                            : Number(e.target.value),
                        )
                      }
                      id="form-rhf-amount"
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
                name="userId"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-userId">
                      მომხმარებლის ID
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-userId"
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
                name="status"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-status">სტატუსი</FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value ?? null}
                      onValueChange={field.onChange}
                      items={statusLabels}
                    >
                      <SelectTrigger
                        id="form-rhf-status"
                        ref={field.ref}
                        onBlur={field.onBlur}
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder="აირჩიეთ სტატუსი" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="pending">{statusLabels.pending}</SelectItem>
                          <SelectItem value="processing">{statusLabels.processing}</SelectItem>
                          <SelectItem value="success">{statusLabels.success}</SelectItem>
                          <SelectItem value="failed">{statusLabels.failed}</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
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
