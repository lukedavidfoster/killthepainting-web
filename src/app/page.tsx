import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import Link from "next/link";
import { Trailer } from "@/components/Trailer";
import { film } from "@/content/film";
import { movieJsonLd } from "@/lib/jsonld";

const creditInstagram: Record<string, string> = {
  "Michelle Shaubi": "https://www.instagram.com/misha_rose1/",
  "James Salzer": "https://www.instagram.com/salzerjame/",
  "John Layton": "https://www.instagram.com/john_layton7/",
  "Brothers Wash and Dry": "https://www.instagram.com/brotherswashanddry/",
  "Daniel Brandon (Daan Hutting)": "https://www.instagram.com/daniel.brandon.ams/",
  "Daniel Sofer דניאל סופר": "https://www.instagram.com/danny_boy_jack/",
  "Josh Smith": "https://www.instagram.com/ipromiseimnotasloth/",
  "Lucas Washington": "https://www.instagram.com/lucas_wash/",
  "Luke David Foster": "https://www.instagram.com/lukedavidfoster/",
  "Michael Pezzuto": "https://www.instagram.com/michael.pezzuto/",
  "Sydney Paige": "https://www.instagram.com/the.feral.feline/",
  "Sampson Dahl": "https://www.instagram.com/sampson.dhw/",
};

function CreditName({ name }: { name: string }) {
  const href = creditInstagram[name];
  if (!href) return name;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-pink focus-visible:text-pink transition-colors"
    >
      {name}
    </a>
  );
}

const soundtrackTracks = [
  "Lenny Waltz",
  "Pastel Feelings",
  "Malamore 4 Prez",
  "This Fucking Thing",
  "Like Drugs",
  "Try Drugs",
  "Paint Thinner",
  "Meaningless Mindless Garble",
  "Muse",
  "Paint Nothing",
  "Signature",
  "Mr. Masterpiece",
  "Rudy Waltz",
  "Lennys Lost It",
  "The Transference",
  "Hideous",
  "Obsessus Carbasus",
  "Finally, The Flute",
  "Rudy's Theme",
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h2 className="caps text-pink mb-8 text-[0.74rem]">{children}</h2>;
}

