import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { resolveLocale, type Locale } from "@/lib/i18n";
import { externalLinks, getTranslations } from "@/lib/translations";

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
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="font-serif text-2xl font-medium tracking-tight text-stone-900 sm:text-3xl"
    >
      {children}
    </h2>
  );
}

export default async function Home({ searchParams }: PageProps) {
  const { lang } = await searchParams;
  const locale: Locale = resolveLocale(lang);
  const t = getTranslations(locale);

  const navItems = [
    { href: "#about", label: t.nav.about },
    { href: "#research", label: t.nav.research },
    { href: "#publications", label: t.nav.publications },
    { href: "#teaching", label: t.nav.teaching },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-stone-900 focus:shadow-lg"
      >
        {t.skipToContent}
      </a>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-stone-200/60 bg-[#faf8f5]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link
            href={`/?lang=${locale}`}
            className="font-serif text-base font-medium text-stone-900 sm:text-lg"
          >
            {t.hero.name}
          </Link>
          <nav
            aria-label={locale === "es" ? "Secciones" : "Sections"}
            className="hidden items-center gap-6 md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-stone-600 transition-colors hover:text-stone-900"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <LanguageSwitch locale={locale} />
        </div>
      </header>

      <main id="main-content">
        <section
          aria-labelledby="hero-title"
          className="relative min-h-[88svh] w-full overflow-hidden"
        >
          <Image
            src="/malan-hero.jpg"
            alt={t.hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_20%]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/50 to-stone-950/20"
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/70 via-stone-950/30 to-transparent" />

          <div className="relative mx-auto flex min-h-[88svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-300">
                {t.hero.university}
              </p>
              <h1
                id="hero-title"
                className="mt-3 font-serif text-4xl font-medium leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                {t.hero.name}
                <span className="ml-2 text-2xl font-normal text-stone-300 sm:text-3xl">
                  , {t.hero.credentials}
                </span>
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-stone-200 sm:text-xl">
                {t.hero.role}
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
                {t.hero.tagline}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={externalLinks.cs50}
                  className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-stone-900 transition hover:bg-stone-100"
                >
                  {t.hero.cta}
                </a>
                <a
                  href={externalLinks.cv}
                  className="inline-flex items-center rounded-full border border-white/40 px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/70 hover:bg-white/10"
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>
              <p className="mt-6 text-xs text-stone-400">{t.hero.photoCredit}</p>
            </div>
          </div>
        </section>

        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-b border-stone-200 bg-[#faf8f5] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading id="about-heading">{t.about.heading}</SectionHeading>
            <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-stone-700 sm:text-lg">
              {t.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section
          id="research"
          aria-labelledby="research-heading"
          className="border-b border-stone-200 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading id="research-heading">
              {t.research.heading}
            </SectionHeading>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone-600 sm:text-lg">
              {t.research.intro}
            </p>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {t.research.projects.map((project) => (
                <li
                  key={project.title}
                  className="rounded-xl border border-stone-200 bg-[#faf8f5] p-6 transition-shadow hover:shadow-sm"
                >
                  <h3 className="font-serif text-lg font-medium text-stone-900">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
                    {project.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="publications"
          aria-labelledby="publications-heading"
          className="border-b border-stone-200 bg-[#faf8f5] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading id="publications-heading">
              {t.publications.heading}
            </SectionHeading>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone-600 sm:text-lg">
              {t.publications.intro}
            </p>
            <ol className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
              {t.publications.items.map((pub) => (
                <li key={pub.title} className="py-6 first:pt-0 last:pb-0">
                  <article>
                    <h3 className="font-medium leading-snug text-stone-900">
                      {pub.title}
                    </h3>
                    <p className="mt-2 text-sm text-stone-600">{pub.authors}</p>
                    <p className="mt-1 text-sm text-stone-500">
                      <span className="font-medium text-stone-700">
                        {pub.venue}
                      </span>
                      {" · "}
                      {pub.year}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
            <a
              href={externalLinks.cv}
              className="mt-8 inline-flex text-sm font-medium text-stone-800 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-600"
            >
              {t.publications.viewAll} →
            </a>
          </div>
        </section>

        <section
          id="teaching"
          aria-labelledby="teaching-heading"
          className="border-b border-stone-200 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading id="teaching-heading">
              {t.teaching.heading}
            </SectionHeading>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone-600 sm:text-lg">
              {t.teaching.intro}
            </p>
            <ul className="mt-10 space-y-6">
              {t.teaching.items.map((course) => (
                <li
                  key={course.title}
                  className="border-l-2 border-stone-300 pl-5 sm:pl-6"
                >
                  <h3 className="font-serif text-lg font-medium text-stone-900">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-stone-500">
                    {course.institution}
                  </p>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600 sm:text-base">
                    {course.description}
                  </p>
                </li>
              ))}
            </ul>
            <a
              href={externalLinks.website}
              className="mt-8 inline-flex text-sm font-medium text-stone-800 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-600"
            >
              {t.teaching.viewCourses} →
            </a>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="bg-[#faf8f5] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading id="contact-heading">
              {t.contact.heading}
            </SectionHeading>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
              {t.contact.intro}
            </p>
            <dl className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-medium uppercase tracking-wide text-stone-500">
                  {t.contact.emailLabel}
                </dt>
                <dd className="mt-2">
                  <a
                    href={externalLinks.email}
                    className="text-lg font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-600"
                  >
                    malan@harvard.edu
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium uppercase tracking-wide text-stone-500">
                  {t.contact.linksLabel}
                </dt>
                <dd className="mt-2">
                  <ul className="space-y-2">
                    <li>
                      <a
                        href={externalLinks.linkedin}
                        className="text-stone-800 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-600"
                      >
                        {t.contact.linkedin}
                      </a>
                    </li>
                    <li>
                      <a
                        href={externalLinks.cv}
                        className="text-stone-800 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-600"
                      >
                        {t.contact.cv}
                      </a>
                    </li>
                    <li>
                      <a
                        href={externalLinks.website}
                        className="text-stone-800 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-600"
                      >
                        {t.contact.website}
                      </a>
                    </li>
                    <li>
                      <a
                        href={externalLinks.cs50}
                        className="text-stone-800 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-600"
                      >
                        {t.contact.cs50}
                      </a>
                    </li>
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white py-8">
        <div className="mx-auto max-w-6xl px-5 text-center text-sm text-stone-500 sm:px-8">
          {t.footer.text}
        </div>
      </footer>
    </>
  );
}
