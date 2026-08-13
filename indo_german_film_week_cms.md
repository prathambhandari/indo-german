# Indo-German Film Week — CMS & Website Specification

## 1. Project Overview

Build a modern, content-driven website and CMS for **Indo-German Film Week**.

The system has two connected parts:

1. **Public Website**
   - Festival landing page
   - Films
   - Events
   - Schedule
   - Articles / news
   - People / guests
   - Venues
   - Gallery
   - Sponsors / partners
   - Press / media resources

2. **Admin CMS**
   - Manage all public content
   - Schedule publishing
   - Feature content on the homepage
   - Upload and manage media
   - Manage relationships between films, screenings, events, people and venues
   - Draft, review and publish content

The key principle is:

> **The CMS is the single source of truth for the public website.**

Administrators should be able to update the website without changing code.

---

# 2. Goals

## Primary Goals

- Make festival content easy to manage.
- Automatically reflect CMS changes on the landing page.
- Avoid duplicate data entry.
- Create reusable relationships between films, screenings, events, people and venues.
- Make the website useful before, during and after the festival.
- Support future festival editions without rebuilding the CMS.
- Keep the first version simple enough to build and maintain.

## Non-Goals for MVP

Do not initially build:

- A complex ticketing platform
- Full CRM
- Advanced analytics platform
- Custom payment gateway
- Complex multi-language translation management
- Advanced marketing automation

These can be added later.

---

# 3. Tech Stack

## Frontend / Full-Stack Framework

- **Next.js**
- App Router
- TypeScript

## Styling

- **Tailwind CSS**
- **shadcn/ui**
- Default shadcn styling and component behavior
- Responsive-first design

## Recommended Supporting Technologies

These are recommendations and can be replaced if the project already has preferred infrastructure.

- Database: PostgreSQL
- ORM: Prisma or Drizzle
- Authentication: Auth.js / Clerk / Supabase Auth
- Image storage: S3-compatible storage / Cloudinary / ImageKit
- Validation: Zod
- Forms: React Hook Form
- Tables: shadcn/ui Data Table
- Icons: Lucide React
- Rich text editor: Tiptap
- Deployment: Vercel or equivalent
- Email: Resend or equivalent

Do not introduce a backend framework such as Express unless it is genuinely required. Next.js server actions and route handlers should handle application logic for the initial version.

---

# 4. High-Level Architecture

```text
                    ┌──────────────────────┐
                    │      Public Site     │
                    │     Next.js App      │
                    └──────────┬───────────┘
                               │
                               │
                    ┌──────────▼───────────┐
                    │      Application     │
                    │ Server Components /  │
                    │ Server Actions / API │
                    └──────────┬───────────┘
                               │
                 ┌─────────────┴─────────────┐
                 │                           │
        ┌────────▼────────┐         ┌────────▼────────┐
        │     Database    │         │  Media Storage  │
        │   PostgreSQL    │         │ Images / Files  │
        └─────────────────┘         └─────────────────┘
                 ▲
                 │
        ┌────────┴─────────┐
        │    Admin CMS     │
        │   /admin/*       │
        └──────────────────┘
```

---

# 5. User Roles

## Super Admin

Full access.

Can:

- Create, edit and delete all content
- Manage users
- Publish content
- Manage festival editions
- Manage site settings
- Manage sponsors and media
- Change homepage content

## Editor

Can:

- Create films
- Create events
- Create articles
- Manage people
- Manage venues
- Upload media
- Save drafts
- Submit content for review

Cannot:

- Manage users
- Change system settings

## Author

Can:

- Create and edit own articles
- Save drafts
- Submit articles for review

Cannot publish directly unless permission is granted.

---

# 6. Festival Edition

The platform should support multiple years.

Example:

```text
Indo-German Film Week
├── 2026
├── 2027
└── 2028
```

## Festival Edition Fields

- id
- name
- year
- slug
- description
- startDate
- endDate
- heroImage
- logo
- status
- published
- featured
- createdAt
- updatedAt

