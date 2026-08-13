"use client";

import { useActionState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";

type State = { error?: string } | null;

export function ActionForm({
  action,
  children,
  className,
  encType,
}: {
  action: (state: State, formData: FormData) => Promise<State>;
  children: React.ReactNode;
  className?: string;
  encType?: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);

  return (
    <form action={formAction} className={className} encType={encType}>
      {state?.error ? (
        <Alert variant="destructive" className="mb-4">
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      ) : null}
      <fieldset disabled={pending} className="min-w-0 space-y-6">
        {children}
      </fieldset>
    </form>
  );
}
