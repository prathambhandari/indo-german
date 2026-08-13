"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { createCategory, deleteCategory, updateCategory } from "@/lib/actions/cms";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type CategoryItem = { id: string; name: string; slug: string };

export function CategoryManager({ categories }: { categories: CategoryItem[] }) {
  const [createState, createAction, creating] = useActionState(createCategory, null);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!createState?.error) formRef.current?.reset();
  }, [createState]);

  return (
    <div className="space-y-4">
      {(createState?.error || error) && (
        <Alert variant="destructive">
          <AlertDescription>{createState?.error || error}</AlertDescription>
        </Alert>
      )}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <EditablePill key={category.id} category={category} onError={setError} />
        ))}
      </div>
      <form ref={formRef} action={createAction} className="flex w-full flex-col gap-2 sm:max-w-md sm:flex-row">
        <Input
          name="name"
          required
          minLength={2}
          maxLength={40}
          placeholder="Add a category"
          className="h-10 min-w-0 flex-1"
        />
        <Button type="submit" disabled={creating} className="sm:shrink-0">
          {creating ? "Adding…" : "Add"}
        </Button>
      </form>
      <p className="text-xs text-muted-foreground">
        Click a pill to rename it. Remove one with the ×. Articles in a deleted category move to the next one.
      </p>
    </div>
  );
}

function EditablePill({
  category,
  onError,
}: {
  category: CategoryItem;
  onError: (message: string | null) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [updateState, updateAction, updating] = useActionState(updateCategory.bind(null, category.id), null);
  const [deleteState, deleteAction, deleting] = useActionState(async () => deleteCategory(category.id), null);

  useEffect(() => {
    onError(updateState?.error || deleteState?.error || null);
  }, [deleteState, onError, updateState]);

  if (editing) {
    return (
      <form
        action={async (formData) => {
          await updateAction(formData);
          setEditing(false);
        }}
        className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center"
      >
        <Input
          name="name"
          required
          minLength={2}
          maxLength={40}
          defaultValue={category.name}
          className="h-9 min-w-0 sm:w-40"
          autoFocus
        />
        <div className="flex gap-2">
          <Button type="submit" size="sm" disabled={updating}>
            Save
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={() => setEditing(false)}>
            Cancel
          </Button>
        </div>
      </form>
    );
  }

  return (
    <span className="inline-flex max-w-full items-center gap-1 rounded-full border bg-muted/50 px-3 py-1.5 text-sm">
      <button type="button" onClick={() => setEditing(true)} className="min-w-0 truncate font-medium">
        {category.name}
      </button>
      <form
        action={async () => {
          if (window.confirm(`Delete “${category.name}”?`)) {
            await deleteAction();
          }
        }}
      >
        <button
          type="submit"
          disabled={deleting}
          className="rounded-full p-1 text-muted-foreground hover:bg-background hover:text-foreground disabled:opacity-50"
          aria-label={`Delete ${category.name}`}
        >
          <X className="size-3.5" />
        </button>
      </form>
    </span>
  );
}

export function CategorySelectPills({
  name,
  categories,
  defaultValue,
}: {
  name: string;
  categories: CategoryItem[];
  defaultValue?: string;
}) {
  const [items, setItems] = useState(categories);
  const [selected, setSelected] = useState(defaultValue ?? categories[0]?.slug ?? "");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setItems(categories);
  }, [categories]);

  const add = async () => {
    const next = draft.trim();
    if (next.length < 2 || pending) return;
    setPending(true);
    const formData = new FormData();
    formData.set("name", next);
    const result = await createCategory(null, formData);
    setPending(false);
    if (result?.error) {
      setError(result.error);
      return;
    }
    if (result?.category) {
      setItems((current) =>
        current.some((item) => item.id === result.category!.id) ? current : [...current, result.category!],
      );
      setSelected(result.category.slug);
      setDraft("");
      setError(null);
    }
  };

  const remove = async (category: CategoryItem) => {
    if (pending || !window.confirm(`Delete “${category.name}”?`)) return;
    setPending(true);
    const result = await deleteCategory(category.id);
    setPending(false);
    if (result?.error) {
      setError(result.error);
      return;
    }
    const remaining = items.filter((item) => item.id !== category.id);
    setItems(remaining);
    if (selected === category.slug) {
      setSelected(remaining[0]?.slug ?? "");
    }
    setError(null);
  };

  return (
    <div className="space-y-2">
      <input type="hidden" name={name} value={selected} />
      {error ? (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        {items.map((category) => {
          const active = selected === category.slug;
          return (
            <span
              key={category.id}
              className={cn(
                "inline-flex max-w-full items-center gap-1 rounded-full border px-3 py-1.5 text-sm transition-colors",
                active ? "border-foreground bg-foreground text-background" : "bg-muted/40 hover:bg-muted",
              )}
            >
              <button
                type="button"
                onClick={() => setSelected(category.slug)}
                className="min-w-0 truncate"
              >
                {category.name}
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => remove(category)}
                className={cn(
                  "rounded-full p-1 disabled:opacity-50",
                  active ? "text-background/80 hover:bg-background/15 hover:text-background" : "text-muted-foreground hover:bg-background hover:text-foreground",
                )}
                aria-label={`Delete ${category.name}`}
              >
                <X className="size-3.5" />
              </button>
            </span>
          );
        })}
        <div className="flex min-w-0 flex-1 basis-full gap-2 sm:basis-56 sm:flex-none">
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                void add();
              }
            }}
            minLength={2}
            maxLength={40}
            placeholder="New category"
            className="h-9 min-w-0 flex-1 sm:w-40 sm:flex-none"
          />
          <Button type="button" size="sm" disabled={pending || draft.trim().length < 2} onClick={() => void add()}>
            {pending ? "…" : "Add"}
          </Button>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Tap a pill to use it. Add a new one, or remove one with ×.</p>
    </div>
  );
}

export function TagPills({ name, defaultValue }: { name: string; defaultValue?: string }) {
  const [tags, setTags] = useState(
    () =>
      (defaultValue ?? "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
  );
  const [draft, setDraft] = useState("");

  const add = () => {
    const next = draft.trim().replace(/^#/, "");
    if (!next || tags.includes(next)) {
      setDraft("");
      return;
    }
    setTags([...tags, next]);
    setDraft("");
  };

  return (
    <div className="space-y-2">
      <input type="hidden" name={name} value={tags.join(", ")} />
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <span key={tag} className="inline-flex max-w-full items-center gap-1 rounded-full border bg-muted/50 px-3 py-1.5 text-sm">
            <span className="min-w-0 truncate">{tag}</span>
            <button
              type="button"
              className="rounded-full p-1 text-muted-foreground hover:text-foreground"
              aria-label={`Remove ${tag}`}
              onClick={() => setTags(tags.filter((item) => item !== tag))}
            >
              <X className="size-3.5" />
            </button>
          </span>
        ))}
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === ",") {
              event.preventDefault();
              add();
            }
          }}
          placeholder="Type a tag and press Enter"
          className="h-9 min-w-0 flex-1 basis-full sm:basis-56 sm:flex-none"
        />
      </div>
    </div>
  );
}
