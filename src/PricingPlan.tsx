import { Field, Label, RadioGroup, Radio } from "@headlessui/react";
import { useCallback, useEffect, type HTMLInputTypeAttribute } from "react";
import type {
  RegisterOptions,
  FieldError,
  UseFormRegisterReturn,
  UseFormSetValue,
  UseFormWatch,
  UseFormClearErrors,
  UseFormRegister,
} from "react-hook-form";
import type { FieldId, Fields } from "./Fields";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { ErrorMessage } from "./ErrorMessage";

type PricingPlanProps = {
  fieldId: FieldId;
  label: string;
  options: Partial<RegisterOptions<Fields, FieldId>>;
  radioOptions: Record<string, any>;
  error: FieldError | undefined;
  setValue: UseFormSetValue;
  clearErrors: UseFormClearErrors;
  watch: UseFormWatch;
  register: UseFormRegister;
};

// TODO: At rtl tests
export function PricingPlan({
  fieldId,
  label,
  options,
  radioOptions,
  error,
  setValue,
  clearErrors,
  watch,
  register,
}: PricingPlanProps) {
  const selected = watch(fieldId);

  useEffect(() => {
    register(fieldId, options);
  }, [register, options, fieldId]);

  const onChange = useCallback(
    (value) => {
      setValue(fieldId, value);
      clearErrors(fieldId);
    },
    [setValue, fieldId],
  );

  return (
    <div className="mt-3">
      <Label className="text-sm/6 font-medium">{label}</Label>
      <RadioGroup
        value={selected}
        onChange={onChange}
        className="space-y-2 aria-invalid:outline-2 aria-invalid:-outline-offset-2  aria-invalid:outline-red-400/75 aria-invalid:dark:outline-red-400/75"
        aria-label={label}
        aria-invalid={!!error}
      >
        {radioOptions.map(({ value, desc, price }) => {
          return (
            <Field key={value}>
              <Radio value={value} className={radioClassName}>
                <div className="flex w-full items-center justify-between">
                  <div className="text-sm/6">
                    <p className="font-semibold ">{value}</p>
                    <div className="flex gap-2 text-gray-900/50 dark:text-white/50">
                      <div>{desc}</div>
                      <div aria-hidden="true">&middot;</div>
                      <div>{price}</div>
                    </div>
                  </div>
                  <CheckCircleIcon className="size-6 fill-white opacity-0 transition group-data-checked:opacity-100" />
                </div>
              </Radio>
            </Field>
          );
        })}
      </RadioGroup>
      <ErrorMessage error={error} />
    </div>
  );
}

const radioClassName =
  "group relative flex cursor-pointer rounded-lg bg-gray-800/5 dark:bg-white/5 px-5 py-4 shadow-md transition focus:not-data-focus:outline-none data-checked:bg-gray-800/20 data-checked:dark:bg-white/10 data-focus:outline data-focus:outline-white";
