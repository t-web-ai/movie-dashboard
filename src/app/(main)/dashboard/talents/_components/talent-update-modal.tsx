import { useMemo, useRef } from "react";

import { createPortal } from "react-dom";
import { Controller, type UseFormReturn, useWatch } from "react-hook-form";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import type { TalentUpdateInput } from "@/schemas/talent-schema";

import { useTalentActionContext } from "../_contexts/talent-action-context";

interface UpdateModalProps {
  updateId?: string;
  talentUpdateForm: UseFormReturn<TalentUpdateInput>;
  exisitingProfilePreview?: string;
}

export function TalentUpdateModal({ updateId, talentUpdateForm, exisitingProfilePreview }: UpdateModalProps) {
  const { control } = talentUpdateForm;
  const avatarText = useWatch({ control, name: "name" }).charAt(0).toUpperCase() || "?";
  const pickedProfile = useWatch({ control, name: "image" });
  const pickedProfilePreview = useMemo(() => {
    if (pickedProfile) {
      return URL.createObjectURL(pickedProfile);
    }
  }, [pickedProfile]);

  const { closeUpdateModal, onUpdate, isUpdating } = useTalentActionContext();
  const fileRef = useRef<HTMLInputElement>(null);

  function pickFile() {
    fileRef.current?.click();
  }

  return (
    updateId &&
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
                          <AvatarImage alt={avatarText} src={pickedProfilePreview ?? exisitingProfilePreview} />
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
              <Button variant="outline" className="h-10 w-fit px-5" onClick={closeUpdateModal} disabled={isUpdating}>
                Cancel
              </Button>
              <Button className="h-10 min-w-36" onClick={onUpdate} disabled={isUpdating}>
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
