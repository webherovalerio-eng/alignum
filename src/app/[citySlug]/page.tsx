import { notFound } from "next/navigation";
import { CityHero } from "@/components/sections/CityHero";
import { WerkstattZuIhnen } from "@/components/sections/WerkstattZuIhnen";
import { CityIntent } from "@/components/sections/CityIntent";
import { CitySecretSauce } from "@/components/sections/CitySecretSauce";
import { RegionProjects } from "@/components/sections/RegionProjects";
import { ProjectsByCity } from "@/components/sections/ProjectsByCity";
import { MeetJan } from "@/components/sections/MeetJan";
import { Materials } from "@/components/sections/Materials";
import { Reviews } from "@/components/sections/Reviews";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { SERVICE_HUB } from "@/data/services";
import { CITY_SERVICES, isTopCity, cityServicePath } from "@/data/cityServices";
import { CITIES, type City } from "@/data/cities";
import { GENERAL_FAQS } from "@/data/faqs";
import { buildCityClosing, buildCitySecretSauce } from "@/lib/cityContent";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CITIES.map((c) => ({ citySlug: c.slug }));
}

/**
 * Kuratierte Service→Stadt-Verlinkung für den SEO-Block am Seitenende.
 * Reihenfolge & Labels nach Search-Console-Nachfrage (Longtails wie
 * „schreinerküche {stadt}", „büromöbel {stadt}", „badmöbel {stadt}",
 * „treppen {stadt}" — viel Impressionen, bisher schwach geranked).
 */
const CITY_SERVICE_LINKS: { label: string; slug: string }[] = [
  { label: "Schreinerküche", slug: "kuechenbau-in-der-naehe" },
  { label: "Einbauschränke", slug: "moebelbauer" },
  { label: "Büromöbel", slug: "bueromoebel" },
  { label: "Badmöbel", slug: "badmoebel" },
  { label: "Treppen", slug: "treppenbau-in-der-nahe" },
  { label: "Innentüren", slug: "tuerenbauer-in-der-naehe" },
  { label: "Massivholzbetten", slug: "massivholzbetten" },
  { label: "Massivholztische", slug: "tische-und-stuehle" },
];

/**
 * ABF/Hero-Bild aller City-Pages: immer das kuratierte Shoji-Ambient-Motiv.
 * Shoji ist Alignums Signatur-Handwerk; das Bild ist hero-optimiert
 * (atmosphärisch, dunkel genug für den Text-Scrim im CityHero).
 */
const CITY_HERO_PHOTO = "/images/hero/hero-shoji-ambient.jpg";

export async function generateMetadata({ params }: { params: Promise<{ citySlug: string }> }) {
  const { citySlug } = await params;
  const city = CITIES.find((c) => c.slug === citySlug);
  if (!city) return {};
  return buildMetadata({
    title: city.seoTitle ?? `Schreinerei ${city.name} & Tischler – Möbel nach Maß | Alignum`,
    description:
      city.seoDescription ??
      `Schreinerei & Tischler für ${city.name}: Aus unserer Werkstatt in ${SITE.address.city} fertigen, liefern und montieren wir Möbel nach Maß – Küchen, Einbauschränke, Büromöbel, Badmöbel, Treppen, Türen und Betten. Aufmaß und Montage in ${city.name} inklusive.`,
    path: `/${city.slug}/`,
  });
}

