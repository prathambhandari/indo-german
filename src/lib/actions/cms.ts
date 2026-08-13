"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hash } from "bcryptjs";
import { Role } from "@prisma/client";
import { prisma } from "@/lib/db";
import { auth } from "@/auth";
import { canManageContent, canManageSettings, canManageUsers } from "@/lib/auth/guards";
import { bool, dateValue, firstError, int, text } from "@/lib/form";
import { resolvePublishFields } from "@/lib/publish";
import { sanitizeHtml } from "@/lib/html";
import { slugify } from "@/lib/slug";
import {
  articleSchema,
  categorySchema,
  eventSchema,
  festivalSchema,
  filmSchema,
  heroSchema,
  personSchema,
  screeningSchema,
  settingsSchema,
  sponsorSchema,
  userSchema,
  venueSchema,
} from "@/lib/validations/cms";

type ActionState = {
  error?: string;
  category?: { id: string; name: string; slug: string };
} | null;

async function actor() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  return session.user;
}

async function log(userId: string, action: string, entity: string, entityId: string) {
  await prisma.auditLog.create({ data: { userId, action, entity, entityId } });
}

function revalidatePublic(...paths: string[]) {
  for (const path of paths) revalidatePath(path);
  revalidatePath("/");
}

export async function createFestival(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage festivals." };
  const parsed = festivalSchema.safeParse({
    name: text(formData, "name"),
    year: int(formData, "year"),
    slug: text(formData, "slug") || slugify(text(formData, "name")),
    description: sanitizeHtml(text(formData, "description")),
    startDate: dateValue(formData, "startDate"),
    endDate: dateValue(formData, "endDate"),
    heroImage: text(formData, "heroImage"),
    logo: text(formData, "logo"),
    status: text(formData, "status") || "DRAFT",
    published: bool(formData, "published"),
    featured: bool(formData, "featured"),
    seoTitle: text(formData, "seoTitle"),
    seoDescription: text(formData, "seoDescription"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const created = await prisma.festivalEdition.create({ data: parsed.data });
  await log(user.id, "created", "FestivalEdition", created.id);
  revalidatePublic("/about");
  redirect("/admin/festivals");
}

export async function updateFestival(id: string, _: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage festivals." };
  const parsed = festivalSchema.safeParse({
    name: text(formData, "name"),
    year: int(formData, "year"),
    slug: text(formData, "slug") || slugify(text(formData, "name")),
    description: sanitizeHtml(text(formData, "description")),
    startDate: dateValue(formData, "startDate"),
    endDate: dateValue(formData, "endDate"),
    heroImage: text(formData, "heroImage"),
    logo: text(formData, "logo"),
    status: text(formData, "status") || "DRAFT",
    published: bool(formData, "published"),
    featured: bool(formData, "featured"),
    seoTitle: text(formData, "seoTitle"),
    seoDescription: text(formData, "seoDescription"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  await prisma.festivalEdition.update({ where: { id }, data: parsed.data });
  await log(user.id, "updated", "FestivalEdition", id);
  revalidatePublic("/about");
  redirect("/admin/festivals");
}

export async function deleteFestival(id: string) {
  const user = await actor();
  if (!canManageContent(user.role)) return;
  await prisma.festivalEdition.delete({ where: { id } });
  await log(user.id, "deleted", "FestivalEdition", id);
  revalidatePublic("/about");
  redirect("/admin/festivals");
}

function filmPayload(formData: FormData) {
  return filmSchema.safeParse({
    title: text(formData, "title"),
    originalTitle: text(formData, "originalTitle"),
    slug: text(formData, "slug") || slugify(text(formData, "title")),
    shortDescription: text(formData, "shortDescription"),
    synopsis: sanitizeHtml(text(formData, "synopsis")),
    director: text(formData, "director"),
    year: int(formData, "year"),
    runtime: int(formData, "runtime"),
    country: text(formData, "country"),
    language: text(formData, "language"),
    subtitleLanguage: text(formData, "subtitleLanguage"),
    genre: text(formData, "genre"),
    category: text(formData, "category") || "FEATURE",
    poster: text(formData, "poster"),
    backdrop: text(formData, "backdrop"),
    trailerUrl: text(formData, "trailerUrl"),
    websiteUrl: text(formData, "websiteUrl"),
    cast: text(formData, "cast"),
    crew: text(formData, "crew"),
    awards: text(formData, "awards"),
    contentRating: text(formData, "contentRating"),
    featured: bool(formData, "featured"),
    status: text(formData, "status") || "DRAFT",
    scheduledAt: dateValue(formData, "scheduledAt"),
    seoTitle: text(formData, "seoTitle"),
    seoDescription: text(formData, "seoDescription"),
    ogImage: text(formData, "ogImage"),
    festivalEditionId: text(formData, "festivalEditionId") || undefined,
  });
}

export async function createFilm(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage films." };
  const parsed = filmPayload(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const publish = resolvePublishFields(parsed.data.status, parsed.data.scheduledAt);
  const created = await prisma.film.create({
    data: { ...parsed.data, ...publish, createdById: user.id },
  });
  await log(user.id, "created", "Film", created.id);
  revalidatePublic("/films", `/films/${created.slug}`);
  redirect("/admin/films");
}

export async function updateFilm(id: string, _: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage films." };
  const parsed = filmPayload(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const publish = resolvePublishFields(parsed.data.status, parsed.data.scheduledAt);
  const updated = await prisma.film.update({
    where: { id },
    data: { ...parsed.data, ...publish },
  });
  await log(user.id, "updated", "Film", id);
  revalidatePublic("/films", `/films/${updated.slug}`, "/schedule");
  redirect("/admin/films");
}

export async function deleteFilm(id: string) {
  const user = await actor();
  if (!canManageContent(user.role)) return;
  const film = await prisma.film.delete({ where: { id } });
  await log(user.id, "deleted", "Film", id);
  revalidatePublic("/films", `/films/${film.slug}`, "/schedule");
  redirect("/admin/films");
}

export async function createScreening(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage screenings." };
  const parsed = screeningSchema.safeParse({
    filmId: text(formData, "filmId"),
    venueId: text(formData, "venueId"),
    festivalEditionId: text(formData, "festivalEditionId") || undefined,
    date: dateValue(formData, "date"),
    startTime: text(formData, "startTime"),
    endTime: text(formData, "endTime"),
    screenNumber: text(formData, "screenNumber"),
    ticketUrl: text(formData, "ticketUrl"),
    registrationUrl: text(formData, "registrationUrl"),
    capacity: int(formData, "capacity"),
    status: text(formData, "status") || "SCHEDULED",
    notes: text(formData, "notes"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const created = await prisma.screening.create({ data: parsed.data });
  const film = await prisma.film.findUnique({ where: { id: created.filmId } });
  await log(user.id, "created", "Screening", created.id);
  revalidatePublic("/schedule", film ? `/films/${film.slug}` : "/films");
  redirect("/admin/screenings");
}

export async function updateScreening(id: string, _: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage screenings." };
  const parsed = screeningSchema.safeParse({
    filmId: text(formData, "filmId"),
    venueId: text(formData, "venueId"),
    festivalEditionId: text(formData, "festivalEditionId") || undefined,
    date: dateValue(formData, "date"),
    startTime: text(formData, "startTime"),
    endTime: text(formData, "endTime"),
    screenNumber: text(formData, "screenNumber"),
    ticketUrl: text(formData, "ticketUrl"),
    registrationUrl: text(formData, "registrationUrl"),
    capacity: int(formData, "capacity"),
    status: text(formData, "status") || "SCHEDULED",
    notes: text(formData, "notes"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  await prisma.screening.update({ where: { id }, data: parsed.data });
  await log(user.id, "updated", "Screening", id);
  revalidatePublic("/schedule");
  redirect("/admin/screenings");
}

export async function deleteScreening(id: string) {
  const user = await actor();
  if (!canManageContent(user.role)) return;
  await prisma.screening.delete({ where: { id } });
  await log(user.id, "deleted", "Screening", id);
  revalidatePublic("/schedule");
  redirect("/admin/screenings");
}

function eventPayload(formData: FormData) {
  return eventSchema.safeParse({
    title: text(formData, "title"),
    slug: text(formData, "slug") || slugify(text(formData, "title")),
    eventType: text(formData, "eventType") || "OTHER",
    description: sanitizeHtml(text(formData, "description")),
    shortDescription: text(formData, "shortDescription"),
    image: text(formData, "image"),
    startDate: dateValue(formData, "startDate"),
    startTime: text(formData, "startTime"),
    endDate: dateValue(formData, "endDate"),
    endTime: text(formData, "endTime"),
    venueId: text(formData, "venueId") || undefined,
    festivalEditionId: text(formData, "festivalEditionId") || undefined,
    registrationUrl: text(formData, "registrationUrl"),
    ticketUrl: text(formData, "ticketUrl"),
    capacity: int(formData, "capacity"),
    featured: bool(formData, "featured"),
    status: text(formData, "status") || "DRAFT",
    eventStatus: text(formData, "eventStatus") || "SCHEDULED",
    scheduledAt: dateValue(formData, "scheduledAt"),
    seoTitle: text(formData, "seoTitle"),
    seoDescription: text(formData, "seoDescription"),
    personIds: formData.getAll("personIds").map(String).filter(Boolean),
  });
}

export async function createEvent(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage events." };
  const parsed = eventPayload(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const { personIds, ...data } = parsed.data;
  const publish = resolvePublishFields(data.status, data.scheduledAt);
  const created = await prisma.event.create({
    data: {
      ...data,
      ...publish,
      people: personIds?.length
        ? { create: personIds.map((personId) => ({ personId })) }
        : undefined,
    },
  });
  await log(user.id, "created", "Event", created.id);
  revalidatePublic("/events", `/events/${created.slug}`, "/schedule");
  redirect("/admin/events");
}

export async function updateEvent(id: string, _: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage events." };
  const parsed = eventPayload(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const { personIds, ...data } = parsed.data;
  const publish = resolvePublishFields(data.status, data.scheduledAt);
  await prisma.eventPerson.deleteMany({ where: { eventId: id } });
  const updated = await prisma.event.update({
    where: { id },
    data: {
      ...data,
      ...publish,
      people: personIds?.length
        ? { create: personIds.map((personId) => ({ personId })) }
        : undefined,
    },
  });
  await log(user.id, "updated", "Event", id);
  revalidatePublic("/events", `/events/${updated.slug}`, "/schedule");
  redirect("/admin/events");
}

export async function deleteEvent(id: string) {
  const user = await actor();
  if (!canManageContent(user.role)) return;
  const event = await prisma.event.delete({ where: { id } });
  await log(user.id, "deleted", "Event", id);
  revalidatePublic("/events", `/events/${event.slug}`, "/schedule");
  redirect("/admin/events");
}

function personPayload(formData: FormData) {
  return personSchema.safeParse({
    name: text(formData, "name"),
    slug: text(formData, "slug") || slugify(text(formData, "name")),
    photo: text(formData, "photo"),
    role: text(formData, "role"),
    shortBio: text(formData, "shortBio"),
    fullBio: sanitizeHtml(text(formData, "fullBio")),
    country: text(formData, "country"),
    website: text(formData, "website"),
    instagram: text(formData, "instagram"),
    linkedin: text(formData, "linkedin"),
    twitter: text(formData, "twitter"),
    featured: bool(formData, "featured"),
    status: text(formData, "status") || "DRAFT",
    seoTitle: text(formData, "seoTitle"),
    seoDescription: text(formData, "seoDescription"),
    festivalEditionId: text(formData, "festivalEditionId") || undefined,
  });
}

export async function createPerson(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage people." };
  const parsed = personPayload(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const created = await prisma.person.create({ data: parsed.data });
  await log(user.id, "created", "Person", created.id);
  revalidatePublic("/people", `/people/${created.slug}`);
  redirect("/admin/people");
}

export async function updatePerson(id: string, _: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage people." };
  const parsed = personPayload(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const updated = await prisma.person.update({ where: { id }, data: parsed.data });
  await log(user.id, "updated", "Person", id);
  revalidatePublic("/people", `/people/${updated.slug}`);
  redirect("/admin/people");
}

export async function deletePerson(id: string) {
  const user = await actor();
  if (!canManageContent(user.role)) return;
  const person = await prisma.person.delete({ where: { id } });
  await log(user.id, "deleted", "Person", id);
  revalidatePublic("/people", `/people/${person.slug}`);
  redirect("/admin/people");
}

function venuePayload(formData: FormData) {
  return venueSchema.safeParse({
    name: text(formData, "name"),
    slug: text(formData, "slug") || slugify(text(formData, "name")),
    description: sanitizeHtml(text(formData, "description")),
    address: text(formData, "address"),
    city: text(formData, "city"),
    country: text(formData, "country"),
    latitude: text(formData, "latitude"),
    longitude: text(formData, "longitude"),
    mapUrl: text(formData, "mapUrl"),
    image: text(formData, "image"),
    capacity: int(formData, "capacity"),
    contactEmail: text(formData, "contactEmail"),
    contactPhone: text(formData, "contactPhone"),
    festivalEditionId: text(formData, "festivalEditionId") || undefined,
  });
}

export async function createVenue(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage venues." };
  const parsed = venuePayload(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const created = await prisma.venue.create({ data: parsed.data });
  await log(user.id, "created", "Venue", created.id);
  revalidatePublic("/venues", `/venues/${created.slug}`);
  redirect("/admin/venues");
}

export async function updateVenue(id: string, _: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage venues." };
  const parsed = venuePayload(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const updated = await prisma.venue.update({ where: { id }, data: parsed.data });
  await log(user.id, "updated", "Venue", id);
  revalidatePublic("/venues", `/venues/${updated.slug}`);
  redirect("/admin/venues");
}

export async function deleteVenue(id: string) {
  const user = await actor();
  if (!canManageContent(user.role)) return;
  const venue = await prisma.venue.delete({ where: { id } });
  await log(user.id, "deleted", "Venue", id);
  revalidatePublic("/venues", `/venues/${venue.slug}`);
  redirect("/admin/venues");
}

function articlePayload(formData: FormData) {
  return articleSchema.safeParse({
    title: text(formData, "title"),
    slug: text(formData, "slug") || slugify(text(formData, "title")),
    excerpt: text(formData, "excerpt"),
    content: sanitizeHtml(text(formData, "content")),
    coverImage: text(formData, "coverImage"),
    category: text(formData, "category") || "news",
    tags: text(formData, "tags"),
    festivalEditionId: text(formData, "festivalEditionId") || undefined,
    status: text(formData, "status") || "DRAFT",
    scheduledAt: dateValue(formData, "scheduledAt"),
    seoTitle: text(formData, "seoTitle"),
    seoDescription: text(formData, "seoDescription"),
    ogImage: text(formData, "ogImage"),
    featured: bool(formData, "featured"),
  });
}

export async function createArticle(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  const parsed = articlePayload(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };
  if (parsed.data.status === "PUBLISHED" && user.role === Role.AUTHOR) {
    parsed.data.status = "IN_REVIEW";
  }
  const publish = resolvePublishFields(parsed.data.status, parsed.data.scheduledAt);
  const created = await prisma.article.create({
    data: { ...parsed.data, ...publish, authorId: user.id },
  });
  await log(user.id, "created", "Article", created.id);
  revalidatePublic("/articles", `/articles/${created.slug}`);
  redirect("/admin/articles");
}

export async function updateArticle(id: string, _: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  const existing = await prisma.article.findUnique({ where: { id } });
  if (!existing) return { error: "Article not found." };
  if (user.role === Role.AUTHOR && existing.authorId !== user.id) {
    return { error: "You can only edit your own articles." };
  }
  const parsed = articlePayload(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };
  if (parsed.data.status === "PUBLISHED" && user.role === Role.AUTHOR) {
    parsed.data.status = "IN_REVIEW";
  }
  const publish = resolvePublishFields(parsed.data.status, parsed.data.scheduledAt);
  const updated = await prisma.article.update({
    where: { id },
    data: { ...parsed.data, ...publish },
  });
  await log(user.id, "updated", "Article", id);
  revalidatePublic("/articles", `/articles/${updated.slug}`);
  redirect("/admin/articles");
}

export async function deleteArticle(id: string) {
  const user = await actor();
  const existing = await prisma.article.findUnique({ where: { id } });
  if (!existing) return;
  if (user.role === Role.AUTHOR && existing.authorId !== user.id) return;
  await prisma.article.delete({ where: { id } });
  await log(user.id, "deleted", "Article", id);
  revalidatePublic("/articles", `/articles/${existing.slug}`);
  redirect("/admin/articles");
}

export async function createSponsor(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage sponsors." };
  const parsed = sponsorSchema.safeParse({
    name: text(formData, "name"),
    logo: text(formData, "logo"),
    website: text(formData, "website"),
    description: text(formData, "description"),
    tier: text(formData, "tier") || "OTHER",
    sortOrder: int(formData, "sortOrder") ?? 0,
    featured: bool(formData, "featured"),
    published: bool(formData, "published"),
    festivalEditionId: text(formData, "festivalEditionId") || undefined,
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const created = await prisma.sponsor.create({ data: parsed.data });
  await log(user.id, "created", "Sponsor", created.id);
  revalidatePublic("/");
  redirect("/admin/sponsors");
}

export async function updateSponsor(id: string, _: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage sponsors." };
  const parsed = sponsorSchema.safeParse({
    name: text(formData, "name"),
    logo: text(formData, "logo"),
    website: text(formData, "website"),
    description: text(formData, "description"),
    tier: text(formData, "tier") || "OTHER",
    sortOrder: int(formData, "sortOrder") ?? 0,
    featured: bool(formData, "featured"),
    published: bool(formData, "published"),
    festivalEditionId: text(formData, "festivalEditionId") || undefined,
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  await prisma.sponsor.update({ where: { id }, data: parsed.data });
  await log(user.id, "updated", "Sponsor", id);
  revalidatePublic("/");
  redirect("/admin/sponsors");
}

export async function deleteSponsor(id: string) {
  const user = await actor();
  if (!canManageContent(user.role)) return;
  await prisma.sponsor.delete({ where: { id } });
  await log(user.id, "deleted", "Sponsor", id);
  revalidatePublic("/");
  redirect("/admin/sponsors");
}

function heroPayload(formData: FormData) {
  return heroSchema.safeParse({
    title: text(formData, "title"),
    subtitle: text(formData, "subtitle"),
    description: text(formData, "description"),
    backgroundImage: text(formData, "backgroundImage"),
    backgroundVideo: text(formData, "backgroundVideo"),
    primaryButtonLabel: text(formData, "primaryButtonLabel"),
    primaryButtonUrl: text(formData, "primaryButtonUrl"),
    secondaryButtonLabel: text(formData, "secondaryButtonLabel"),
    secondaryButtonUrl: text(formData, "secondaryButtonUrl"),
    sortOrder: int(formData, "sortOrder") ?? 0,
    durationSeconds: int(formData, "durationSeconds") ?? 7,
    active: bool(formData, "active"),
  });
}

export async function createHero(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageSettings(user.role) && !canManageContent(user.role)) {
    return { error: "You cannot edit the homepage." };
  }
  const parsed = heroPayload(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const created = await prisma.homepageHero.create({ data: parsed.data });
  await log(user.id, "created", "HomepageHero", created.id);
  revalidatePublic("/");
  redirect("/admin/homepage");
}

export async function updateHero(id: string, _: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageSettings(user.role) && !canManageContent(user.role)) {
    return { error: "You cannot edit the homepage." };
  }
  const parsed = heroPayload(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };
  await prisma.homepageHero.update({ where: { id }, data: parsed.data });
  await log(user.id, "updated", "HomepageHero", id);
  revalidatePublic("/");
  redirect("/admin/homepage");
}

export async function deleteHero(id: string) {
  const user = await actor();
  if (!canManageSettings(user.role) && !canManageContent(user.role)) return;
  await prisma.homepageHero.delete({ where: { id } });
  await log(user.id, "deleted", "HomepageHero", id);
  revalidatePublic("/");
  redirect("/admin/homepage");
}

export async function updateSettings(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageSettings(user.role)) return { error: "Only super admins can change settings." };
  const parsed = settingsSchema.safeParse({
    festivalName: text(formData, "festivalName"),
    festivalTagline: text(formData, "festivalTagline"),
    logo: text(formData, "logo"),
    contactEmail: text(formData, "contactEmail"),
    contactPhone: text(formData, "contactPhone"),
    address: text(formData, "address"),
    instagram: text(formData, "instagram"),
    twitter: text(formData, "twitter"),
    facebook: text(formData, "facebook"),
    youtube: text(formData, "youtube"),
    defaultSeoTitle: text(formData, "defaultSeoTitle"),
    defaultSeoDescription: text(formData, "defaultSeoDescription"),
    defaultOgImage: text(formData, "defaultOgImage"),
    footerText: text(formData, "footerText"),
    newsletterUrl: text(formData, "newsletterUrl"),
    ctaLabel: text(formData, "ctaLabel"),
    ctaUrl: text(formData, "ctaUrl"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: parsed.data,
    create: { id: "default", ...parsed.data },
  });
  await log(user.id, "updated", "SiteSetting", "default");
  revalidatePublic("/", "/contact", "/about");
  redirect("/admin/settings");
}

export async function createUser(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageUsers(user.role)) return { error: "Only super admins can manage users." };
  const parsed = userSchema.safeParse({
    name: text(formData, "name"),
    email: text(formData, "email").toLowerCase(),
    password: text(formData, "password"),
    role: text(formData, "role") || "EDITOR",
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const passwordHash = await hash(parsed.data.password, 10);
  const created = await prisma.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      role: parsed.data.role,
      passwordHash,
    },
  });
  await log(user.id, "created", "User", created.id);
  redirect("/admin/users");
}

export async function deleteUser(id: string) {
  const user = await actor();
  if (!canManageUsers(user.role) || user.id === id) return;
  await prisma.user.delete({ where: { id } });
  await log(user.id, "deleted", "User", id);
  redirect("/admin/users");
}

export async function createCategory(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage categories." };
  const name = text(formData, "name");
  const parsed = categorySchema.safeParse({ name, slug: text(formData, "slug") || slugify(name) });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const slug = parsed.data.slug || slugify(parsed.data.name);
  const exists = await prisma.category.findUnique({ where: { slug } });
  if (exists) return { error: "A category with that name already exists." };
  const last = await prisma.category.findFirst({ orderBy: { sortOrder: "desc" } });
  const created = await prisma.category.create({
    data: { name: parsed.data.name, slug, sortOrder: (last?.sortOrder ?? 0) + 1 },
  });
  await log(user.id, "created", "Category", created.id);
  revalidatePublic("/articles");
  revalidatePath("/admin/categories");
  revalidatePath("/admin/articles", "layout");
  return { category: { id: created.id, name: created.name, slug: created.slug } };
}

export async function updateCategory(id: string, _: ActionState, formData: FormData): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage categories." };
  const name = text(formData, "name");
  const parsed = categorySchema.safeParse({ name, slug: text(formData, "slug") || slugify(name) });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const existing = await prisma.category.findUnique({ where: { id } });
  if (!existing) return { error: "Category not found." };
  const slug = parsed.data.slug || slugify(parsed.data.name);
  const clash = await prisma.category.findFirst({ where: { slug, NOT: { id } } });
  if (clash) return { error: "A category with that name already exists." };
  await prisma.category.update({ where: { id }, data: { name: parsed.data.name, slug } });
  if (existing.slug !== slug) {
    await prisma.article.updateMany({ where: { category: existing.slug }, data: { category: slug } });
  }
  await log(user.id, "updated", "Category", id);
  revalidatePublic("/articles");
  revalidatePath("/admin/categories");
  revalidatePath("/admin/articles", "layout");
  return null;
}

export async function deleteCategory(id: string): Promise<ActionState> {
  const user = await actor();
  if (!canManageContent(user.role)) return { error: "You cannot manage categories." };
  const existing = await prisma.category.findUnique({ where: { id } });
  if (!existing) return { error: "Category not found." };
  const fallback = await prisma.category.findFirst({
    where: { NOT: { id } },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  if (fallback) {
    await prisma.article.updateMany({
      where: { category: existing.slug },
      data: { category: fallback.slug },
    });
  }
  await prisma.category.delete({ where: { id } });
  await log(user.id, "deleted", "Category", id);
  revalidatePublic("/articles");
  revalidatePath("/admin/categories");
  revalidatePath("/admin/articles", "layout");
  return null;
}
