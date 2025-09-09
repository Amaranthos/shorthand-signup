import type { FieldError } from "react-hook-form";

export function ErrorMessage({ error }: { error: FieldError | undefined }) {
  // TODO: Better calc for min-height here to prevent elements jumping when error messages pop in
  return (
    <div aria-live="polite" className="text-sm min-h-[1.25em] text-red-500">
      {(error && error.message) || null}
    </div>
  );
}
