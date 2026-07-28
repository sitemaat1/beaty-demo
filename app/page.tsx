import Image from "next/image";

const services = [
  {
    number: "01",
    title: "Gelnagels",
    text: "Voor sterke, mooie nagels met extra lengte en een natuurlijke uitstraling. Iedere 3 à 4 weken bijwerken houdt je nagels gezond en in balans.",
    image: "/portfolio/nail-10.webp",
  },
  {
    number: "02",
    title: "BIAB",
    text: "De naturel nail treatment voor nagels die snel breken of scheuren. BIAB verstevigt je eigen nagel, zodat die rustig en mooi kan doorgroeien.",
    image: "/portfolio/nail-9.webp",
  },
  {
    number: "03",
    title: "Versteviging & gellak",
    text: "Verzorgde natuurlijke nagels met een lichte versteviging en keuze uit ruim 300 kleuren. Mooi, praktisch en tot wel drie weken plezier.",
    image: "/portfolio/nail-1.webp",
  },
];

const gallery = [
  { src: "/portfolio/nail-2.webp", alt: "Manicure met kleurrijke nagels" },
  { src: "/portfolio/nail-4.webp", alt: "Verzorgde nagels door Nora Nails" },
  { src: "/portfolio/nail-3.webp", alt: "Nageldesign van Nora Nails" },
  { src: "/portfolio/nail-6.webp", alt: "Gelnagels met een stijlvolle afwerking" },
  { src: "/portfolio/nail-5.webp", alt: "Natuurlijke manicure met kleur" },
  { src: "/portfolio/nail-7.webp", alt: "Beauty en nagelverzorging" },
];

