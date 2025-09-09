import { Header } from "./Header";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type FormEventHandler,
} from "react";
import { fields, pages, type FieldId, type Fields } from "./Fields";
import { Page } from "./Page";
import { Button } from "@headlessui/react";

export function App() {
  const [responses, setResponses] = useState<Partial<Fields>>({});
  const [currentPage, setCurrentPage] = useState(0);

  const hasPagesRemaining = currentPage < pages.length;

  const pagedFields = useMemo(
    () =>
      hasPagesRemaining
        ? Object.fromEntries(
            Object.entries(fields).filter(([fieldId]) =>
              pages[currentPage].includes(fieldId as FieldId),
            ),
          )
        : null,
    [currentPage],
  );

  const updateResponses = useCallback(
    (newResponses: Partial<Fields>) => {
      setResponses((currentResponses) => ({
        ...currentResponses,
        ...newResponses,
      }));
      setCurrentPage((curr) => curr + 1);
    },
    [setResponses],
  );

  return (
    <>
      <Header />
      <div className="w-full max-w-lg px-4 mx-auto mb-10 text-gray-900 dark:text-white/80">
        {pagedFields ? (
          <Page
            submitLabel={currentPage < pages.length - 1 ? "Next" : "Review"}
            fields={pagedFields}
            updateResponses={updateResponses}
          />
        ) : (
          <Review responses={responses as Fields} />
        )}
      </div>
    </>
  );
}

function Review({ responses }: { responses: Fields }) {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // NOTE: Logging response per exercise
    console.log(responses);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl bg-gray-800/5 dark:bg-white/5 p-6"
    >
      <div className="grid grid-cols-2 gap-x-2 space-y-4 ">
        {Object.entries(responses)
          .filter(
            ([fieldId]) =>
              !["password", "tnc", "mailingList"].includes(fieldId),
          )
          .map(([fieldId, value]) => {
            return (
              <>
                <span className="text-sm/6 font-medium">
                  {fields[fieldId as FieldId].label}
                </span>
                <span className="text-sm/6 font-light">{value}</span>
              </>
            );
          })}
      </div>

      {/* NOTE: Some special casing for checkbox responses, could be better to filter 'fields' by type checkbox/boolean to determine these */}
      {responses["tnc"] ? (
        <p className="text-sm/6 font-medium">{fields["tnc"].label}</p>
      ) : null}
      {responses["mailingList"] ? (
        <p className="text-sm/6 font-medium">{fields["mailingList"].label}</p>
      ) : null}

      <div className="mt-6 flex items-center justify-end gap-x-6">
        <Button
          type="submit"
          className="text-white/90 rounded bg-sky-600 px-4 py-2 text-sm data-active:bg-sky-700 data-hover:bg-sky-500"
        >
          Submit
        </Button>
      </div>
    </form>
  );
}