Possible status:

```text
DRAFT
UPCOMING
LIVE
COMPLETED
ARCHIVED
```

All festival content should optionally belong to a festival edition.

---

# 7. Core CMS Entities

The main CMS entities are:

```text
Festival Edition
Film
Screening
Event
Article
Person
Venue
Gallery
Sponsor
Media
Homepage Section
Site Settings
User
```

---

# 8. Film Management

Films are first-class content types.

## Film Fields

```text
title
originalTitle
slug
shortDescription
synopsis
director
year
runtime
country
language
subtitleLanguage
genre
poster
backdrop
trailerUrl
websiteUrl
cast
crew
awards
contentRating
festivalEdition
featured
published
createdAt
updatedAt
```

## Film Categories

Examples:

- Feature Film
- Documentary
- Short Film
- Experimental
- Animation

## Film Detail Page

Public URL:

```text
/films/[slug]
```

Display:

- Poster
- Film title
- Original title
- Director
- Year
- Runtime
- Country
- Language
- Genre
- Synopsis
- Trailer
- Cast
- Awards
- Upcoming screenings
- Related events

---

# 9. Screening Management

A screening represents a specific showing of a film.

Relationship:

```text
Film
  ↓
Screening
  ↓
Venue
```

## Screening Fields

```text
filmId
venueId
festivalEditionId
date
startTime
endTime
screenNumber
ticketUrl
registrationUrl
capacity
status
notes
```

Possible status:

```text
SCHEDULED
SOLD_OUT
CANCELLED
COMPLETED
```

This avoids duplicating film information across the schedule.

---

# 10. Event Management

Events include more than film screenings.

Examples:

- Opening Ceremony
- Panel Discussion
- Masterclass
- Workshop
- Director Interaction
- Award Ceremony
- Networking Event
- Closing Ceremony

## Event Fields

```text
title
slug
eventType
description
shortDescription
image
startDate
startTime
endDate
endTime
venueId
festivalEditionId
registrationUrl
ticketUrl
capacity
featured
published
status
```

Possible event types:

```text
SCREENING
PANEL
WORKSHOP
MASTERCLASS
CEREMONY
DISCUSSION
NETWORKING
OTHER
```

Events can have multiple people.

Example:

```text
Panel Discussion
├── Director A
├── Actor B
└── Moderator C
```

---

# 11. People / Guests

Create a reusable people database.

People can include:

- Directors
- Actors
- Producers
- Panelists
- Speakers
- Moderators
- Jury Members
- Organizers

## Person Fields

```text
name
slug
photo
role
shortBio
fullBio
country
website
instagram
linkedin
twitter
featured
published
```

Do not duplicate speaker information in every event.

Instead:

```text
Event
  ↓
EventPerson
  ↓
Person
```

---

# 12. Venue Management

Venues are reusable entities.

## Venue Fields

```text
name
slug
description
address
city
country
latitude
longitude
mapUrl
image
capacity
contactEmail
contactPhone
```

Public venue page:

```text
/venues/[slug]
```

Display:

- Venue image
- Address
- Map
- Capacity
- Upcoming screenings
- Upcoming events

---

# 13. Schedule

The schedule should be generated from screenings and events.

Public route:

```text
/schedule
```

## Schedule Features

- Filter by date
- Filter by venue
- Filter by event type
- Filter by film
- Mobile-friendly timeline
- Desktop calendar/table
- Current/upcoming event indicator

Example:

```text
SATURDAY — AUGUST 15

10:00 AM
Film A
Venue 1

01:00 PM
Panel Discussion
Venue 2

05:30 PM
Film B
Venue 1
```

Do not manually create a second schedule database if the same information already exists in screenings/events.

The schedule should be derived from the source entities.

---

# 14. Articles / News

Articles are CMS-managed editorial content.

## Article Fields

```text
title
slug
excerpt
content
coverImage
authorId
category
tags
festivalEditionId
status
publishedAt
scheduledAt
seoTitle
seoDescription
ogImage
featured
createdAt
updatedAt
```

