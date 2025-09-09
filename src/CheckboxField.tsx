import type { HTMLInputTypeAttribute } from "react";
import type { FieldId, Fields } from "./Fields";
import type {
  FieldError,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";
import { Field, Input, Label } from "@headlessui/react";
import { ErrorMessage } from "./ErrorMessage";

type CheckboxFieldProps = {
  fieldId: FieldId;
  label: string;
  type: Omit<HTMLInputTypeAttribute, "radio">;
  options: Partial<RegisterOptions<Fields, FieldId>>;
  error?: FieldError;
  register: UseFormRegister;
};

// TODO: At rtl tests
export function CheckboxField({
  fieldId,
  label,
  type,
  options,
  error,
  register,
}: CheckboxFieldProps) {
  return (
    <Field key={fieldId}>
      <div className="flex flex-row">
        <Input
          type={type as HTMLInputTypeAttribute}
          className={inputClassName}
          invalid={!!error}
          {...register(fieldId, options)}
        />
        <Label className="text-sm/6 font-medium">{label}</Label>
      </div>
      <ErrorMessage error={error} />
    </Field>
  );
}

// TODO: Error styling
const inputClassName =
  "mx-3 rounded-sm border border-white/10 bg-white/5 checked:border-indigo-500 checked:bg-indigo-500 indeterminate:border-indigo-500 indeterminate:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 forced-colors:appearance-auto data-invalid:border-red-400/75 data-invalid:dark:border-red-400/75";
