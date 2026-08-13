import { z } from "zod";

export const publishStatus = z.enum([
  "DRAFT",
  "IN_REVIEW",
  "SCHEDULED",
  "PUBLISHED",
  "ARCHIVED",
]);

export const slugSchema = z
  .string()
  .trim()
  .min(2, "Slug must be at least 2 characters")
  .max(80, "Slug must be 80 characters or fewer")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only");

const optionalText = (max: number, label = "This field") =>
  z.string().trim().max(max, `${label} must be ${max} characters or fewer`).optional();

export const optionalHttpUrl = z
  .string()
  .trim()
  .refine((value) => value === "" || /^https?:\/\/\S+$/i.test(value), "Enter a valid http(s) URL")
  .optional();

export const optionalLink = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || value.startsWith("/") || /^https?:\/\/\S+$/i.test(value),
    "Enter a path like /films or a full http(s) URL",
  )
  .optional();

export const optionalEmail = z
  .string()
  .trim()
  .refine((value) => value === "" || z.string().email().safeParse(value).success, "Enter a valid email")
  .optional();

const timeSchema = z
  .string()
  .trim()
  .refine((value) => value === "" || /^([01]\d|2[0-3]):[0-5]\d$/.test(value), "Use a valid time");

const seoTitle = optionalText(70, "SEO title");
const seoDescription = optionalText(160, "SEO description");

export const festivalSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
    year: z.number({ error: "Enter a year" }).int().min(2000).max(2100),
    slug: slugSchema,
    description: optionalText(4000, "Description"),
    startDate: z.date({ error: "Enter a start date" }),
    endDate: z.date({ error: "Enter an end date" }),
    heroImage: optionalHttpUrl,
    logo: optionalHttpUrl,
    status: z.enum(["DRAFT", "UPCOMING", "LIVE", "COMPLETED", "ARCHIVED"]),
    published: z.boolean(),
    featured: z.boolean(),
    seoTitle,
    seoDescription,
  })
  .refine((data) => data.endDate >= data.startDate, {
    message: "End date must be on or after the start date",
    path: ["endDate"],
  });

export const filmSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters").max(160),
  originalTitle: optionalText(160, "Original title"),
  slug: slugSchema,
  shortDescription: optionalText(300, "Short description"),
  synopsis: optionalText(8000, "Synopsis"),
  director: optionalText(120, "Director"),
  year: z.number().int().min(1895, "Enter a valid year").max(2100).optional(),
  runtime: z.number().int().min(1, "Runtime must be at least 1 minute").max(600).optional(),
  country: optionalText(80, "Country"),
  language: optionalText(80, "Language"),
  subtitleLanguage: optionalText(80, "Subtitles"),
  genre: optionalText(80, "Genre"),
  category: z.enum(["FEATURE", "DOCUMENTARY", "SHORT", "EXPERIMENTAL", "ANIMATION"]),
  poster: optionalHttpUrl,
  backdrop: optionalHttpUrl,
  trailerUrl: optionalHttpUrl,
  websiteUrl: optionalHttpUrl,
  cast: optionalText(1000, "Cast"),
  crew: optionalText(1000, "Crew"),
  awards: optionalText(1000, "Awards"),
  contentRating: optionalText(40, "Content rating"),
  featured: z.boolean(),
  status: publishStatus,
  scheduledAt: z.date().optional(),
  seoTitle,
  seoDescription,
  ogImage: optionalHttpUrl,
  festivalEditionId: z.string().optional(),
});

export const screeningSchema = z.object({
  filmId: z.string().min(1, "Choose a film"),
  venueId: z.string().min(1, "Choose a venue"),
  festivalEditionId: z.string().optional(),
  date: z.date({ error: "Enter a screening date" }),
  startTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Enter a start time"),
  endTime: timeSchema.optional(),
  screenNumber: optionalText(40, "Screen"),
  ticketUrl: optionalHttpUrl,
  registrationUrl: optionalHttpUrl,
  capacity: z.number().int().min(1).max(100000).optional(),
  status: z.enum(["SCHEDULED", "SOLD_OUT", "CANCELLED", "COMPLETED"]),
  notes: optionalText(1000, "Notes"),
});

export const eventSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters").max(160),
  slug: slugSchema,
  eventType: z.enum([
    "SCREENING",
    "PANEL",
    "WORKSHOP",
    "MASTERCLASS",
    "CEREMONY",
    "DISCUSSION",
    "NETWORKING",
    "OTHER",
  ]),
  description: optionalText(20000, "Description"),
  shortDescription: optionalText(300, "Short description"),
  image: optionalHttpUrl,
  startDate: z.date({ error: "Enter a start date" }),
  startTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Enter a start time"),
  endDate: z.date().optional(),
  endTime: timeSchema.optional(),
  venueId: z.string().optional(),
  festivalEditionId: z.string().optional(),
  registrationUrl: optionalHttpUrl,
  ticketUrl: optionalHttpUrl,
  capacity: z.number().int().min(1).max(100000).optional(),
  featured: z.boolean(),
  status: publishStatus,
  eventStatus: z.enum(["DRAFT", "SCHEDULED", "CANCELLED", "COMPLETED"]),
  scheduledAt: z.date().optional(),
  seoTitle,
  seoDescription,
  personIds: z.array(z.string()).optional(),
});

