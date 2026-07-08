import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { MobileNav } from "@/components/MobileNav";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { resolveLocale, type Locale } from "@/lib/i18n";
import {
  externalLinks,
  getJourneyEntries,
  getTranslations,
} from "@/lib/translations";

type PageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  const locale = resolveLocale(lang);
  const t = getTranslations(locale);

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      languages: {
        en: "/?lang=en",
        es: "/?lang=es",
      },
    },
  };
}

function SectionHeading({
  id,
  eyebrow,
  children,
}: {
  id: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-crimson">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
      >
        {children}
      </h2>
    </div>
  );
}

export default async function Home({ searchParams }: PageProps) {
  const { lang } = await searchParams;
  const locale: Locale = resolveLocale(lang);
  const t = getTranslations(locale);
  const journey = getJourneyEntries(locale);

  const navItems = [
    { href: "#about", label: t.nav.about },
    { href: "#journey", label: t.nav.journey },
    { href: "#research", label: t.nav.research },
    { href: "#publications", label: t.nav.publications },
    { href: "#teaching", label: t.nav.teaching },
    { href: "#talks", label: t.nav.talks },
    { href: "#contact", label: t.nav.contact },
  ];

  const featuredResearch = t.research.projects.filter((p) => p.featured);
  const moreResearch = t.research.projects.filter((p) => !p.featured);
  const featuredPubs = t.publications.items.filter((p) => p.featured);
  const morePubs = t.publications.items.filter((p) => !p.featured);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-paper focus:px-4 focus:py-2 focus:text-ink focus:shadow-lg"
      >
        {t.skipToContent}
      </a>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-mist/80 bg-paper/90 backdrop-blur-md">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link
            href={`/?lang=${locale}`}
            className="font-serif text-base font-medium text-ink sm:text-lg"
          >
            {t.hero.name}
          </Link>
          <nav
            aria-label={locale === "es" ? "Secciones" : "Sections"}
            className="hidden items-center gap-5 lg:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-hover text-sm text-slate"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <LanguageSwitch locale={locale} />
            </div>
            <MobileNav
              locale={locale}
              items={navItems}
              menuLabel={t.nav.menu}
              closeLabel={t.nav.close}
            />
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section
          aria-labelledby="hero-title"
          className="relative min-h-[calc(100svh-0px)] w-full overflow-hidden bg-ink"
        >
          <Image
            src="/malan-hero.jpg"
            alt={t.hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_20%] opacity-50"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/40"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent"
            aria-hidden
          />

          <div className="relative mx-auto flex min-h-[calc(100svh-0px)] max-w-6xl flex-col justify-end px-5 pb-20 pt-28 sm:px-8 sm:pb-24">
            <div className="max-w-3xl">
              <p className="font-mono text-sm font-medium tracking-wide text-gold">
                {t.hero.field}
                <span className="text-white/40"> · </span>
                <span className="text-white/70">{t.hero.university}</span>
              </p>
              <h1
                id="hero-title"
                className="mt-4 font-serif text-5xl font-medium leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl"
              >
                {t.hero.name}
                <span className="ml-2 text-3xl font-normal text-white/50 sm:text-4xl">
                  , {t.hero.credentials}
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl sm:leading-relaxed">
                {t.hero.tagline}
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={externalLinks.cs50}
                  className="btn-primary inline-flex min-h-11 items-center rounded-md bg-gold px-6 py-2.5 text-sm font-semibold text-ink"
                >
                  {t.hero.cta}
                </a>
                <a
                  href={externalLinks.cv}
                  className="btn-outline inline-flex min-h-11 items-center rounded-md border border-white/30 px-6 py-2.5 text-sm font-medium text-white hover:border-white/60 hover:bg-white/10"
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>
              <p className="mt-8 text-xs text-white/40">{t.hero.photoCredit}</p>
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-b border-mist py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <SectionHeading id="about-heading">{t.about.heading}</SectionHeading>
              <div className="mt-10 max-w-3xl space-y-6 text-base leading-relaxed text-slate sm:text-lg sm:leading-relaxed">
                {t.about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* Academic Journey — line-number timeline motif */}
        <section
          id="journey"
          aria-labelledby="journey-heading"
          className="border-b border-mist bg-white py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <SectionHeading id="journey-heading">
                {t.journey.heading}
              </SectionHeading>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                {t.journey.intro}
              </p>
            </RevealOnScroll>

            <ol className="mt-14 space-y-0">
              {journey.map((entry, i) => (
                <RevealOnScroll key={`${entry.year}-${entry.title}`} delay={i * 60}>
                  <li className="group grid grid-cols-[3.5rem_1fr] gap-x-4 sm:grid-cols-[5rem_1fr] sm:gap-x-8">
                    <div className="relative flex flex-col items-end pt-1">
                      <span
                        className={`font-mono text-sm font-medium tabular-nums sm:text-base ${
                          entry.example ? "text-slate/50" : "text-gold"
                        }`}
                      >
                        {entry.year}
                      </span>
                      {i < journey.length - 1 && (
                        <span
                          className="absolute right-[0.4rem] top-8 h-full w-px bg-mist sm:right-[0.55rem]"
                          aria-hidden
                        />
                      )}
                    </div>
                    <article
                      className={`border-b border-mist py-8 ${
                        entry.example ? "opacity-70" : ""
                      }`}
                    >
                      {entry.example && (
                        <p className="mb-2 font-mono text-xs uppercase tracking-wide text-crimson">
                          {t.journey.exampleNote}
                        </p>
                      )}
                      <h3 className="font-serif text-xl font-medium text-ink sm:text-2xl">
                        {entry.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-crimson">
                        {entry.institution}
                      </p>
                      <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate">
                        {entry.description}
                      </p>
                    </article>
                  </li>
                </RevealOnScroll>
              ))}
            </ol>
          </div>
        </section>

        {/* Research */}
        <section
          id="research"
          aria-labelledby="research-heading"
          className="border-b border-mist py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <SectionHeading id="research-heading">
                {t.research.heading}
              </SectionHeading>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                {t.research.intro}
              </p>
            </RevealOnScroll>

            <div className="mt-14">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-crimson">
                {t.research.featuredLabel}
              </p>
              <ul className="mt-6 divide-y divide-mist border-y border-mist">
                {featuredResearch.map((project, i) => (
                  <RevealOnScroll key={project.title} delay={i * 50}>
                    <li className="py-8 sm:py-10">
                      <h3 className="font-serif text-xl font-medium text-ink sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate">
                        {project.description}
                      </p>
                    </li>
                  </RevealOnScroll>
                ))}
              </ul>
            </div>

            {moreResearch.length > 0 && (
              <div className="mt-14">
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-slate">
                  {t.research.moreLabel}
                </p>
                <ul className="mt-6 space-y-8">
                  {moreResearch.map((project, i) => (
                    <RevealOnScroll key={project.title} delay={i * 40}>
                      <li className="border-l-2 border-gold/40 pl-5 sm:pl-6">
                        <h3 className="font-serif text-lg font-medium text-ink">
                          {project.title}
                        </h3>
                        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
                          {project.description}
                        </p>
                      </li>
                    </RevealOnScroll>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Publications */}
        <section
          id="publications"
          aria-labelledby="publications-heading"
          className="border-b border-mist bg-white py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <SectionHeading id="publications-heading">
                {t.publications.heading}
              </SectionHeading>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                {t.publications.intro}
              </p>
            </RevealOnScroll>

            <div className="mt-14">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-crimson">
                {t.publications.featuredLabel}
              </p>
              <ol className="mt-6 space-y-6">
                {featuredPubs.map((pub, i) => (
                  <RevealOnScroll key={pub.title} delay={i * 50}>
                    <li className="border-l-[3px] border-crimson bg-paper/60 px-5 py-5 sm:px-6 sm:py-6">
                      <article>
                        <h3 className="font-serif text-lg font-medium leading-snug text-ink sm:text-xl">
                          {pub.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate">{pub.authors}</p>
                        <p className="mt-1 font-mono text-sm text-slate/80">
                          {pub.venue} · {pub.year}
                        </p>
                      </article>
                    </li>
                  </RevealOnScroll>
                ))}
              </ol>
            </div>

            {morePubs.length > 0 && (
              <div className="mt-14">
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-slate">
                  {t.publications.moreLabel}
                </p>
                <ol className="mt-6 divide-y divide-mist">
                  {morePubs.map((pub, i) => (
                    <RevealOnScroll key={pub.title} delay={i * 40}>
                      <li className="py-6">
                        <article>
                          <h3 className="font-medium leading-snug text-ink">
                            {pub.title}
                          </h3>
                          <p className="mt-2 text-sm text-slate">{pub.authors}</p>
                          <p className="mt-1 font-mono text-xs text-slate/70">
                            {pub.venue} · {pub.year}
                          </p>
                        </article>
                      </li>
                    </RevealOnScroll>
                  ))}
                </ol>
              </div>
            )}

            <RevealOnScroll>
              <a
                href={externalLinks.cv}
                className="link-hover mt-10 inline-flex min-h-11 items-center text-sm font-medium text-ink underline decoration-mist underline-offset-4 hover:decoration-crimson"
              >
                {t.publications.viewAll} →
              </a>
            </RevealOnScroll>
          </div>
        </section>

        {/* Teaching */}
        <section
          id="teaching"
          aria-labelledby="teaching-heading"
          className="border-b border-mist py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <SectionHeading id="teaching-heading">
                {t.teaching.heading}
              </SectionHeading>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                {t.teaching.intro}
              </p>
            </RevealOnScroll>

            <ul className="mt-14 space-y-10">
              {t.teaching.items.map((course, i) => (
                <RevealOnScroll key={course.title} delay={i * 50}>
                  <li className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8">
                    <div>
                      <h3 className="font-serif text-xl font-medium text-ink">
                        {course.title}
                      </h3>
                      <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate">
                        {course.description}
                      </p>
                    </div>
                    <p className="font-mono text-sm text-crimson sm:text-right sm:pt-1">
                      {course.institution}
                    </p>
                  </li>
                </RevealOnScroll>
              ))}
            </ul>

            <RevealOnScroll>
              <a
                href={externalLinks.website}
                className="link-hover mt-12 inline-flex min-h-11 items-center text-sm font-medium text-ink underline decoration-mist underline-offset-4 hover:decoration-crimson"
              >
                {t.teaching.viewCourses} →
              </a>
            </RevealOnScroll>
          </div>
        </section>

        {/* Talks & Media */}
        <section
          id="talks"
          aria-labelledby="talks-heading"
          className="border-b border-mist bg-white py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <SectionHeading id="talks-heading">{t.talks.heading}</SectionHeading>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                {t.talks.intro}
              </p>
            </RevealOnScroll>

            <ul className="mt-14 divide-y divide-mist border-y border-mist">
              {t.talks.items.map((talk, i) => (
                <RevealOnScroll key={`${talk.title}-${talk.year}`} delay={i * 40}>
                  <li
                    className={`grid gap-2 py-6 sm:grid-cols-[5rem_1fr_auto] sm:items-baseline sm:gap-6 ${
                      talk.example ? "opacity-70" : ""
                    }`}
                  >
                    <span className="font-mono text-sm tabular-nums text-gold">
                      {talk.year}
                    </span>
                    <div>
                      {talk.example && (
                        <p className="mb-1 font-mono text-xs uppercase tracking-wide text-crimson">
                          {t.talks.exampleNote}
                        </p>
                      )}
                      <h3 className="font-medium text-ink">{talk.title}</h3>
                      <p className="mt-1 text-sm text-slate">{talk.venue}</p>
                    </div>
                    <p className="font-mono text-xs uppercase tracking-wide text-slate sm:text-right">
                      {talk.type}
                    </p>
                  </li>
                </RevealOnScroll>
              ))}
            </ul>
          </div>
        </section>

        {/* Quotes — bracket motif */}
        <section
          aria-labelledby="quotes-heading"
          className="border-b border-mist py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <SectionHeading id="quotes-heading">
                {t.quotes.heading}
              </SectionHeading>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                {t.quotes.intro}
              </p>
            </RevealOnScroll>

            <ul className="mt-14 grid gap-10 sm:grid-cols-2">
              {t.quotes.items.map((quote, i) => (
                <RevealOnScroll key={quote.attribution} delay={i * 60}>
                  <li
                    className={`relative ${quote.example ? "opacity-70" : ""}`}
                  >
                    {quote.example && (
                      <p className="mb-3 font-mono text-xs uppercase tracking-wide text-crimson">
                        {t.quotes.exampleNote}
                      </p>
                    )}
                    <blockquote className="relative pl-6">
                      <span
                        className="absolute left-0 top-0 font-mono text-3xl leading-none text-gold"
                        aria-hidden
                      >
                        [
                      </span>
                      <p className="font-serif text-lg leading-relaxed text-ink sm:text-xl">
                        {quote.text}
                      </p>
                      <span
                        className="ml-1 inline font-mono text-3xl leading-none text-gold"
                        aria-hidden
                      >
                        ]
                      </span>
                      <footer className="mt-4">
                        <cite className="not-italic">
                          <span className="font-medium text-ink">
                            {quote.attribution}
                          </span>
                          <span className="mt-0.5 block text-sm text-slate">
                            {quote.role}
                          </span>
                        </cite>
                      </footer>
                    </blockquote>
                  </li>
                </RevealOnScroll>
              ))}
            </ul>
          </div>
        </section>

        {/* Student FAQ */}
        <section
          id="students"
          aria-labelledby="faq-heading"
          className="border-b border-mist bg-white py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <SectionHeading id="faq-heading">
                {t.studentFaq.heading}
              </SectionHeading>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                {t.studentFaq.intro}
              </p>
            </RevealOnScroll>

            <dl className="mt-14 space-y-8">
              {t.studentFaq.items.map((item, i) => (
                <RevealOnScroll key={item.question} delay={i * 40}>
                  <div
                    className={`border-b border-mist pb-8 ${
                      item.example ? "opacity-70" : ""
                    }`}
                  >
                    {item.example && (
                      <p className="mb-2 font-mono text-xs uppercase tracking-wide text-crimson">
                        {t.studentFaq.exampleNote}
                      </p>
                    )}
                    <dt className="font-serif text-lg font-medium text-ink sm:text-xl">
                      {item.question}
                    </dt>
                    <dd className="mt-3 max-w-3xl text-base leading-relaxed text-slate">
                      {item.answer}
                    </dd>
                  </div>
                </RevealOnScroll>
              ))}
            </dl>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <SectionHeading id="contact-heading">
                {t.contact.heading}
              </SectionHeading>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                {t.contact.intro}
              </p>
            </RevealOnScroll>

            <dl className="mt-14 grid gap-12 sm:grid-cols-2">
              <RevealOnScroll>
                <div>
                  <dt className="font-mono text-xs font-medium uppercase tracking-widest text-slate">
                    {t.contact.emailLabel}
                  </dt>
                  <dd className="mt-3">
                    <a
                      href={externalLinks.email}
                      className="link-hover text-xl font-medium text-ink underline decoration-mist underline-offset-4 hover:decoration-crimson sm:text-2xl"
                    >
                      malan@harvard.edu
                    </a>
                  </dd>
                </div>
              </RevealOnScroll>
              <RevealOnScroll delay={60}>
                <div>
                  <dt className="font-mono text-xs font-medium uppercase tracking-widest text-slate">
                    {t.contact.linksLabel}
                  </dt>
                  <dd className="mt-3">
                    <ul className="space-y-3">
                      {[
                        { href: externalLinks.linkedin, label: t.contact.linkedin },
                        { href: externalLinks.cv, label: t.contact.cv },
                        { href: externalLinks.website, label: t.contact.website },
                        { href: externalLinks.cs50, label: t.contact.cs50 },
                      ].map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            className="link-hover text-base text-ink underline decoration-mist underline-offset-4 hover:decoration-crimson"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </RevealOnScroll>
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t border-mist bg-ink py-10">
        <div className="mx-auto max-w-6xl px-5 text-center text-sm text-white/60 sm:px-8">
          {t.footer.text}
        </div>
      </footer>
    </>
  );
}