## Article Status

```text
DRAFT
IN_REVIEW
SCHEDULED
PUBLISHED
ARCHIVED
```

## Article Categories

Examples:

- News
- Announcement
- Interview
- Festival Update
- Director Spotlight
- Film Spotlight
- Press Release
- Recap

Public route:

```text
/articles/[slug]
```

---

# 15. Content Scheduling

The CMS must support future publishing.

Example:

```text
Article:
Status: SCHEDULED
Publish At: 2026-08-20 10:00
```

The CMS should automatically publish the content when the scheduled time is reached.

Scheduled content should not appear publicly before its publish time.

Scheduling should eventually work for:

- Articles
- Events
- Homepage announcements
- Featured content
- Promotional banners

---

# 16. Draft / Review / Publish Workflow

Recommended workflow:

```text
DRAFT
  ↓
IN REVIEW
  ↓
SCHEDULED
  ↓
PUBLISHED
  ↓
ARCHIVED
```

Editors should not accidentally publish incomplete content.

The CMS should show:

- Who created it
- Who last edited it
- Current status
- Last updated timestamp
- Scheduled publish date

---

# 17. Homepage / Landing Page CMS

The landing page must be CMS-driven.

Recommended sections:

```text
Hero
↓
Festival Introduction
↓
Featured Films
↓
Upcoming Events
↓
Schedule Preview
↓
Festival Guests
↓
Latest Articles
↓
Gallery / Highlights
↓
Sponsors
↓
Newsletter / CTA
```

---

# 18. Homepage Hero Management

Admin should be able to manage:

```text
title
subtitle
description
backgroundImage
backgroundVideo
primaryButtonLabel
primaryButtonUrl
secondaryButtonLabel
secondaryButtonUrl
featured
activeFrom
activeUntil
```

Example:

```text
2026
INDO-GERMAN FILM WEEK

Stories that connect
India and Germany through cinema.

[Explore Films]
[View Schedule]
```

Only one hero should normally be active at a time.

---

# 19. Homepage Featured Content

Admins should be able to select:

- Featured films
- Featured events
- Featured articles
- Featured people

Use manual selection plus sensible defaults.

For example:

```text
Featured Films:
Film A
Film B
Film C
```

If nothing is manually selected, automatically show the latest or upcoming content.

---

# 20. Sponsors / Partners

Create a sponsor management section.

## Sponsor Fields

```text
name
logo
website
description
tier
order
featured
published
festivalEditionId
```

Possible tiers:

```text
TITLE PARTNER
PRESENTING PARTNER
GOLD
SILVER
MEDIA PARTNER
CULTURAL PARTNER
OTHER
```

Public landing page should automatically render sponsor logos.

---

# 21. Gallery

Create a reusable gallery system.

## Gallery Album

```text
title
slug
description
coverImage
festivalEditionId
published
```

## Gallery Image

```text
albumId
image
caption
credit
order
```

Examples:

```text
Opening Night
Film Screenings
Masterclasses
Panel Discussions
Festival Highlights
```

---

# 22. Media Library

The CMS should have a centralized media library.

Supported media:

- JPEG
- PNG
- WebP
- AVIF
- SVG where appropriate
- MP4
- PDF

Each asset should store:

```text
filename
url
type
size
width
height
altText
caption
uploadedBy
createdAt
```

Important:

Every public image should have an accessible `altText`.

---

# 23. Press / Media Kit

Create a public press section.

Route:

```text
/press
```

Content:

- Press releases
- Festival brochure
- Logo downloads
- Posters
- High-resolution images
- Festival information
- Press contact
- Accreditation information

The CMS should allow admins to upload and organize these files.

---

# 24. Site Settings

Create global settings so common website details do not need code changes.

Settings:

```text
festivalName
festivalTagline
logo
favicon
contactEmail
contactPhone
address
socialLinks
defaultSeoTitle
defaultSeoDescription
defaultOgImage
footerText
newsletterUrl
```

---

