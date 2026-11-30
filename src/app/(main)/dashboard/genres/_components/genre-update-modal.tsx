import { createPortal } from "react-dom";
import { Controller, type UseFormReturn } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import type { GenreUpdateInput } from "@/schemas/genre-schema";

import { useGenreActionContext } from "../_contexts/genre-action-context";

interface UpdateModalProps {
  updateId?: string;
  genreUpdateForm: UseFormReturn<GenreUpdateInput>;
}

export function GenreUpdateModal({ updateId, genreUpdateForm }: UpdateModalProps) {
  const { control } = genreUpdateForm;
  const { closeUpdateModal, onUpdate, isUpdating } = useGenreActionContext();
  return (
    updateId &&
    createPortal(
      <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/10 p-4 supports-backdrop-filter:backdrop-blur-xs">
        <div className="w-full max-w-md overflow-hidden rounded-lg border border-white/10 bg-background shadow-2xl">
          <div className="flex flex-col gap-y-5 p-6">
            <div>
              <Controller
                control={control}
                name="name"
                render={({ field, fieldState }) => (
                  <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                    <Input
                      {...field}
                      id="genre"
                      type="text"
                      placeholder="Comedy, Romance"
                      className="h-10"
                      autoComplete="off"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              <Button variant="outline" className="h-10 w-fit px-5" onClick={closeUpdateModal} disabled={isUpdating}>
                Cancel
              </Button>
              <Button className="h-10 min-w-40" onClick={onUpdate} disabled={isUpdating}>
                {isUpdating ? <Spinner /> : "Save Changes"}
              </Button>
            </div>
          </div>
        </div>
      </div>,
      document.body,
    )
  );
}