export default async function CityPage({ params }: { params: Promise<{ citySlug: string }> }) {
  const { citySlug } = await params;
  const city = CITIES.find((c) => c.slug === citySlug);
  if (!city) notFound();

  const closing = buildCityClosing(city);
  const secretSauce = buildCitySecretSauce(city);
  const ld = buildLocalBusinessLD(city);

  return (
    <>
      {/* 1. Hero — Keyword in H1-Badge, Spintax-Display, CTA */}
      <CityHero city={city} photo={CITY_HERO_PHOTO} />

      {/* 2. Schreinerei {Stadt} — Statement-Strip */}
      <CitySecretSauce city={city} />

      {/* 3. Schreinermeister für {Stadt} — Jan persönlich (direkt nach Hero-Strip) */}
      <MeetJan city={city} />

      {/* 3b. Echte Projekte in dieser Stadt (rendert nichts wenn keine Einträge) */}
      <ProjectsByCity city={city} />

      {/* 4. Was Kunden sagen — Social Proof */}
      <Reviews />

      {/* 5. (ServicesGrid bewusst entfernt) — die 12 generischen Service-Links
             lagen identisch auf allen 89 City-Pages und haben zusammen mit den
             kuratierten Chips am Seitenende 20 Service-Links pro Stadt erzeugt.
             Die Chips unten sind stadtspezifisch formuliert und ersetzen den
             Grid navigatorisch vollständig. */}

      {/* 6. Vier Schritte — wie wir arbeiten */}
      <WerkstattZuIhnen city={city} />

      {/* 7. Schreinerei {Stadt} — Body + Spintax-Content */}
      <CityIntent city={city} />

      {/* 8. Referenz-Projekte — echte, verlinkte Projekte statt generischer
             Kategoriefotos; pro Stadt ein anderer, aber stabiler Ausschnitt */}
      <RegionProjects city={city} />

      {/* 9. Holzarten */}
      <Materials />

      {/* 10. FAQ */}
      <FAQ
        items={GENERAL_FAQS.map((f) => ({
          q: f.q.replace("Mannheim", city.name),
          a: f.a
            .replace("Mannheim", city.name)
            .replace("Rhein-Neckar-Raum", `${city.name} und Umgebung`),
        }))}
        title={`Häufige Fragen aus ${city.name}`}
      />

      {/* 11. Secret Sauce — keyword-dichter Local-SEO-Block am Seitenende */}
      <section className="relative py-16 sm:py-20 border-t border-border bg-muted/30 grain-overlay">
        <div className="container-prose">
          <Reveal className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium mb-5">
              Schreiner für {city.name} und die Region
            </p>
            <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.15] tracking-tight mb-6">
              Möbelschreinerei für {city.name} und Umgebung
            </h2>
            <div className="space-y-4">
              {secretSauce.map((p, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-base text-muted-foreground leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>

            {/* Keyword-reiche Service→Stadt-Verlinkung (Longtails aus GSC) */}
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">
                Unsere Leistungen für {city.name}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {isTopCity(city.slug)
                  ? /* Top-Stadt: auf die eigenen Service×Stadt-Landingpages verlinken */
                    CITY_SERVICES.map((s) => (
                      <a
                        key={s.slug}
                        href={cityServicePath(city.slug, s.slug)}
                        className="inline-flex items-center rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/85 hover:border-primary/50 hover:text-foreground transition-colors"
                      >
                        {s.h1} {city.name}
                      </a>
                    ))
                  : /* übrige Städte: auf die generischen Service-Seiten */
                    CITY_SERVICE_LINKS.map((s) => (
                      <a
                        key={s.slug}
                        href={`/${SERVICE_HUB}/${s.slug}/`}
                        className="inline-flex items-center rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/85 hover:border-primary/50 hover:text-foreground transition-colors"
                      >
                        {s.label} für {city.name}
                      </a>
                    ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 12. Closing + CTA */}
      <section className="relative py-20">
        <div className="container-tight">
          <Reveal>
            <p className="text-lg sm:text-xl leading-relaxed text-muted-foreground italic">
              {closing}
            </p>
          </Reveal>
        </div>
      </section>

      <CTA
        heading={`Schreinerei für ${city.name} – sprechen Sie uns an`}
        body={`Wir kommen aus ${SITE.address.city} zu Ihnen nach ${city.name}, vermessen Ihren Raum und skizzieren das Möbel, das Sie bisher nirgends gefunden haben.`}
      />

      <JsonLd id={`ld-city-${city.slug}`} data={ld} />
    </>
  );
}

function buildLocalBusinessLD(city: City) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE.url}/${city.slug}/#business`,
    name: `Alignum Möbelbau – Schreinerei für ${city.name}`,
    image: `${SITE.url}/images/hero/hero-01.jpg`,
    url: `${SITE.url}/${city.slug}/`,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      postalCode: SITE.address.zip,
      addressLocality: SITE.address.city,
      addressCountry: "DE",
    },
    areaServed: { "@type": "City", name: city.name },
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 49.4542161,
        longitude: 8.5940851,
      },
      geoRadius: 60000,
    },
    priceRange: "€€€",
  };
}
