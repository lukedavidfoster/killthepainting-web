/**
 * Single source of truth for everything the site says about the film.
 *
 * Every value marked TODO is a placeholder. Replace it before launch; see the
 * "What we still need" section of README.md.
 */

export type Credit = { role: string; name: string };

export type Screening = {
  /** ISO date, e.g. "2026-03-14". */
  date: string;
  /** Festival, cinema, or platform name. */
  venue: string;
  /** City and region, or "Streaming". */
  place: string;
  /** Ticket or watch link. Omit it while the link is not live. */
  url?: string;
};

export type Laurel = {
  /** Path under /public, e.g. "/images/laurels/sxsw.png". */
  src: string;
  /** Festival and award, for screen readers. */
  alt: string;
};

export type PressQuote = {
  quote: string;
  outlet: string;
  url?: string;
};

export const film = {
  title: "Kill the Painting",

  /** Set over the hero. Keep it to one sentence. */
  tagline:
    "Lenny the Painter is an unstoppable force of modern art. But now he can't paint.",

  /** The one-line pitch above the synopsis. */
  aboutHeading: "What is a painting actually worth?",

  synopsis: [
    "Abandoned by his muse. Creatively void. Vulnerable. Painting sensation Lenny Lonnagain needs something to inspire him. Anything... to inspire him.",
  ],

  /** Runtime in minutes, or null while it is not locked. */
  runtimeMinutes: 61 as number | null,

  /** Release or festival-premiere year. */
  year: 2026,

  /** YouTube video id only — the part after "v=". */
  trailerYouTubeId: "dq1hsrCel_o",

  /** Designed title treatment, transparent PNG, at least 1800px wide. */
  titleArtwork: { src: "/images/title-treatment.png" },

  /** Full-bleed hero frame. 16:9 or wider, at least 2400px across. */
  heroStill: {
    src: "/images/hero.jpg",
    alt: "The artist lying against a graffiti wall, looking up",
  },

  /** Frame beside the synopsis, and behind the trailer play button. 16:9. */
  aboutStill: {
    src: "/images/about.jpg",
    alt: "TODO: describe this frame",
  },

  /** Key art. 2:3 poster, at least 1200x1800. */
  poster: {
    src: "/images/poster.jpg",
    alt: "Kill the Painting poster: Lenny stands at a blank canvas",
  },

  /** Lenny/The Painter triptych, ordered from left to right. */
  painterTriptych: [
    {
      src: "/images/goodbye-lenny/02-final.png",
      alt: "Kill the Painting: Lenny looking upward, a film by Luke David Foster",
    },
    {
      src: "/images/goodbye-lenny/01-final.png",
      alt: "Lenny looking forward, starring Michael Pezzuto",
    },
    {
      src: "/images/goodbye-lenny/05-final.png",
      alt: "Lenny grinning, December 24, 2026",
    },
  ],

  /** Classic posters, ordered from left to right. */
  posterTriptych: [
    {
      src: "/images/poster-1.jpg",
      alt: "Kill the Painting poster: a close-up of Lenny against a graffiti wall",
    },
    {
      src: "/images/poster.jpg",
      alt: "Kill the Painting poster: Lenny stands at a blank canvas",
    },
    {
      src: "/images/poster-2.jpg",
      alt: "Kill the Painting poster: Lenny sits beside a blank canvas on a bridge",
    },
  ],

  /** A credit whose name is still "TODO" is left off the page. */
  credits: [
    { role: "Written, directed and edited by", name: "Luke David Foster" },
    { role: "Shot and co-directed by", name: "Lucas Washington" },
    { role: "Cinematography", name: "TODO" },
    { role: "Music by", name: "TODO" },
    {
      role: "Starring",
      name: "Michael Pezzuto, Josh Smith, Sydney Paige, Luke David Foster",
    },
  ] satisfies Credit[],

  cast: [
    { character: "Lenny Lonnagain", actor: "Michael Pezzuto" },
    { character: "David Mannequin", actor: "Josh Smith" },
    { character: "Rudy Malamore", actor: "Luke David Foster" },
    { character: "Molly", actor: "Sydney Paige" },
  ],

  laurels: [] as Laurel[],

  press: [] as PressQuote[],

  screenings: [] as Screening[],

  links: {
    movie: "https://youtu.be/T2gvlJsGzhk?si=clSJ_z44GPAF0j9B",
    /** Press kit. Drop the PDF at public/press-kit.pdf. */
    pressKit: "/press-kit.pdf",
    instagram: "https://www.instagram.com/killthepainting/",
    youtube: "https://www.youtube.com/@lukedavidfoster",
    x: "",
    letterboxd: "https://letterboxd.com/film/kill-the-painting/",
    soundtrack:
      "https://lukedavidfoster.bandcamp.com/album/kill-the-painting-original-soundtrack",
    /**
     * Set this to publish the contact section. While it is empty the section and
     * its navigation entry are both left off the page.
     */
    contactEmail: "contact@killthepainting.com",
  },

  /** Canonical origin, no trailing slash. Set once the domain is live. */
  siteUrl: "https://killthepainting.com",
} as const;

export const sections = [
  { id: "top", label: "Home" },
  { id: "watch-the-movie", label: "WATCH THE MOVIE", href: film.links.movie },
  { id: "about", label: "About" },
  { id: "trailers", label: "Trailers", href: "/trailers" },
  { id: "merch", label: "Merch" },
  { id: "soundtrack", label: "Soundtrack" },
  { id: "posters", label: "Posters" },
  { id: "contact", label: "Contact", href: `mailto:${film.links.contactEmail}` },
] as const;
