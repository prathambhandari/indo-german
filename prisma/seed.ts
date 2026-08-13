import {
  PrismaClient,
  Role,
  FestivalStatus,
  PublishStatus,
  FilmCategory,
  EventType,
  SponsorTier,
  ScreeningStatus,
} from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

const img = (id: string, extra = "") =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80${extra}`;

async function main() {
  await prisma.eventPerson.deleteMany();
  await prisma.filmPerson.deleteMany();
  await prisma.screening.deleteMany();
  await prisma.galleryImage.deleteMany();
  await prisma.galleryAlbum.deleteMany();
  await prisma.article.deleteMany();
  await prisma.event.deleteMany();
  await prisma.film.deleteMany();
  await prisma.person.deleteMany();
  await prisma.venue.deleteMany();
  await prisma.sponsor.deleteMany();
  await prisma.homepageHero.deleteMany();
  await prisma.navigationItem.deleteMany();
  await prisma.media.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.formSubmission.deleteMany();
  await prisma.festivalEdition.deleteMany();
  await prisma.user.deleteMany();
  await prisma.siteSetting.deleteMany();
  await prisma.category.deleteMany();

  const defaultCategories = [
    ["News", "news"],
    ["Announcement", "announcement"],
    ["Interview", "interview"],
    ["Festival Update", "festival-update"],
    ["Director Spotlight", "director-spotlight"],
    ["Film Spotlight", "film-spotlight"],
    ["Press Release", "press-release"],
    ["Recap", "recap"],
  ] as const;

  await prisma.category.createMany({
    data: defaultCategories.map(([name, slug], index) => ({ name, slug, sortOrder: index + 1 })),
  });

  const [admin, editor] = await Promise.all([
    prisma.user.create({
      data: {
        name: "Pratham",
        email: "admin@igfw.org",
        passwordHash: await hash("admin1234", 10),
        role: Role.SUPER_ADMIN,
      },
    }),
    prisma.user.create({
      data: {
        name: "Maya Editor",
        email: "editor@igfw.org",
        passwordHash: await hash("editor1234", 10),
        role: Role.EDITOR,
      },
    }),
  ]);

  const edition = await prisma.festivalEdition.create({
    data: {
      name: "Indo-German Film Week 2026",
      year: 2026,
      slug: "2026",
      description:
        "A week of Indian and German cinema in Delhi — premieres, conversations, and the people who make the work.",
      startDate: new Date("2026-08-14"),
      endDate: new Date("2026-08-20"),
      heroImage: img("photo-1489599849927-2ee91cede3ba"),
      status: FestivalStatus.LIVE,
      published: true,
      featured: true,
      seoTitle: "Indo-German Film Week 2026",
      seoDescription: "14–20 August 2026 in New Delhi. Films, guests, and conversations across two film cultures.",
    },
  });

  const [mmb, ihc, goethe] = await Promise.all([
    prisma.venue.create({
      data: {
        name: "Max Mueller Bhavan",
        slug: "max-mueller-bhavan",
        description: "The Goethe-Institut auditorium in New Delhi — the festival’s main house.",
        address: "3 Kasturba Gandhi Marg",
        city: "New Delhi",
        country: "India",
        mapUrl: "https://maps.google.com/?q=Max+Mueller+Bhavan+New+Delhi",
        image: img("photo-1540575467063-178a50c2df87"),
        capacity: 220,
        contactEmail: "delhi@goethe.de",
        festivalEditionId: edition.id,
      },
    }),
    prisma.venue.create({
      data: {
        name: "India Habitat Centre",
        slug: "india-habitat-centre",
        description: "A civic campus for screenings, panels, and evening receptions.",
        address: "Lodhi Road",
        city: "New Delhi",
        country: "India",
        mapUrl: "https://maps.google.com/?q=India+Habitat+Centre",
        image: img("photo-1517604931442-7e0c8ed2963c"),
        capacity: 350,
        festivalEditionId: edition.id,
      },
    }),
    prisma.venue.create({
      data: {
        name: "Goethe-Institut Screening Room",
        slug: "goethe-screening-room",
        description: "An intimate room for shorts, restorations, and masterclasses.",
        address: "3 Kasturba Gandhi Marg",
        city: "New Delhi",
        country: "India",
        image: img("photo-1485846234645-a62644f84728"),
        capacity: 80,
        festivalEditionId: edition.id,
      },
    }),
  ]);

  const people = await Promise.all([
    prisma.person.create({
      data: {
        name: "Ananya Rao",
        slug: "ananya-rao",
        photo: img("photo-1494790108377-be9c29b29330"),
        role: "Director",
        shortBio: "Mumbai-born filmmaker working between India and Berlin.",
        fullBio:
          "Ananya Rao’s films look at migration, weather, and the private language of families. Monsoon Letters is her second feature.",
        country: "India",
        featured: true,
        status: PublishStatus.PUBLISHED,
        festivalEditionId: edition.id,
      },
    }),
    prisma.person.create({
      data: {
        name: "Lukas Berger",
        slug: "lukas-berger",
        photo: img("photo-1500648767791-00dcc994a43e"),
        role: "Director",
        shortBio: "Documentary director from Leipzig, known for borderland portraits.",
        fullBio:
          "Lukas Berger has spent a decade filming people who live on the edges of maps. The Berlin Crossing follows a tram line and the lives that ride it.",
        country: "Germany",
        featured: true,
        status: PublishStatus.PUBLISHED,
        festivalEditionId: edition.id,
      },
    }),
    prisma.person.create({
      data: {
        name: "Priya Menon",
        slug: "priya-menon",
        photo: img("photo-1534528741775-53994a69daeb"),
        role: "Actor",
        shortBio: "Actor and writer. Lead in Rivers Remember.",
        fullBio: "Priya Menon works in Malayalam, Hindi, and English-language cinema.",
        country: "India",
        featured: true,
        status: PublishStatus.PUBLISHED,
        festivalEditionId: edition.id,
      },
    }),
    prisma.person.create({
      data: {
        name: "Farhan Qureshi",
        slug: "farhan-qureshi",
        photo: img("photo-1507003211169-0a1dd7228f2d"),
        role: "Jury / Programmer",
        shortBio: "Programmer and critic. Moderates the co-production panel.",
        fullBio: "Farhan Qureshi programmes South Asian cinema for European festivals.",
        country: "India / Germany",
        featured: true,
        status: PublishStatus.PUBLISHED,
        festivalEditionId: edition.id,
      },
    }),
    prisma.person.create({
      data: {
        name: "Sofia Krüger",
        slug: "sofia-kruger",
        photo: img("photo-1524504388940-b1c1722653e1"),
        role: "Producer",
        shortBio: "Berlin-based producer of Indo-German co-productions.",
        country: "Germany",
        featured: true,
        status: PublishStatus.PUBLISHED,
        festivalEditionId: edition.id,
      },
    }),
    prisma.person.create({
      data: {
        name: "Arjun Desai",
        slug: "arjun-desai",
        photo: img("photo-1506794778202-cad84cf45f1d"),
        role: "Director",
        shortBio: "Animation director. Kinder der Grenze is his festival debut.",
        country: "Germany",
        featured: false,
        status: PublishStatus.PUBLISHED,
        festivalEditionId: edition.id,
      },
    }),
  ]);

  const [ananya, lukas, priya, farhan, sofia, arjun] = people;

  const films = await Promise.all([
    prisma.film.create({
      data: {
        title: "Monsoon Letters",
        originalTitle: "मानसून पत्र",
        slug: "monsoon-letters",
        shortDescription: "A daughter in Berlin reads the letters her mother never sent.",
        synopsis:
          "When Mira returns to Kochi after a decade in Berlin, she finds a tin of unsent letters. The film moves between two rains — the monsoon and a grey European spring — and asks what a family keeps quiet in order to stay together.",
        director: "Ananya Rao",
        year: 2026,
        runtime: 118,
        country: "India / Germany",
        language: "Malayalam, German, English",
        subtitleLanguage: "English",
        genre: "Drama",
        category: FilmCategory.FEATURE,
        poster: img("photo-1485846234645-a62644f84728"),
        backdrop: img("photo-1500530855697-b586d89ba3ee"),
        trailerUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        cast: "Meera Nair, Hannah Vogel, Ravi Varma",
        awards: "World premiere — Indo-German Film Week 2026",
        featured: true,
        status: PublishStatus.PUBLISHED,
        publishedAt: new Date("2026-07-01"),
        festivalEditionId: edition.id,
        seoTitle: "Monsoon Letters | Indo-German Film Week",
        seoDescription: "Ananya Rao’s second feature premieres at IGFW 2026.",
        people: { create: [{ personId: ananya.id, credit: "Director" }] },
      },
    }),
    prisma.film.create({
      data: {
        title: "The Berlin Crossing",
        originalTitle: "Die Berliner Überfahrt",
        slug: "the-berlin-crossing",
        shortDescription: "A documentary that rides one tram line from dawn to last service.",
        synopsis:
          "Lukas Berger boards the M10 and stays on it. Drivers, night-shift nurses, a violinist, and a cook who left Lucknow in 1994 share the same moving room.",
        director: "Lukas Berger",
        year: 2025,
        runtime: 92,
        country: "Germany",
        language: "German, Hindi, English",
        subtitleLanguage: "English",
        genre: "Documentary",
        category: FilmCategory.DOCUMENTARY,
        poster: img("photo-1467269204594-9661b134dd2b"),
        backdrop: img("photo-1599946347371-68eb71b16afc"),
        featured: true,
        status: PublishStatus.PUBLISHED,
        publishedAt: new Date("2026-07-01"),
        festivalEditionId: edition.id,
        people: { create: [{ personId: lukas.id, credit: "Director" }] },
      },
    }),
    prisma.film.create({
      data: {
        title: "Rivers Remember",
        slug: "rivers-remember",
        shortDescription: "Two sisters inherit a house on the Ganga and a silence between them.",
        synopsis:
          "After their father’s death, Nila and Tara return to a house that floods every monsoon. Priya Menon leads a film about water, property, and the stories women are asked to carry.",
        director: "Kavita Iyer",
        year: 2025,
        runtime: 104,
        country: "India",
        language: "Hindi, English",
        subtitleLanguage: "English, German",
        genre: "Drama",
        category: FilmCategory.FEATURE,
        poster: img("photo-1536440136628-849c177e76a1"),
        backdrop: img("photo-1507525428034-b723cf961d3e"),
        featured: true,
        status: PublishStatus.PUBLISHED,
        publishedAt: new Date("2026-07-01"),
        festivalEditionId: edition.id,
        people: { create: [{ personId: priya.id, credit: "Lead actor" }] },
      },
    }),
    prisma.film.create({
      data: {
        title: "Saffron & Snow",
        slug: "saffron-and-snow",
        shortDescription: "A 22-minute film about a Kashmiri student in Munich in January.",
        synopsis:
          "A short about homesickness, a saffron tin, and the first snow a character has ever touched.",
        director: "Leila Habib",
        year: 2026,
        runtime: 22,
        country: "Germany / India",
        language: "Urdu, German",
        subtitleLanguage: "English",
        genre: "Drama",
        category: FilmCategory.SHORT,
        poster: img("photo-1419242902214-272b3f66ee7a"),
        featured: false,
        status: PublishStatus.PUBLISHED,
        publishedAt: new Date("2026-07-10"),
        festivalEditionId: edition.id,
      },
    }),
    prisma.film.create({
      data: {
        title: "After the Partition of Light",
        slug: "after-the-partition-of-light",
        shortDescription: "An experimental essay on archives, grain, and two partitioned skies.",
        synopsis:
          "Found footage from Delhi and Hamburg is re-photographed until the film itself begins to remember.",
        director: "Nora Sen",
        year: 2024,
        runtime: 48,
        country: "India / Germany",
        language: "Silent / English intertitles",
        genre: "Essay",
        category: FilmCategory.EXPERIMENTAL,
        poster: img("photo-1478720568477-152d9b164e26"),
        featured: false,
        status: PublishStatus.PUBLISHED,
        publishedAt: new Date("2026-07-10"),
        festivalEditionId: edition.id,
      },
    }),
    prisma.film.create({
      data: {
        title: "Kinder der Grenze",
        originalTitle: "Children of the Border",
        slug: "kinder-der-grenze",
        shortDescription: "A hand-drawn animation about children who live on a line on a map.",
        synopsis:
          "Arjun Desai’s debut animation follows two children who meet at a fence and invent a country of their own.",
        director: "Arjun Desai",
        year: 2026,
        runtime: 14,
        country: "Germany",
        language: "German",
        subtitleLanguage: "English",
        genre: "Animation",
        category: FilmCategory.ANIMATION,
        poster: img("photo-1518676590629-3dcbd9c5a5c9"),
        featured: true,
        status: PublishStatus.PUBLISHED,
        publishedAt: new Date("2026-07-12"),
        festivalEditionId: edition.id,
        people: { create: [{ personId: arjun.id, credit: "Director" }] },
      },
    }),
  ]);

  const [monsoon, berlin, rivers, saffron, light, kinder] = films;

  await Promise.all([
    prisma.screening.create({
      data: {
        filmId: monsoon.id,
        venueId: mmb.id,
        festivalEditionId: edition.id,
        date: new Date("2026-08-14"),
        startTime: "19:00",
        endTime: "21:10",
        ticketUrl: "https://example.com/tickets/monsoon",
        status: ScreeningStatus.SCHEDULED,
        notes: "Opening night screening",
      },
    }),
    prisma.screening.create({
      data: {
        filmId: berlin.id,
        venueId: ihc.id,
        festivalEditionId: edition.id,
        date: new Date("2026-08-15"),
        startTime: "11:00",
        endTime: "12:40",
        status: ScreeningStatus.SCHEDULED,
      },
    }),
    prisma.screening.create({
      data: {
        filmId: rivers.id,
        venueId: mmb.id,
        festivalEditionId: edition.id,
        date: new Date("2026-08-15"),
        startTime: "18:30",
        endTime: "20:20",
        status: ScreeningStatus.SCHEDULED,
      },
    }),
    prisma.screening.create({
      data: {
        filmId: saffron.id,
        venueId: goethe.id,
        festivalEditionId: edition.id,
        date: new Date("2026-08-16"),
        startTime: "16:00",
        endTime: "16:30",
        status: ScreeningStatus.SCHEDULED,
      },
    }),
    prisma.screening.create({
      data: {
        filmId: light.id,
        venueId: goethe.id,
        festivalEditionId: edition.id,
        date: new Date("2026-08-16"),
        startTime: "17:00",
        endTime: "18:00",
        status: ScreeningStatus.SCHEDULED,
      },
    }),
    prisma.screening.create({
      data: {
        filmId: kinder.id,
        venueId: ihc.id,
        festivalEditionId: edition.id,
        date: new Date("2026-08-17"),
        startTime: "10:30",
        endTime: "10:50",
        status: ScreeningStatus.SCHEDULED,
      },
    }),
    prisma.screening.create({
      data: {
        filmId: monsoon.id,
        venueId: ihc.id,
        festivalEditionId: edition.id,
        date: new Date("2026-08-18"),
        startTime: "20:00",
        endTime: "22:10",
        status: ScreeningStatus.SCHEDULED,
      },
    }),
  ]);

  const opening = await prisma.event.create({
    data: {
      title: "Opening Ceremony",
      slug: "opening-ceremony",
      eventType: EventType.CEREMONY,
      shortDescription: "Welcome remarks, a short performance, and the opening film.",
      description:
        "The 2026 edition opens at Max Mueller Bhavan. Speeches will be short. The evening belongs to Monsoon Letters.",
      image: img("photo-1492684223066-81342ee5ff30"),
      startDate: new Date("2026-08-14"),
      startTime: "18:00",
      endTime: "19:00",
      venueId: mmb.id,
      festivalEditionId: edition.id,
      featured: true,
      status: PublishStatus.PUBLISHED,
      publishedAt: new Date("2026-07-01"),
      people: {
        create: [
          { personId: ananya.id, credit: "Guest of honour" },
          { personId: farhan.id, credit: "Host" },
        ],
      },
    },
  });

  await prisma.event.create({
    data: {
      title: "Indo-German Co-Productions",
      slug: "indo-german-coproductions",
      eventType: EventType.PANEL,
      shortDescription: "Producers and programmers on how films actually get made across two industries.",
      description:
        "A practical conversation about treaties, money, language, and the work of producing between India and Germany.",
      image: img("photo-1475721027785-f74eccf877e2"),
      startDate: new Date("2026-08-15"),
      startTime: "14:00",
      endTime: "15:30",
      venueId: ihc.id,
      festivalEditionId: edition.id,
      featured: true,
      status: PublishStatus.PUBLISHED,
      publishedAt: new Date("2026-07-01"),
      registrationUrl: "https://example.com/register/panel",
      people: {
        create: [
          { personId: sofia.id, credit: "Panelist" },
          { personId: farhan.id, credit: "Moderator" },
          { personId: lukas.id, credit: "Panelist" },
        ],
      },
    },
  });

  await prisma.event.create({
    data: {
      title: "Masterclass with Ananya Rao",
      slug: "masterclass-ananya-rao",
      eventType: EventType.MASTERCLASS,
      shortDescription: "On writing bilingual dialogue and shooting rain that feels true.",
      description:
        "Ananya Rao walks through scenes from Monsoon Letters — how the letters were written, how the rain was scheduled, and what she cut.",
      image: img("photo-1485846234645-a62644f84728"),
      startDate: new Date("2026-08-16"),
      startTime: "11:00",
      endTime: "13:00",
      venueId: goethe.id,
      festivalEditionId: edition.id,
      featured: true,
      status: PublishStatus.PUBLISHED,
      publishedAt: new Date("2026-07-01"),
      capacity: 80,
      people: { create: [{ personId: ananya.id, credit: "Speaker" }] },
    },
  });

  await prisma.event.create({
    data: {
      title: "Closing Night Reception",
      slug: "closing-night",
      eventType: EventType.NETWORKING,
      shortDescription: "A last evening for guests, press, and the public.",
      description: "Drinks, a short recap of the week, and the closing remarks.",
      image: img("photo-1510812431401-41d2bd2722f3"),
      startDate: new Date("2026-08-20"),
      startTime: "19:30",
      endTime: "22:00",
      venueId: ihc.id,
      festivalEditionId: edition.id,
      featured: false,
      status: PublishStatus.PUBLISHED,
      publishedAt: new Date("2026-07-01"),
    },
  });

  await prisma.article.create({
    data: {
      title: "Indo-German Film Week 2026 is now open",
      slug: "igfw-2026-is-now-open",
      excerpt: "The seventh edition opens tonight in New Delhi with Monsoon Letters.",
      content: `<p>Indo-German Film Week 2026 opens this evening at Max Mueller Bhavan. Six films, four public conversations, and a week of shared screens between India and Germany.</p><p>Tickets for remaining screenings are available through the schedule. Press accreditation remains open until 16 August.</p>`,
      coverImage: img("photo-1489599849927-2ee91cede3ba"),
      authorId: editor.id,
      category: "announcement",
      tags: "opening, 2026",
      festivalEditionId: edition.id,
      status: PublishStatus.PUBLISHED,
      publishedAt: new Date("2026-08-14T08:00:00"),
      featured: true,
      seoTitle: "IGFW 2026 is now open",
    },
  });

  await prisma.article.create({
    data: {
      title: "Ananya Rao on writing letters that were never meant to be sent",
      slug: "ananya-rao-monsoon-letters",
      excerpt: "The director of the opening film on bilingual dialogue, rain, and a tin of unsent mail.",
      content: `<p>“The letters are not a plot device,” Ananya Rao says. “They are the only honest conversation the family ever had.”</p><p>Monsoon Letters premieres tonight. Rao will hold a masterclass on 16 August.</p>`,
      coverImage: img("photo-1500530855697-b586d89ba3ee"),
      authorId: editor.id,
      category: "interview",
      tags: "interview, monsoon-letters",
      festivalEditionId: edition.id,
      status: PublishStatus.PUBLISHED,
      publishedAt: new Date("2026-08-13T10:00:00"),
      featured: true,
    },
  });

  await prisma.article.create({
    data: {
      title: "What the first weekend looked like",
      slug: "first-weekend-recap",
      excerpt: "A recap of opening night and Saturday’s screenings — scheduled to publish on Monday.",
      content: `<p>This recap will go live after the first weekend. Editors can leave it scheduled.</p>`,
      coverImage: img("photo-1517604931442-7e0c8ed2963c"),
      authorId: admin.id,
      category: "recap",
      festivalEditionId: edition.id,
      status: PublishStatus.SCHEDULED,
      scheduledAt: new Date("2026-08-17T09:00:00"),
    },
  });

  await prisma.sponsor.createMany({
    data: [
      {
        name: "Goethe-Institut / Max Mueller Bhavan",
        website: "https://www.goethe.de/ins/in/en/sta/new.html",
        description: "Cultural partner and host venue.",
        tier: SponsorTier.TITLE_PARTNER,
        sortOrder: 1,
        featured: true,
        published: true,
        festivalEditionId: edition.id,
        logo: img("photo-1560179707-f14e90ef3623"),
      },
      {
        name: "German Films",
        website: "https://www.german-films.de",
        tier: SponsorTier.PRESENTING_PARTNER,
        sortOrder: 2,
        featured: true,
        published: true,
        festivalEditionId: edition.id,
        logo: img("photo-1486406146926-c627a92ad1ab"),
      },
      {
        name: "India Habitat Centre",
        website: "https://www.indiahabitat.org",
        tier: SponsorTier.CULTURAL_PARTNER,
        sortOrder: 3,
        featured: true,
        published: true,
        festivalEditionId: edition.id,
        logo: img("photo-1486325212027-8081e485255e"),
      },
      {
        name: "The Hindu",
        website: "https://www.thehindu.com",
        tier: SponsorTier.MEDIA_PARTNER,
        sortOrder: 4,
        published: true,
        festivalEditionId: edition.id,
        logo: img("photo-1504711434969-e33886168f5c"),
      },
    ],
  });

  await prisma.homepageHero.createMany({
    data: [
      {
        title: "Indo-German Film Week",
        subtitle: "2026 · New Delhi",
        description: "Stories that connect India and Germany through cinema.",
        backgroundImage: img("photo-1489599849927-2ee91cede3ba"),
        primaryButtonLabel: "Explore films",
        primaryButtonUrl: "/films",
        secondaryButtonLabel: "View schedule",
        secondaryButtonUrl: "/schedule",
        sortOrder: 1,
        durationSeconds: 7,
        active: true,
      },
      {
        title: "Monsoon Letters",
        subtitle: "Opening night · 14 August",
        description: "Ananya Rao’s second feature opens the festival at Max Mueller Bhavan.",
        backgroundImage: img("photo-1500530855697-b586d89ba3ee"),
        primaryButtonLabel: "See the film",
        primaryButtonUrl: "/films/monsoon-letters",
        secondaryButtonLabel: "Opening ceremony",
        secondaryButtonUrl: "/events/opening-ceremony",
        sortOrder: 2,
        durationSeconds: 6,
        active: true,
      },
      {
        title: "The week’s conversations",
        subtitle: "Panels and masterclasses",
        description: "Co-productions, bilingual writing, and the people who make the work.",
        backgroundImage: img("photo-1475721027785-f74eccf877e2"),
        primaryButtonLabel: "View events",
        primaryButtonUrl: "/events",
        secondaryButtonLabel: "Meet the guests",
        secondaryButtonUrl: "/people",
        sortOrder: 3,
        durationSeconds: 6,
        active: true,
      },
    ],
  });

  await prisma.siteSetting.create({
    data: {
      id: "default",
      festivalName: "Indo-German Film Week",
      festivalTagline: "Stories that connect India and Germany through cinema.",
      contactEmail: "press@igfw.org",
      contactPhone: "+91 11 2345 6789",
      address: "Max Mueller Bhavan, 3 Kasturba Gandhi Marg, New Delhi",
      instagram: "https://instagram.com",
      twitter: "https://x.com",
      facebook: "https://facebook.com",
      youtube: "https://youtube.com",
      defaultSeoTitle: "Indo-German Film Week",
      defaultSeoDescription:
        "A festival of Indian and German cinema in New Delhi — films, guests, and conversations.",
      defaultOgImage: img("photo-1489599849927-2ee91cede3ba"),
      footerText: "Indo-German Film Week. A cultural programme of cinema, conversation, and exchange.",
      ctaLabel: "View schedule",
      ctaUrl: "/schedule",
    },
  });

  const header = [
    ["Home", "/", 1],
    ["Films", "/films", 2],
    ["Schedule", "/schedule", 3],
    ["Events", "/events", 4],
    ["Articles", "/articles", 5],
    ["Guests", "/people", 6],
    ["About", "/about", 7],
    ["Contact", "/contact", 8],
  ] as const;

  await prisma.navigationItem.createMany({
    data: [
      ...header.map(([label, href, sortOrder]) => ({
        label,
        href,
        location: "HEADER" as const,
        sortOrder,
      })),
      { label: "Films", href: "/films", location: "FOOTER", sortOrder: 1 },
      { label: "Schedule", href: "/schedule", location: "FOOTER", sortOrder: 2 },
      { label: "Press", href: "/press", location: "FOOTER", sortOrder: 3 },
      { label: "Venues", href: "/venues", location: "FOOTER", sortOrder: 4 },
      { label: "Contact", href: "/contact", location: "FOOTER", sortOrder: 5 },
    ],
  });

  await prisma.auditLog.create({
    data: {
      userId: admin.id,
      action: "seeded",
      entity: "FestivalEdition",
      entityId: edition.id,
    },
  });

  console.log("Seeded Indo-German Film Week 2026");
  console.log("Admin: admin@igfw.org / admin1234");
  console.log("Editor: editor@igfw.org / editor1234");
  console.log(`Opening event: ${opening.slug}`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