export const personSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  slug: slugSchema,
  photo: optionalHttpUrl,
  role: optionalText(80, "Role"),
  shortBio: optionalText(300, "Short bio"),
  fullBio: optionalText(8000, "Full bio"),
  country: optionalText(80, "Country"),
  website: optionalHttpUrl,
  instagram: optionalHttpUrl,
  linkedin: optionalHttpUrl,
  twitter: optionalHttpUrl,
  featured: z.boolean(),
  status: publishStatus,
  seoTitle,
  seoDescription,
  festivalEditionId: z.string().optional(),
});

export const venueSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  slug: slugSchema,
  description: optionalText(4000, "Description"),
  address: optionalText(200, "Address"),
  city: optionalText(80, "City"),
  country: optionalText(80, "Country"),
  latitude: optionalText(40, "Latitude"),
  longitude: optionalText(40, "Longitude"),
  mapUrl: optionalHttpUrl,
  image: optionalHttpUrl,
  capacity: z.number().int().min(1).max(100000).optional(),
  contactEmail: optionalEmail,
  contactPhone: optionalText(40, "Phone"),
  festivalEditionId: z.string().optional(),
});

export const articleSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters").max(160),
  slug: slugSchema,
  excerpt: optionalText(300, "Excerpt"),
  content: optionalText(50000, "Content"),
  coverImage: optionalHttpUrl,
  category: z.string().trim().min(1, "Choose a category").max(80),
  tags: optionalText(200, "Tags"),
  festivalEditionId: z.string().optional(),
  status: publishStatus,
  scheduledAt: z.date().optional(),
  seoTitle,
  seoDescription,
  ogImage: optionalHttpUrl,
  featured: z.boolean(),
});

export const sponsorSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  logo: optionalHttpUrl,
  website: optionalHttpUrl,
  description: optionalText(1000, "Description"),
  tier: z.enum([
    "TITLE_PARTNER",
    "PRESENTING_PARTNER",
    "GOLD",
    "SILVER",
    "MEDIA_PARTNER",
    "CULTURAL_PARTNER",
    "OTHER",
  ]),
  sortOrder: z.number().int().min(0).max(999).optional(),
  featured: z.boolean(),
  published: z.boolean(),
  festivalEditionId: z.string().optional(),
});

export const heroSchema = z
  .object({
    title: z.string().trim().min(2, "Title must be at least 2 characters").max(120),
    subtitle: optionalText(120, "Subtitle"),
    description: optionalText(300, "Description"),
    backgroundImage: optionalHttpUrl,
    backgroundVideo: optionalHttpUrl,
    primaryButtonLabel: optionalText(40, "Primary button"),
    primaryButtonUrl: optionalLink,
    secondaryButtonLabel: optionalText(40, "Secondary button"),
    secondaryButtonUrl: optionalLink,
    sortOrder: z.number().int().min(0).max(99).optional(),
    durationSeconds: z.number().int().min(3, "Use at least 3 seconds").max(30, "Use 30 seconds or fewer").optional(),
    active: z.boolean(),
  })
  .refine((data) => !data.primaryButtonLabel || data.primaryButtonUrl, {
    message: "Add a URL for the primary button",
    path: ["primaryButtonUrl"],
  })
  .refine((data) => !data.secondaryButtonLabel || data.secondaryButtonUrl, {
    message: "Add a URL for the secondary button",
    path: ["secondaryButtonUrl"],
  });

export const settingsSchema = z.object({
  festivalName: z.string().trim().min(2, "Festival name is required").max(120),
  festivalTagline: optionalText(200, "Tagline"),
  logo: optionalHttpUrl,
  contactEmail: optionalEmail,
  contactPhone: optionalText(40, "Phone"),
  address: optionalText(200, "Address"),
  instagram: optionalHttpUrl,
  twitter: optionalHttpUrl,
  facebook: optionalHttpUrl,
  youtube: optionalHttpUrl,
  defaultSeoTitle: seoTitle,
  defaultSeoDescription: seoDescription,
  defaultOgImage: optionalHttpUrl,
  footerText: optionalText(400, "Footer text"),
  newsletterUrl: optionalHttpUrl,
  ctaLabel: optionalText(40, "CTA label"),
  ctaUrl: optionalLink,
});

export const userSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Enter a valid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must be 72 characters or fewer"),
  role: z.enum(["SUPER_ADMIN", "EDITOR", "AUTHOR"]),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(40, "Keep category names under 40 characters"),
  slug: slugSchema.optional(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Enter a valid email"),
  subject: optionalText(120, "Subject"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be 2000 characters or fewer"),
  company: z.string().optional(),
});