# 25. Navigation Management

Admin should be able to manage:

```text
Header navigation
Footer navigation
Social links
CTA button
```

Example:

```text
Home
Films
Schedule
Events
Articles
About
Press
Contact
```

Avoid hardcoding navigation where possible.

---

# 26. Public Website Pages

Recommended routes:

```text
/
 /films
 /films/[slug]

 /schedule

 /events
 /events/[slug]

 /articles
 /articles/[slug]

 /people
 /people/[slug]

 /venues
 /venues/[slug]

 /gallery
 /gallery/[slug]

 /press

 /about
 /contact
```

---

# 27. Admin Routes

Use a protected `/admin` section.

```text
/admin
/admin/dashboard

/admin/festivals
/admin/festivals/new
/admin/festivals/[id]/edit

/admin/films
/admin/films/new
/admin/films/[id]/edit

/admin/screenings
/admin/screenings/new

/admin/events
/admin/events/new
/admin/events/[id]/edit

/admin/articles
/admin/articles/new
/admin/articles/[id]/edit

/admin/people
/admin/people/new
/admin/people/[id]/edit

/admin/venues
/admin/venues/new
/admin/venues/[id]/edit

/admin/gallery
/admin/sponsors
/admin/media
/admin/press
/admin/homepage
/admin/settings
/admin/users
```

---

# 28. Admin Dashboard

The dashboard should show:

```text
Total Films
Total Events
Total Articles
Total Guests
Total Venues
Upcoming Screenings
Scheduled Articles
```

Also show:

- Upcoming events
- Recently edited content
- Draft articles
- Scheduled publications
- Content requiring review
- Quick actions

Quick actions:

```text
+ Add Film
+ Add Screening
+ Add Event
+ Add Article
+ Add Person
+ Add Venue
```

---

# 29. Admin UI Principles

Use **shadcn/ui defaults**.

Recommended components:

- Button
- Input
- Textarea
- Select
- Combobox
- Checkbox
- Switch
- Badge
- Card
- Dialog
- Sheet
- Tabs
- Dropdown Menu
- Table
- Pagination
- Calendar
- Date Picker
- Toast
- Alert
- Skeleton
- Command
- Breadcrumb
- Sidebar
- Tooltip

Keep the admin UI clean and functional rather than heavily customized.

---

# 30. Data Relationships

Important relationships:

```text
FestivalEdition
 ├── Films
 ├── Screenings
 ├── Events
 ├── Articles
 ├── People
 ├── Venues
 ├── Gallery
 └── Sponsors
```

Detailed:

```text
Film
 └── has many Screenings

Screening
 ├── belongs to Film
 └── belongs to Venue

Event
 ├── belongs to Venue
 └── has many People

Article
 └── belongs to Author

Gallery
 └── has many GalleryImages

FestivalEdition
 └── owns festival content
```

---

# 31. Suggested Database Model

A simplified relational model:

```text
User
FestivalEdition
Film
Screening
Event
Person
EventPerson
Venue
Article
Category
Tag
ArticleTag
GalleryAlbum
GalleryImage
Sponsor
Media
HomepageSection
SiteSetting
```

Use join tables when relationships are many-to-many.

Examples:

```text
EventPerson
ArticleTag
```

---

# 32. SEO

Every public content type should support SEO.

For:

- Film
- Event
- Article
- Person
- Venue
- Festival edition

Support:

```text
slug
seoTitle
seoDescription
ogImage
canonicalUrl
```

Generate sitemap automatically.

Generate robots.txt.

Use Next.js metadata APIs.

---

# 33. Performance

Use Next.js correctly.

Prefer:

- Server Components by default
- Static generation where possible
- Cached CMS queries
- On-demand revalidation after CMS updates
- Optimized images using `next/image`
- Lazy loading for galleries
- Pagination for large CMS lists

When an admin publishes or updates content, invalidate the relevant public route.

Example:

```text
Publish Article
        ↓
revalidatePath("/articles")
revalidatePath("/articles/my-article")
revalidatePath("/")
```

