import { Field, Label, Input } from "@headlessui/react";
import type { HTMLInputTypeAttribute } from "react";
import type {
  RegisterOptions,
  FieldError,
  UseFormRegister,
} from "react-hook-form";
import type { FieldId, Fields } from "./Fields";
import { ErrorMessage } from "./ErrorMessage";

type TextFieldProps = {
  fieldId: FieldId;
  label: string;
  type: Omit<HTMLInputTypeAttribute, "radio">;
  options: Partial<RegisterOptions<Fields, FieldId>>;
  error?: FieldError;
  register: UseFormRegister;
};

// TODO: At rtl tests
export function TextField({
  fieldId,
  label,
  type,
  options,
  error,
  register,
}: TextFieldProps) {
  return (
    <Field key={fieldId}>
      <Label className="text-sm/6 font-medium">{label}</Label>
      <Input
        type={type}
        className={inputClassName}
        invalid={!!error}
        {...register(fieldId, options)}
      />
      <ErrorMessage error={error} />
    </Field>
  );
}

const inputClassName =
  "mt-3 block w-full rounded-lg border-none bg-gray-800/5 dark:bg-white/5 px-3 py-1.5 text-sm/6 focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-black/25 data-focus:dark:outline-white/25 data-invalid:outline-red-400/75 data-invalid:dark:outline-red-400/75";
