import { useMemo, useRef } from "react";

import { createPortal } from "react-dom";
import { Controller, type UseFormReturn, useWatch } from "react-hook-form";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import type { TalentCreateInput } from "@/schemas/talent-schema";

interface CreateModalProps {
  isOpen: boolean;
  closeModal: () => void;
  onCreate: () => Promise<void>;
  isCreating: boolean;
  talentCreateForm: UseFormReturn<TalentCreateInput>;
}

export function TalentCreateModal({ isOpen, closeModal, onCreate, isCreating, talentCreateForm }: CreateModalProps) {
  const { control } = talentCreateForm;
  const avatarText = useWatch({ control, name: "name" }).charAt(0).toUpperCase() || "?";
  const pickedProfile = useWatch({ control, name: "image" });
  const pickedProfilePreview = useMemo(() => {
    if (pickedProfile) {
      return URL.createObjectURL(pickedProfile);
    }
  }, [pickedProfile]);

  const fileRef = useRef<HTMLInputElement>(null);

  function pickFile() {
    fileRef.current?.click();
  }
  return (
    isOpen &&
    createPortal(
      <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/10 p-4 supports-backdrop-filter:backdrop-blur-xs">
        <div className="w-full max-w-md overflow-hidden rounded-lg border border-white/10 bg-background shadow-2xl">
          <div className="flex flex-col gap-y-5 p-6">
            <div>
              <Controller
                control={control}
                name="image"
                render={({ field, fieldState }) => {
                  function removeFile() {
                    field.onChange();
                  }

                  return (
                    <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                      <div className="flex flex-col gap-y-5">
                        <Avatar className="h-20 w-20 overflow-hidden">
                          <AvatarImage alt={avatarText} src={pickedProfilePreview} />
                          <AvatarFallback className="text-2xl">{avatarText}</AvatarFallback>
                        </Avatar>
                        <div className="flex justify-start gap-x-2">
                          <Button onClick={pickFile} className="h-10 w-fit px-5">
                            Pick
                          </Button>
                          <Button
                            onClick={removeFile}
                            disabled={!pickedProfilePreview}
                            variant="destructive"
                            className="h-10 w-fit px-5"
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                      <Input
                        id="image"
                        type="file"
                        ref={fileRef}
                        className="h-10"
                        accept="image/png,image/webp,image/jpeg"
                        hidden
                        onChange={(event) => {
                          field.onChange(event.target.files?.[0] ?? null);
                          event.target.value = "";
                        }}
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  );
                }}
              />
            </div>
            <div>
              <Controller
                control={control}
                name="name"
                render={({ field, fieldState }) => (
                  <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                    <Input
                      {...field}
                      id="talent"
                      type="text"
                      placeholder="John Doe"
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
              <Button variant="outline" className="h-10 w-fit px-5" onClick={closeModal} disabled={isCreating}>
                Cancel
              </Button>
              <Button className="h-10 min-w-40" onClick={onCreate} disabled={isCreating}>
                {isCreating ? <Spinner /> : "Create Talent"}
              </Button>
            </div>
          </div>
        </div>
      </div>,
      document.body,
    )
  );
}
