import { FestivalEdition } from "@prisma/client";
import {
  eventTypeLabels,
  festivalStatusLabels,
  filmCategoryLabels,
  publishStatusLabels,
  screeningStatusLabels,
  sponsorTierLabels,
} from "@/lib/labels";

export function optionsFrom(record: Record<string, string>) {
  return Object.entries(record).map(([value, label]) => ({ value, label }));
}

export const publishOptions = optionsFrom(publishStatusLabels);
export const filmCategoryOptions = optionsFrom(filmCategoryLabels);
export const eventTypeOptions = optionsFrom(eventTypeLabels);
export const festivalStatusOptions = optionsFrom(festivalStatusLabels);
export const screeningStatusOptions = optionsFrom(screeningStatusLabels);
export const sponsorTierOptions = optionsFrom(sponsorTierLabels);

export function editionOptions(editions: FestivalEdition[]) {
  return [
    { value: "", label: "No edition" },
    ...editions.map((edition) => ({ value: edition.id, label: edition.name })),
  ];
}