---

# 34. Caching Strategy

Public pages should be fast.

Suggested model:

```text
CMS update
    ↓
Database update
    ↓
Revalidation
    ↓
Updated public page
```

Avoid making every visitor perform expensive database queries.

---

# 35. Security

Admin pages must be protected.

Requirements:

- Authentication
- Role-based authorization
- Server-side authorization checks
- Input validation with Zod
- Secure file uploads
- File type validation
- File size limits
- CSRF protection where relevant
- Rate limiting for public forms
- Never trust client-side permissions

Important:

Do not rely only on hiding admin UI buttons. Permissions must be enforced server-side.

---

# 36. Forms

Admin forms should use:

```text
React Hook Form
+
Zod
+
shadcn/ui
```

Example:

```text
Film Form
├── Basic Information
├── Description
├── Media
├── Metadata
├── Screening Information
├── SEO
└── Publishing
```

Break large forms into tabs or logical sections.

---

# 37. Rich Text Editor

Articles should use a proper editor rather than a plain textarea.

Recommended:

**Tiptap**

Support:

- Headings
- Paragraphs
- Bold
- Italic
- Links
- Lists
- Images
- Quotes
- Embedded videos

Store structured content safely.

---

# 38. Search

Public search should cover:

```text
Films
Events
Articles
People
Venues
```

Search results should display:

- Title
- Type
- Image
- Short description
- Relevant date

Admin search should also support:

- Filtering by status
- Filtering by edition
- Filtering by author
- Filtering by date

---

# 39. Accessibility

Target WCAG-conscious implementation.

Requirements:

- Keyboard navigation
- Proper semantic HTML
- Accessible labels
- Focus states
- Alt text
- Color contrast
- Reduced-motion consideration
- Accessible dialogs
- Accessible forms
- Screen-reader-friendly navigation

Do not sacrifice accessibility for visual effects.

---

# 40. Responsive Design

The public site must work well on:

- Mobile
- Tablet
- Laptop
- Large desktop

Prioritize mobile usability for:

- Schedule
- Event pages
- Film pages
- Registration links
- Navigation

The schedule should not become an unreadable desktop table on mobile.

Use a mobile timeline/card layout where appropriate.

---

# 41. Landing Page Behavior

The homepage must never contain manually duplicated festival content when CMS data can provide it.

Example:

```text
Admin creates Film
        ↓
Film becomes Published
        ↓
Film appears in Film Library
        ↓
If Featured = true
        ↓
Film appears in Featured Films
```

Another example:

```text
Admin creates Screening
        ↓
Screening is Published
        ↓
Screening appears in Schedule
        ↓
If upcoming
        ↓
It may appear in Homepage Upcoming Events
```

Another:

```text
Admin schedules article
        ↓
Publish time arrives
        ↓
Article becomes public
        ↓
Article appears in Latest News
```

---

# 42. Homepage Content Strategy

Do not make every homepage section manually editable with arbitrary HTML.

Use controlled content blocks.

Example:

```text
Homepage
├── Hero
├── Featured Films
├── Upcoming Events
├── Schedule Preview
├── Featured Guests
├── Latest Articles
├── Gallery
├── Sponsors
└── CTA
```

Each block should have simple configuration.

This keeps the website consistent while still giving the content team control.

---

# 43. Suggested Homepage CMS UI

```text
Homepage
────────────────────────

Hero
[Edit]

Featured Films
[Film A] [Film B] [Film C]
[Edit]

Upcoming Events
[Auto]
[Edit]

Schedule Preview
[Auto]
[Edit]

Featured Guests
[Person A] [Person B]
[Edit]

Latest Articles
[Auto]
[Edit]

Sponsors
[Edit]

────────────────────────

[Preview Homepage]
[Save Changes]
[Publish]
```

---

# 44. Preview Mode

Admins should be able to preview unpublished content.

Example:

```text
/admin/articles/123/edit
          ↓
      Preview
          ↓
/preview/articles/my-article
```