export default function Home() {
  const director = film.credits.find(
    (c) => /direct/i.test(c.role) && c.name !== "TODO",
  )?.name;
  const credits = film.credits.filter((c) => c.name !== "TODO" && c.role !== "Starring");
  const email = film.links.contactEmail;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(movieJsonLd()) }}
      />
      <Nav />

      <main>
        <Hero />

        {/* About and trailer sit together: the frame on the left, the pitch on
            the right, the way the key art pairs image with type. */}
        <section id="about" className="bg-ink border-t border-white/8">
          <div className="mx-auto grid max-w-[82rem] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-28">
            <div id="watch" className="scroll-mt-28">
              <Trailer
                youTubeId="6EGvedCnnR4"
                still={null}
                stillAlt=""
                filmTitle={film.title}
                videoTitle="KILL THE PAINTING | OFFICIAL TRAILER"
              />
            </div>

            <div className="@container max-w-[34rem] min-w-0">
              <h2 className="caps text-pink text-[0.82rem] leading-[1.8]">
                {film.aboutHeading}
              </h2>
              <div className="mt-7 space-y-5 text-[1.18rem] leading-[1.65]">
                {film.synopsis.map((para) => (
                  <p key={para.slice(0, 24)}>
                    {para.startsWith(film.title) ? (
                      <>
                        <i>{film.title}</i>
                        {para.slice(film.title.length)}
                      </>
                    ) : (
                      para
                    )}
                  </p>
                ))}
              </div>
              <hr className="border-pink mt-10 w-16 border-0 border-t-2" />
              <p className="caps text-haze mt-6 text-[0.72rem]">
                {director && director !== "TODO" ? `A film by ${director} · ` : ""}
                {film.year}
                {film.runtimeMinutes ? ` · ${film.runtimeMinutes} min` : ""}
              </p>
              <nav
                aria-label="Explore the film"
                className="text-pink mt-7 flex items-center gap-[1.4cqw] overflow-x-auto [font-family:var(--font-ui)] text-[clamp(0.5625rem,3.1cqw,0.75rem)] font-medium whitespace-nowrap uppercase @[30rem]:tracking-widest"
              >
                <span className="text-haze @[26rem]:text-[0.82rem] @[26rem]:tracking-[0.2em]">
                  SEE MORE:
                </span>
                {[
                  ["Trailers", "/trailers"],
                  ["Merch", "#merch"],
                  ["Soundtrack", "#soundtrack"],
                  ["Posters", "#posters"],
                ].map(([label, href], index) => (
                  <span key={href} className="flex items-center gap-[1.4cqw]">
                    {index > 0 && (
                      <span aria-hidden="true" className="text-haze">
                        /
                      </span>
                    )}
                    <Link href={href} className="py-3 transition-colors hover:text-white">
                      {label}
                    </Link>
                  </span>
                ))}
              </nav>
              <div className="mt-3 flex flex-wrap items-center gap-5">
                <p className="caps text-haze text-[0.82rem] leading-none">
                  ADD TO YOUR WATCHLIST:
                </p>
                <a
                  href={film.links.letterboxd}
                  aria-label="Add Kill the Painting to your watchlist on Letterboxd"
                  className="text-bone hover:text-pink transition-colors"
                >
                  <svg
                    className="block h-[0.82rem] w-auto"
                    viewBox="2 2 44 20"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" fill="#ff8000" />
                    <circle cx="24" cy="12" r="10" fill="#00e054" />
                    <circle cx="36" cy="12" r="10" fill="#40bcf4" />
                  </svg>
                </a>
              </div>{" "}
            </div>
          </div>
        </section>

        <section id="merch" className="border-t border-white/8">
          <div className="mx-auto max-w-[82rem] px-6 py-20 sm:px-10 lg:px-16">
            <div className="caps text-pink mb-8 flex items-start justify-between gap-4 text-[0.74rem] lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.3fr)] lg:gap-10">
              <h2>Merch</h2>
              <span className="text-right lg:col-start-3">Store Coming Soon</span>
            </div>
            <figure className="@container w-full">
              <div className="mx-auto max-w-[42rem]">
                <Trailer
                  youTubeId="IfS3z6lp4jM"
                  still={null}
                  stillAlt=""
                  filmTitle="Kill the Painting"
                  videoTitle="Kill the Painting — Merch"
                />
              </div>
              <figcaption className="text-haze mx-auto mt-6 max-w-[42rem] text-left">
                <p className="caps w-fit max-w-[42rem] text-right text-[0.68rem] leading-[2] sm:text-[0.78rem]">
                  <span className="block">
                    <span className="text-bone text-[1.1em]">Holistically Analog,</span>{" "}
                    Human Designed, Hand Printed,
                  </span>
                  <span className="block">
                    100% Cotton, <span className="text-pink">Seductively Sexy.</span>
                  </span>
                </p>
                <div className="mx-auto mt-6 flex max-w-[42rem] flex-col items-end gap-1 text-right">
                  <p className="caps text-bone border-b border-current pb-1 text-[1.1rem] leading-none sm:text-[1.5rem] lg:text-[1.8rem]">
                    <span className="block [text-box-edge:cap_alphabetic] [text-box-trim:trim-both]">
                      KILL THE PAINTING TEES
                    </span>
                  </p>
                  <Link
                    href="/gallery"
                    className="caps text-pink hover:text-bone block text-[0.74rem] leading-none transition-colors [text-box-edge:cap_alphabetic] [text-box-trim:trim-both]"
                  >
                    VIEW THE GALLERY →
                  </Link>
                </div>
              </figcaption>
            </figure>
            <p className="mt-10 text-center">
              <Link
                href="/making-the-merch"
                className="caps text-haze hover:text-pink text-[0.82rem] underline underline-offset-4 transition-colors"
              >
                (MAKING TEES - BEHIND THE SCENES)
              </Link>
            </p>
          </div>
        </section>

        {film.laurels.length > 0 && (
          <section aria-label="Selections and awards" className="border-t border-white/8">
            <ul className="mx-auto flex max-w-[82rem] flex-wrap items-center justify-center gap-x-12 gap-y-8 px-6 py-14 sm:px-10">
              {film.laurels.map((laurel) => (
                <li key={laurel.src}>
                  <Image
                    src={laurel.src}
                    alt={laurel.alt}
                    width={160}
                    height={96}
                    className="h-[76px] w-auto"
                  />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section id="soundtrack" className="bg-ink border-t border-white/8">
          <div className="mx-auto max-w-[82rem] px-6 py-20 sm:px-10 lg:px-16">
            <div className="caps text-pink mb-8 flex items-start justify-between gap-4 text-[0.74rem] lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.3fr)] lg:gap-10">
              <h2>Soundtrack</h2>
              <h3 className="caps text-haze hidden text-[0.74rem] lg:block">
                Track List
              </h3>
              <a
                href={film.links.soundtrack}
                className="text-right underline underline-offset-4"
              >
                LISTEN HERE →
              </a>
            </div>

            <div className="mb-10 grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:gap-x-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.3fr)] lg:gap-10">
              <div className="order-2 max-w-[18rem] min-w-0 lg:order-1">
                <dl className="space-y-2">
                  {[
                    ["Guitar", "Daniel Sofer דניאל סופר"],
                    ["Bass", "Daniel Brandon (Daan Hutting)"],
                    ["Drums", "James Salzer"],
                    ["Sax", "John Layton"],
                    ["Vocals", "Michelle Shaubi"],
                    ["Piano", "Sampson Dahl"],
                    ["Keys", "Michael Pezzuto"],
                  ].map(([role, name]) => (
                    <div key={role}>
                      <dt className="caps text-haze text-[0.65rem]">{role}</dt>
                      <dd className="text-bone mt-0.5 text-[1rem] leading-snug">
                        <bdi>
                          <CreditName name={name} />
                        </bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
                <dl className="mt-5 space-y-2">
                  <div>
                    <dt className="caps text-haze text-[0.65rem]">Recorded by</dt>
                    <dd className="text-bone mt-0.5 text-[1rem] leading-snug">
                      <CreditName name="Sampson Dahl" />
                    </dd>
                  </div>
                  <div>
                    <dt className="caps text-haze text-[0.65rem]">At</dt>
                    <dd className="text-bone mt-0.5 text-[1rem] leading-snug">
                      <CreditName name="Brothers Wash and Dry" />,
                      <br />
                      Ridgewood, Queens, NY.
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="order-3 min-w-0 lg:order-2">
                <h3 className="caps text-haze mb-3 text-[0.65rem] lg:hidden">
                  Track List
                </h3>
                <ol className="space-y-1.5">
                  {soundtrackTracks.map((title, index) => (
                    <li
                      key={title}
                      className="text-bone grid grid-cols-[1.5rem_minmax(0,1fr)] gap-2 text-[0.95rem] leading-snug"
                    >
                      <span className="text-haze tabular-nums">{index + 1}.</span>
                      <span>{title}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="order-1 col-span-2 w-full max-w-[24rem] justify-self-center lg:order-3 lg:col-span-1 lg:self-center lg:justify-self-end">
                <a
                  href={film.links.soundtrack}
                  aria-label="Listen to the Kill the Painting soundtrack on Bandcamp"
                  className="block w-full"
                >
                  <Image
                    src="/images/original-soundtrack.png"
                    alt="Kill the Painting Original Soundtrack by David and the Lenny’s"
                    width={3000}
                    height={3000}
                    sizes="(max-width: 432px) calc(100vw - 48px), 384px"
                    className="h-auto w-full"
                  />
                </a>
              </div>
            </div>

            <p className="mt-8 text-center">
              <Link
                href="/album-recording"
                className="caps text-haze hover:text-pink text-[0.82rem] underline underline-offset-4 transition-colors"
              >
                (ALBUM RECORDING - BEHIND THE SCENES)
              </Link>
            </p>
          </div>
        </section>

        <section id="credits" className="border-t border-white/8">
          <div className="mx-auto flex max-w-[82rem] flex-col gap-14 px-6 py-20 sm:px-10 lg:px-16">
            <div className="max-w-[34rem] grow">
              <SectionLabel>Credits</SectionLabel>
              <dl className="space-y-4">
                {credits.map((credit) => (
                  <div
                    key={credit.role}
                    className="grid grid-cols-[13rem_1fr] gap-x-5 gap-y-1 max-[30rem]:grid-cols-1"
                  >
                    <dt className="caps text-haze pt-1 text-[0.66rem]">{credit.role}</dt>
                    <dd className="text-bone m-0 text-[1.05rem]">
                      <CreditName name={credit.name} />
                    </dd>
                  </div>
                ))}
              </dl>
              <h3 className="caps text-haze mt-8 mb-4 text-[0.66rem]">Starring</h3>
              <dl className="space-y-4">
                {film.cast.map((member) => (
                  <div
                    key={member.character}
                    className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-5 sm:grid-cols-[13rem_1fr]"
                  >
                    <dt className="text-haze text-[1.05rem]">{member.character}</dt>
                    <dd className="text-bone m-0 text-[1.05rem]">
                      <CreditName name={member.actor} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section
          id="posters"
          aria-label="Film posters"
          className="bg-ink border-t border-white/8"
        >
          <div className="mx-auto max-w-[82rem] px-6 py-20 sm:px-10 lg:px-16">
            <div
              aria-label="Film poster triptych"
              className="grid grid-cols-3 items-start gap-3 sm:gap-6"
            >
              {film.painterTriptych.map((poster) => (
                <Link
                  key={poster.src}
                  href="/posters-gallery"
                  aria-label={`View posters gallery: ${poster.alt}`}
                >
                  <Image
                    src={poster.src}
                    alt={poster.alt}
                    width={2448}
                    height={4338}
                    unoptimized
                    sizes="(max-width: 640px) 30vw, (max-width: 1312px) 28vw, 390px"
                    className="h-auto w-full"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="caps border-t border-white/8 text-[0.66rem]">
        <div className="mx-auto flex max-w-[82rem] flex-col items-start gap-1 px-6 py-16 sm:px-10 lg:px-16">
          {email && (
            <a
              href={`mailto:${email}`}
              className="text-bone hover:text-pink text-sm tracking-normal normal-case transition-colors"
            >
              {email}
            </a>
          )}

          <p className="text-haze">
            &copy; {film.year} {film.title}
          </p>
        </div>
      </footer>
    </>
  );
}
