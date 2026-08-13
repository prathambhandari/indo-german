"use client";

import { useState } from "react";
import { slugify } from "@/lib/slug";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SlugFields({
  titleLabel,
  titleName,
  slugName,
  defaultTitle,
  defaultSlug,
}: {
  titleLabel: string;
  titleName: string;
  slugName: string;
  defaultTitle?: string;
  defaultSlug?: string;
}) {
  const [title, setTitle] = useState(defaultTitle ?? "");
  const [slug, setSlug] = useState(defaultSlug ?? "");
  const [manual, setManual] = useState(Boolean(defaultSlug));

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor={titleName}>
          {titleLabel}
          <span className="text-destructive"> *</span>
        </Label>
        <Input
          id={titleName}
          name={titleName}
          required
          minLength={2}
          maxLength={160}
          className="h-10"
          value={title}
          onChange={(event) => {
            const next = event.target.value;
            setTitle(next);
            if (!manual) setSlug(slugify(next));
          }}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={slugName}>Slug</Label>
        <Input
          id={slugName}
          name={slugName}
          required
          minLength={2}
          maxLength={80}
          pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
          title="Lowercase letters, numbers, and hyphens only"
          className="h-10"
          value={slug}
          onChange={(event) => {
            setManual(true);
            setSlug(event.target.value);
          }}
        />
        <p className="text-xs text-muted-foreground">Used in the public URL. Lowercase letters, numbers, and hyphens only.</p>
      </div>
    </div>
  );
}
