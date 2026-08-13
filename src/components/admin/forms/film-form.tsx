import { FestivalEdition, Film } from "@prisma/client";
import { createFilm, updateFilm } from "@/lib/actions/cms";
import { toDateTimeInput } from "@/lib/dates";
import { ActionForm } from "@/components/admin/action-form";
import { AreaField, CheckField, Field, SelectField } from "@/components/admin/field";
import { SeoFields } from "@/components/admin/forms/seo-fields";
import { editionOptions, filmCategoryOptions, publishOptions } from "@/components/admin/forms/shared";
import { RichTextField } from "@/components/admin/rich-text-field";
import { SlugFields } from "@/components/admin/slug-fields";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function FilmForm({ film, editions }: { film?: Film; editions: FestivalEdition[] }) {
  const action = film ? updateFilm.bind(null, film.id) : createFilm;

  return (
    <ActionForm action={action} className="max-w-3xl">
      <SlugFields
        titleLabel="Title"
        titleName="title"
        slugName="slug"
        defaultTitle={film?.title}
        defaultSlug={film?.slug}
      />
      <Field label="Original title" name="originalTitle" defaultValue={film?.originalTitle} />
      <AreaField label="Short description" name="shortDescription" defaultValue={film?.shortDescription} rows={3} maxLength={300} />
      <div className="space-y-2">
        <Label>Synopsis</Label>
        <RichTextField name="synopsis" defaultValue={film?.synopsis} placeholder="Write the film synopsis…" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Director" name="director" defaultValue={film?.director} />
        <Field label="Year" name="year" type="number" min={1895} max={2100} defaultValue={film?.year} />
        <Field label="Runtime (min)" name="runtime" type="number" min={1} max={600} defaultValue={film?.runtime} />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Country" name="country" defaultValue={film?.country} />
        <Field label="Language" name="language" defaultValue={film?.language} />
        <Field label="Subtitles" name="subtitleLanguage" defaultValue={film?.subtitleLanguage} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Genre" name="genre" defaultValue={film?.genre} />
        <SelectField label="Category" name="category" defaultValue={film?.category} options={filmCategoryOptions} />
      </div>
      <Field label="Poster URL" name="poster" type="url" defaultValue={film?.poster} hint="Paste a media library URL or an external image URL." />
      <Field label="Backdrop URL" name="backdrop" type="url" defaultValue={film?.backdrop} />
      <Field label="Trailer URL" name="trailerUrl" type="url" defaultValue={film?.trailerUrl} />
      <AreaField label="Cast" name="cast" defaultValue={film?.cast} rows={2} />
      <AreaField label="Awards" name="awards" defaultValue={film?.awards} rows={2} />
      <SelectField label="Festival edition" name="festivalEditionId" defaultValue={film?.festivalEditionId} options={editionOptions(editions)} />
      <SelectField label="Status" name="status" defaultValue={film?.status} options={publishOptions} />
      <Field label="Schedule publish at" name="scheduledAt" type="datetime-local" defaultValue={toDateTimeInput(film?.scheduledAt)} />
      <SeoFields title={film?.seoTitle} description={film?.seoDescription} />
      <CheckField label="Feature on homepage" name="featured" defaultChecked={film?.featured} />
      <Button type="submit">{film ? "Save film" : "Create film"}</Button>
    </ActionForm>
  );
}