Preview should allow editors to see content before publishing.

---

# 45. Audit Log

For a production CMS, maintain a basic audit log.

Track:

```text
user
action
entity
entityId
timestamp
```

Examples:

```text
Admin Pratham published Film A
Editor Maya updated Event B
Admin Ravi changed homepage hero
```

This makes mistakes easier to trace.

---

# 46. Version History

Optional after MVP.

Keep previous versions of:

- Articles
- Homepage hero
- Festival information
- Important announcements

Allow restoring a previous version.

---

# 47. Notifications

Useful CMS notifications:

```text
Article scheduled
Article published
Content submitted for review
Event updated
Screening cancelled
```

For MVP these can be in-dashboard notifications.

Email notifications can be added later.

---

# 48. Contact and Registration Forms

Public forms may include:

- General contact
- Volunteer registration
- Press accreditation
- Partnership inquiry
- Newsletter signup

Each form submission should:

```text
Validate
↓
Store safely
↓
Notify relevant admin
```

Add spam protection/rate limiting.

---

# 49. Analytics

Keep analytics separate from CMS content.

Track useful events:

- Film page views
- Schedule views
- Event views
- Registration CTA clicks
- Ticket CTA clicks
- Trailer clicks
- Article views

Use privacy-conscious analytics where possible.

---

# 50. Recommended MVP Scope

Build this first:

## Public

- Landing page
- Films
- Film detail
- Events
- Event detail
- Schedule
- Articles
- Article detail
- People
- Venues
- Sponsors
- Contact
- Responsive navigation

## CMS

- Authentication
- Dashboard
- Festival editions
- Films
- Screenings
- Events
- Articles
- People
- Venues
- Sponsors
- Media library
- Homepage management
- Draft/publish
- Scheduled publishing
- SEO fields
- Basic roles

---

# 51. Phase 2

Add:

- Gallery
- Press / media kit
- Search
- Preview mode
- Audit logs
- Contact/registration management
- Newsletter integration
- Advanced homepage controls
- Analytics
- Version history
- Notifications

---

# 52. Phase 3

Possible future features:

- Ticketing integration
- Seat availability
- Online payment
- Attendee management
- Festival accreditation
- Volunteer management
- Jury management
- Multi-language support
- Festival voting
- Recommendation engine
- Personalized schedule
- Mobile app

Do not build these before validating the core festival workflow.

---

# 53. Development Order

Recommended implementation sequence:

## Phase 1 — Foundation

- Create Next.js project
- Configure TypeScript
- Configure Tailwind
- Install shadcn/ui
- Configure database
- Configure authentication
- Create application layout
- Create admin layout

## Phase 2 — Core CMS

Build:

1. Festival Edition
2. Venue
3. Person
4. Film
5. Screening
6. Event
7. Article

## Phase 3 — Public Site

Build:

1. Homepage
2. Film library
3. Film details
4. Events
5. Event details
6. Schedule
7. Articles
8. Article details
9. People
10. Venues

## Phase 4 — Homepage CMS

Add:

- Hero management
- Featured films
- Featured events
- Featured guests
- Latest articles
- Sponsors

## Phase 5 — Publishing

Add:

- Draft
- Review
- Schedule
- Publish
- Archive
- Revalidation

## Phase 6 — Polish

Add:

- SEO
- Accessibility
- Search
- Media library
- Gallery
- Press kit
- Analytics
- Audit logs

---

# 54. Project Structure

Suggested Next.js structure:

