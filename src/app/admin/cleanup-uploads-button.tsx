"use client";

import { useFormStatus } from "react-dom";
import { cleanupOrphanUploads } from "@/app/admin/actions";
import { Icon } from "@/components/icon";
import { Button } from "@/components/button";

function CleanupSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full px-4 py-3 disabled:cursor-wait disabled:opacity-60 sm:w-auto">
      <Icon name={pending ? "refresh" : "trash"} className={`size-4 ${pending ? "animate-spin" : ""}`} />
      {pending ? "Limpiando…" : "Limpiar fotos sin uso"}
    </Button>
  );
}

export function CleanupUploadsButton() {
  return (
    <form
      action={cleanupOrphanUploads}
      onSubmit={(event) => {
        if (!confirm("Se borrarán las fotos y planos subidos hace más de 24 horas que no pertenecen a ninguna propiedad. ¿Continuar?")) event.preventDefault();
      }}
      className="col-span-2 w-full sm:w-auto"
    >
      <CleanupSubmitButton />
    </form>
  );
}
