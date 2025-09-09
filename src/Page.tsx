import { Fieldset, Legend, Button } from "@headlessui/react";
import { useCallback } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { CheckboxField } from "./CheckboxField";
import type { FieldId, FieldConfig, Fields } from "./Fields";
import { TextField } from "./TextField";

type PageProps = {
  submitLabel: string;
  fields: Partial<{
    [K in FieldId]: FieldConfig;
  }>;
  updateResponses: (newResponses: Record<string, any>) => void;
};
export function Page({ submitLabel, fields, updateResponses }: PageProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    clearErrors,
    watch,
  } = useForm<Partial<Fields>>();

  const onSubmit: SubmitHandler<Partial<Fields>> = useCallback(
    (data) => {
      updateResponses(data);
    },
    [updateResponses],
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Fieldset className="space-y-4 rounded-xl bg-gray-800/5 dark:bg-white/5 p-6">
        <Legend className="text-base/7 font-semibold">Sign Up</Legend>

        {Object.entries(fields).map(
          ([fieldId, { label, type, options, ...rest }]) => {
            switch (type) {
              case "checkbox":
                return (
                  <CheckboxField
                    key={fieldId}
                    fieldId={fieldId as FieldId}
                    label={label}
                    type={type}
                    options={options}
                    error={errors[fieldId as FieldId]}
                    register={register}
                  />
                );

              case "radio":
                const { Component, radioOptions } = rest;
                return (
                  <Component
                    key={fieldId}
                    fieldId={fieldId as FieldId}
                    label={label}
                    type={type}
                    options={options}
                    radioOptions={radioOptions}
                    error={errors[fieldId as FieldId]}
                    setValue={setValue}
                    clearErrors={clearErrors}
                    watch={watch}
                    register={register}
                  />
                );

              default:
                return (
                  <TextField
                    key={fieldId}
                    fieldId={fieldId as FieldId}
                    label={label}
                    type={type}
                    options={options}
                    error={errors[fieldId as FieldId]}
                    register={register}
                  />
                );
            }
          },
        )}

        <div className="mt-6 flex items-center justify-end gap-x-6">
          <Button
            type="submit"
            className="text-white/90 rounded bg-sky-600 px-4 py-2 text-sm data-active:bg-sky-700 data-hover:bg-sky-500"
          >
            {submitLabel}
          </Button>
        </div>
      </Fieldset>
    </form>
  );
}