```text
src/
├── app/
│   ├── (public)/
│   │   ├── page.tsx
│   │   ├── films/
│   │   ├── events/
│   │   ├── schedule/
│   │   ├── articles/
│   │   ├── people/
│   │   ├── venues/
│   │   ├── gallery/
│   │   ├── press/
│   │   └── contact/
│   │
│   ├── admin/
│   │   ├── page.tsx
│   │   ├── festivals/
│   │   ├── films/
│   │   ├── screenings/
│   │   ├── events/
│   │   ├── articles/
│   │   ├── people/
│   │   ├── venues/
│   │   ├── gallery/
│   │   ├── sponsors/
│   │   ├── media/
│   │   ├── homepage/
│   │   ├── settings/
│   │   └── users/
│   │
│   └── api/
│
├── components/
│   ├── ui/
│   ├── public/
│   ├── admin/
│   ├── films/
│   ├── events/
│   ├── schedule/
│   └── articles/
│
├── lib/
│   ├── db/
│   ├── auth/
│   ├── validations/
│   ├── queries/
│   ├── actions/
│   └── utils/
│
├── types/
└── config/
```

Use feature-based components where it improves maintainability.

---

# 55. Server vs Client Components

Default to Server Components.

Use Client Components only for interactive behavior such as:

- Filters
- Search
- Calendar controls
- Rich text editor
- Dialogs with client state
- Drag-and-drop ordering
- Form interactions requiring client state

Do not make the entire application a Client Component.

---

# 56. API / Server Actions

For internal CMS operations, prefer:

```text
Server Actions
```

for mutations where appropriate.

Use route handlers when an actual HTTP endpoint is needed, such as:

```text
/api/webhooks/*
/api/preview/*
/api/uploads/*
```

All sensitive operations must verify authorization on the server.

---

# 57. Revalidation Strategy

After mutations:

```text
create film
→ revalidate films

publish article
→ revalidate articles
→ revalidate homepage

update screening
→ revalidate schedule
→ revalidate related film
→ revalidate homepage if featured
```

This ensures the public website reflects CMS changes without forcing a complete rebuild.

---

# 58. Important Design Principle

Avoid this:

```text
CMS database
        +
separate homepage database
        +
manually entered schedule
```

It creates duplicated data and eventually causes inconsistencies.

Prefer:

```text
CMS entities
      ↓
Relationships
      ↓
Queries
      ↓
Public pages
```

The public site should derive information from the same source.

---

# 59. Example Content Flow

An organizer wants to add a film.

```text
Admin
 ↓
Add Film
 ↓
Upload Poster
 ↓
Add Director
 ↓
Save Draft
 ↓
Publish
 ↓
Film appears in /films
```

Then the organizer schedules a screening:

```text
Add Screening
 ↓
Select Film
 ↓
Select Venue
 ↓
Choose Date / Time
 ↓
Publish
 ↓
Appears automatically in /schedule
 ↓
Appears on Film detail page
```

Then the organizer adds an article:

```text
Create Article
 ↓
Write content
 ↓
Set cover image
 ↓
Set SEO
 ↓
Schedule publication
 ↓
Automatic publishing
 ↓
Appears in /articles
 ↓
Appears in Latest News on homepage
```

---

# 60. UX Direction

## Public Website

The visual direction should feel:

- Cinematic
- Cultural
- Modern
- Elegant
- European/Indian without relying on stereotypes
- Image-led
- Typography-focused
- Accessible

Avoid making it look like a generic corporate CMS website.

## Admin

The admin should feel:

- Simple
- Fast
- Familiar
- Functional
- Dense enough for content management
- Built primarily with default shadcn/ui patterns

Do not over-design the admin panel.

---

# 61. Success Criteria

The project is successful when a festival organizer can:

1. Create a new festival edition.
2. Add films.
3. Add directors and guests.
4. Add venues.
5. Schedule screenings.
6. Add workshops and panels.
7. Publish articles.
8. Schedule future articles.
9. Feature selected content on the homepage.
10. Update sponsor information.
11. Upload festival media.
12. Preview content before publishing.
13. Make changes without developer involvement.
14. See those changes reflected on the public website automatically.

---

# 62. Final Product Vision

The finished system should not feel like:

> "A website with an admin dashboard."

It should feel like:

> **A digital operating system for Indo-German Film Week.**

The CMS manages the festival's films, people, venues, screenings, events, stories and promotional content.

The public website simply presents that information beautifully and automatically.

The architecture should remain modular so future editions can be added without rebuilding the system.