const prices = [
  { name: "Nieuwe set gel", price: "€ 70,00" },
  { name: "Versteviging (gellak)", price: "€ 52,00" },
  { name: "BIAB", price: "€ 58,00" },
  { name: "Gel bijwerken", price: "€ 62,00" },
  { name: "Lange lengte", price: "+ € 5,00" },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function FlowerMark() {
  return (
    <svg className="flower-mark" viewBox="0 0 76 76" aria-hidden="true">
      <path d="M38 6c9 8 10 17 0 27C28 23 29 14 38 6Z" />
      <path d="M70 38c-8 9-17 10-27 0 10-10 19-9 27 0Z" />
      <path d="M38 70c-9-8-10-17 0-27 10 10 9 19 0 27Z" />
      <path d="M6 38c8-9 17-10 27 0-10 10-19 9-27 0Z" />
      <circle cx="38" cy="38" r="4" />
    </svg>
  );
}

const bookingUrl = "tel:+31612345678";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="logo" href="#top" aria-label="Nora Nails, naar boven">
          <span>Nora</span>
          <small>NAILS</small>
        </a>
        <nav aria-label="Hoofdnavigatie">
          <a href="#behandelingen">Behandelingen</a>
          <a href="#over-nora">Over Nora</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#tarieven">Tarieven</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="header-cta"
          href={bookingUrl}
        >
          Plan je afspraak <ArrowIcon />
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Nagelstudio in Lindenhof</p>
            <h1>
              Jouw nagels,
              <br />
              <em>jouw moment.</em>
            </h1>
            <p className="hero-intro">
              Persoonlijke aandacht, eerlijk advies en nagels waar je iedere dag
              blij van wordt.
            </p>
            <div className="hero-actions">
              <a
                className="button button-dark"
                href={bookingUrl}
              >
                Plan je afspraak <ArrowIcon />
              </a>
              <a className="text-link" href="#behandelingen">
                Bekijk behandelingen
              </a>
            </div>
            <div className="hero-note">
              <span>15+</span>
              <p>
                jaar ervaring,
                <br />
                met liefde voor het vak
              </p>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-arch">
              <Image
                src="/nora-portrait.webp"
                alt="Nora van Nora Nails"
                fill
                priority
                quality={75}
                sizes="(max-width: 800px) 92vw, 520px"
              />
            </div>
            <div className="hero-nail">
              <Image
                src="/portfolio/nail-1.webp"
                alt="Felroze nagels gezet door Nora Nails"
                fill
                quality={70}
                sizes="180px"
              />
            </div>
            <div className="roundel" aria-hidden="true">
              <span>BEAUTIFUL NAILS • GOOD VIBES • </span>
              <FlowerMark />
            </div>
          </div>

          <div className="hero-scroll" aria-hidden="true">
            <span />
            scroll om te ontdekken
          </div>
        </section>

        <section className="marquee" aria-label="Onze waarden">
          <div>
            <span>Persoonlijke aandacht</span><i>✦</i>
            <span>Ruim 300 kleuren</span><i>✦</i>
            <span>Gediplomeerd nagelstyliste</span><i>✦</i>
            <span>Jarenlange ervaring</span><i>✦</i>
          </div>
        </section>

        <section className="services section" id="behandelingen">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Wat past bij jou?</p>
              <h2>Behandelingen</h2>
            </div>
            <p>
              Samen kijken we naar jouw nagels, wensen en dagelijkse routine.
              Zo kiezen we een behandeling die niet alleen mooi is, maar ook
              écht bij je past.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-image">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    loading="lazy"
                    quality={70}
                    sizes="(max-width: 800px) 92vw, 360px"
                  />
                  <span>{service.number}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href="#tarieven">
                  Bekijk tarief <ArrowIcon />
                </a>
              </article>
            ))}
          </div>
          <p className="age-note">Alle behandelingen zijn vanaf 18 jaar.</p>
        </section>

        <section className="about section" id="over-nora">
          <div className="about-image">
            <Image
              src="/nora-studio.webp"
              alt="Nora aan het werk in haar nagelstudio"
              fill
              loading="lazy"
              quality={70}
              sizes="(max-width: 800px) 92vw, 480px"
            />
            <span className="image-caption">Passie voor jouw nagels</span>
          </div>
          <div className="about-copy">
            <FlowerMark />
            <p className="eyebrow">Even voorstellen</p>
            <h2>
              Hoi, ik ben
              <br />
              <em>Nora.</em>
            </h2>
            <p className="about-lead">
              Al ruim 15 jaar werk ik met onwijs veel plezier als gediplomeerd
              nagelstyliste.
            </p>
            <p>
              Nora Nails is een gezellige, knusse en vooral persoonlijke
              nagelstudio in Lindenhof. Tijdens je behandeling vertel ik wat ik doe
              en geef ik helder advies, gebaseerd op jouw wensen en
              verwachtingen. Geen lopende band, maar tijd en aandacht voor jou.
            </p>
            <blockquote>
              “Mijn passie, mijn werk, mijn droom.”
              <cite>— Nora</cite>
            </blockquote>
          </div>
        </section>

        <section className="portfolio section" id="portfolio">
          <div className="portfolio-title">
            <p className="eyebrow">Een beetje inspiratie</p>
            <h2>Mooi werk, <em>mooie handen.</em></h2>
          </div>
          <div className="gallery">
            {gallery.map((image, index) => (
              <figure
                key={image.src}
                className={`gallery-item item-${index + 1}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading="lazy"
                  quality={65}
                  sizes="(max-width: 600px) 50vw, (max-width: 1100px) 33vw, 360px"
                />
              </figure>
            ))}
          </div>
        </section>

        <section className="pricing section" id="tarieven">
          <div className="pricing-intro">
            <p className="eyebrow">Helder en eerlijk</p>
            <h2>
              Tarieven
              <br />
              <em>zonder verrassingen.</em>
            </h2>
            <p>
              Je krijgt altijd vooraf duidelijk advies over de behandeling die
              het beste bij jouw nagels past.
            </p>
            <a
              className="button button-light"
              href={bookingUrl}
            >
              Plan je afspraak <ArrowIcon />
            </a>
          </div>

          <div className="price-list">
            {prices.map((item) => (
              <div className="price-row" key={item.name}>
                <span>{item.name}</span>
                <strong>{item.price}</strong>
              </div>
            ))}
            <div className="extras">
              <h3>Extra&apos;s</h3>
              <div><span>French manicure</span><strong>€ 7,50</strong></div>
              <div><span>Thin French</span><strong>€ 6,00</strong></div>
              <div><span>Babyboom</span><strong>€ 5,00</strong></div>
              <div><span>Colorboom</span><strong>€ 5,00</strong></div>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-card">
            <p className="eyebrow">Klaar voor mooie nagels?</p>
            <h2>Maak tijd voor <em>jouw moment.</em></h2>
            <p>
              De agenda loopt vaak snel vol. Plan daarom het liefst meteen je
              volgende twee afspraken, dan ben je verzekerd van een plekje.
            </p>
            <div className="contact-actions">
              <a
                className="button button-dark"
                href={bookingUrl}
              >
                Bel voor een afspraak <ArrowIcon />
              </a>
              <a className="phone-link" href="tel:+31612345678">
                of bel 06 12 34 56 78
              </a>
            </div>
          </div>

          <div className="contact-details">
            <div>
              <p className="eyebrow">Bezoek de studio</p>
              <h3>Nora Nails</h3>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Studiostraat+12+1234+AB+Lindenhof"
                target="_blank"
                rel="noreferrer"
              >
                Studiostraat 12
                <br />
                1234 AB Lindenhof
              </a>
            </div>
            <div className="hours">
              <p className="eyebrow">Openingstijden</p>
              <dl>
                <div><dt>Maandag</dt><dd>08.00 — 16.00</dd></div>
                <div><dt>Dinsdag</dt><dd>08.30 — 16.30</dd></div>
                <div><dt>Woensdag</dt><dd>08.00 — 15.00</dd></div>
                <div><dt>Donderdag</dt><dd>08.30 — 16.30</dd></div>
                <div><dt>Vr — zo</dt><dd>Gesloten</dd></div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="logo footer-logo" href="#top">
          <span>Nora</span>
          <small>NAILS</small>
        </a>
        <p>
          Voorbeeldwebsite · gebouwd door{" "}
          <a href="https://www.sitemaat.nl" target="_blank" rel="noreferrer">
            Sitemaat.nl
          </a>
        </p>
        <div>
          <a href="tel:+31612345678">06 12 34 56 78</a>
          <a href="#top">Naar boven ↑</a>
        </div>
      </footer>
    </>
  );
}
