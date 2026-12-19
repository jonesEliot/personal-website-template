"use client";

import { useId, useRef, type ReactNode } from "react";
import Button from "@/components/Button";

type EditFormProps = {
  name: string;
  action: (form: FormData) => Promise<void>;
  children: ReactNode;
};

// Bouton "Modifier" qui ouvre un formulaire par-dessus la page
export default function EditForm({ name, action, children }: EditFormProps) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);

  async function save(form: FormData) {
    await action(form);
    formRef.current?.hidePopover();
  }

  return (
    <>
      <Button popoverTarget={id} aria-label={`Modifier ${name}`}>
        Modifier
      </Button>

      <form
        ref={formRef}
        id={id}
        popover="auto"
        action={save}
        aria-label={`Modifier ${name}`}
        // Oublie ce qui a été tapé sans être enregistré
        onBeforeToggle={() => formRef.current?.reset()}
        className="m-auto w-11/12 max-w-md flex-col gap-4 rounded-xl bg-indigo-900 p-6 text-base text-white backdrop:bg-black/60 open:flex dark:bg-zinc-900"
      >
        {children}
        <div className="flex gap-2">
          <Button type="submit">Enregistrer</Button>
          <Button popoverTarget={id} popoverTargetAction="hide">
            Annuler
          </Button>
        </div>
      </form>
    </>
  );
}
