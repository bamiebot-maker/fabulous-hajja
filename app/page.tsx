import Image from "next/image";
import {
  ArrowRightIcon,
  CheckIcon,
  DeliveryIcon,
  LocationIcon,
  MailIcon,
  PhoneIcon,
  ShieldIcon,
  SparkleIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { ExperienceEnhancer } from "@/components/experience-enhancer";
import { ProductCollection } from "@/components/product-collection";
import { SiteHeader } from "@/components/site-header";
import { createWhatsAppUrl, getSiteUrl, siteConfig } from "@/lib/site";

const highlights = [
  {
    title: "Premium Kilishi",
    description: "Boldly seasoned, richly smoky and prepared for memorable enjoyment.",
    image: "/images/premium-kilishi.webp",
    alt: "Close view of stacked premium Nigerian kilishi",
    href: "#products",
  },
  {
    title: "Clothing Materials",
    description: "Lace, brocade, prints and refined fabrics for every personal style.",
    image: "/images/clothing-materials.webp",
    alt: "Assorted premium lace, brocade and clothing materials",
    href: "#clothing",
  },
  {
    title: "Nigerian Foodstuffs",
    description: "Trusted staples for homes, occasions and larger supply needs.",
    image: "/images/nigerian-foodstuffs.webp",
    alt: "Rice, beans, garri, yam and Nigerian foodstuffs",
    href: "#products",
  },
];

const values = [
  {
    icon: SparkleIcon,
    title: "Quality first",
    description: "Every enquiry starts with your needs and a careful product selection.",
  },
  {
    icon: WhatsAppIcon,
    title: "Personal service",
    description: "Speak directly with our team for availability, quantity and pricing.",
  },
  {
    icon: DeliveryIcon,
    title: "Nationwide reach",
    description: "Coordinated delivery to customers across Nigeria.",
  },
  {
    icon: ShieldIcon,
    title: "Clear communication",
    description: "Practical updates from enquiry through dispatch and delivery.",
  },
];

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Store", "LocalBusiness"],
  "@id": `${getSiteUrl()}/#business`,
  name: siteConfig.name,
  url: getSiteUrl(),
  image: `${getSiteUrl()}/images/premium-kilishi.webp`,
  description: siteConfig.description,
  telephone: siteConfig.phoneE164,
  email: siteConfig.email,
  priceRange: "₦₦",
  currenciesAccepted: "NGN",
  areaServed: {
    "@type": "Country",
    name: "Nigeria",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "No. 21 Ahmed Ibrahim Lawan Crescent, off Ameyo Adadevoh Way",
    addressLocality: "Jahi",
    addressRegion: "Abuja",
    addressCountry: "NG",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: siteConfig.phoneE164,
    contactType: "sales",
    availableLanguage: "English",
    areaServed: "NG",
  },
};

export default function HomePage() {
  return (
    <>
      <ExperienceEnhancer />

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="announcement">
        <div className="container announcement-inner">
          <p>
            <span className="announcement-dot" aria-hidden="true" />
            Nationwide delivery across Nigeria
          </p>
          <div>
            <a href={`tel:${siteConfig.phoneE164}`}>Call {siteConfig.phoneDisplay}</a>
            <span aria-hidden="true">•</span>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </div>
        </div>
      </div>

      <SiteHeader />

      <main id="main-content">
        <section className="hero" id="home">
          <div className="hero-texture" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">From Abuja, delivered nationwide</p>
              <h1>Quality finds for life, style &amp; every occasion.</h1>
              <p className="hero-lead">
                Discover premium Nigerian kilishi, beautiful clothing materials,
                dependable foodstuffs, refined furniture and healthy livestock—all from
                one trusted business.
              </p>
              <div className="hero-actions">
                <a className="button" href="#products">
                  Explore our collection
                  <ArrowRightIcon width={19} height={19} />
                </a>
                <a
                  className="button button-outline"
                  href={createWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon width={20} height={20} />
                  Order on WhatsApp
                </a>
              </div>
              <div className="hero-trust">
                <span>
                  <CheckIcon /> Direct enquiries
                </span>
                <span>
                  <CheckIcon /> Nationwide delivery
                </span>
                <span>
                  <CheckIcon /> Abuja based
                </span>
              </div>
            </div>

            <div className="hero-visual" aria-label="Featured premium products">
              <div className="hero-main-image">
                <Image
                  src="/images/premium-kilishi.webp"
                  alt="Stack of richly seasoned premium Nigerian kilishi"
                  fill
                  priority
                  sizes="(max-width: 840px) 94vw, 48vw"
                />
                <div className="image-caption">
                  <span>Signature selection</span>
                  <strong>Premium Nigerian Kilishi</strong>
                </div>
              </div>
              <div className="hero-secondary-image">
                <Image
                  src="/images/clothing-materials.webp"
                  alt="Elegant premium lace and assorted clothing materials"
                  fill
                  priority
                  sizes="(max-width: 600px) 42vw, 18vw"
                />
              </div>
              <div className="hero-seal" aria-hidden="true">
                <span>Abuja</span>
                <strong>FH</strong>
                <span>Nigeria</span>
              </div>
            </div>
          </div>
        </section>

        <section className="category-section section">
          <div className="container">
            <div className="section-heading centered">
              <p className="eyebrow">Our world of quality</p>
              <h2>Thoughtfully selected. Proudly Nigerian.</h2>
              <p>
                From delicious favourites to beautiful essentials, explore what
                Fabulous Hajja Enterprise can source for you.
              </p>
            </div>
            <div className="highlight-grid">
              {highlights.map((item, index) => (
                <a className="highlight-card" href={item.href} key={item.title}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 720px) 100vw, 33vw"
                  />
                  <span className="highlight-number">0{index + 1}</span>
                  <div className="highlight-overlay">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="round-arrow" aria-hidden="true">
                      <ArrowRightIcon />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="collection-section section" id="products">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow">The collection</p>
                <h2>Find exactly what you need.</h2>
              </div>
              <p>
                Browse by category, then send a pre-filled WhatsApp enquiry for current
                availability, quantities and pricing.
              </p>
            </div>
            <ProductCollection />
          </div>
        </section>

        <section className="clothing-feature section" id="clothing">
          <div className="container clothing-grid">
            <div className="clothing-image">
              <Image
                src="/images/clothing-materials.webp"
                alt="Premium lace, brocade, jacquard and versatile clothing materials"
                fill
                sizes="(max-width: 860px) 100vw, 54vw"
              />
              <div className="material-note">
                <span>Curated for</span>
                <strong>Every style &amp; occasion</strong>
              </div>
            </div>
            <div className="clothing-copy">
              <p className="eyebrow eyebrow-light">Clothing materials</p>
              <h2>Beautiful texture. Endless possibilities.</h2>
              <p>
                Find clothing materials for celebrations, workwear, traditional
                occasions and everyday style. Our broad selection goes beyond a single
                fabric type, giving you more room to choose.
              </p>
              <ul className="feature-list">
                <li>
                  <CheckIcon /> Lace and occasion fabrics
                </li>
                <li>
                  <CheckIcon /> Brocade, jacquard and textured materials
                </li>
                <li>
                  <CheckIcon /> Cotton prints and versatile plain fabrics
                </li>
              </ul>
              <a
                className="button button-gold"
                href={createWhatsAppUrl("Clothing Materials")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask about available fabrics
                <ArrowRightIcon width={19} height={19} />
              </a>
            </div>
          </div>
        </section>

        <section className="about-section section" id="about">
          <div className="container about-grid">
            <div className="about-copy">
              <p className="eyebrow">Why Fabulous Hajja</p>
              <h2>One relationship. Many quality essentials.</h2>
              <p className="large-copy">
                We make it simpler to enquire about a diverse range of Nigerian
                products through one responsive, customer-focused business in Abuja.
              </p>
              <p>
                Whether you are ordering kilishi for loved ones, sourcing clothing
                material for an occasion, stocking foodstuffs or furnishing a space,
                our team provides clear, direct assistance.
              </p>
              <a className="text-link dark-link" href="#contact">
                Speak with our team
                <ArrowRightIcon width={18} height={18} />
              </a>
            </div>
            <div className="value-grid">
              {values.map(({ icon: Icon, title, description }) => (
                <article className="value-card" key={title}>
                  <span className="value-icon">
                    <Icon />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="delivery-section section" id="delivery">
          <div className="container">
            <div className="section-heading centered delivery-heading">
              <p className="eyebrow eyebrow-light">Simple ordering</p>
              <h2>From your enquiry to your doorstep.</h2>
              <p>
                We coordinate orders from Abuja for delivery to customers across
                Nigeria.
              </p>
            </div>
            <ol className="process-grid">
              <li>
                <span>01</span>
                <h3>Choose a product</h3>
                <p>Explore the collection and select what interests you.</p>
              </li>
              <li>
                <span>02</span>
                <h3>Enquire on WhatsApp</h3>
                <p>Send the pre-filled message and tell us your quantity or preference.</p>
              </li>
              <li>
                <span>03</span>
                <h3>Confirm the details</h3>
                <p>We will confirm availability, pricing and delivery arrangements.</p>
              </li>
              <li>
                <span>04</span>
                <h3>Receive your order</h3>
                <p>Your confirmed order is prepared and coordinated for delivery.</p>
              </li>
            </ol>
            <div className="delivery-cta">
              <div>
                <DeliveryIcon width={34} height={34} />
                <p>
                  <strong>Nationwide delivery</strong>
                  <span>Available across Nigeria; timing and fees depend on destination.</span>
                </p>
              </div>
              <a
                className="button button-gold"
                href={createWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start an order
                <ArrowRightIcon width={19} height={19} />
              </a>
            </div>
          </div>
        </section>

        <section className="verification-section section" aria-labelledby="verification-title">
          <div className="container verification-grid">
            <div>
              <p className="eyebrow">Business information</p>
              <h2 id="verification-title">Verification details</h2>
              <p>
                Registration information will be published only after the official
                details have been confirmed.
              </p>
            </div>
            <article className="verification-card">
              <span className="verification-mark">N</span>
              <div>
                <p className="verification-label">NAFDAC details</p>
                <h3>NAFDAC number awaiting verified details</h3>
                <p>No approval claim is made until the official number is supplied.</p>
              </div>
            </article>
            <article className="verification-card">
              <span className="verification-mark">C</span>
              <div>
                <p className="verification-label">CAC details</p>
                <h3>CAC number awaiting verified details</h3>
                <p>Registration details will be updated after confirmation.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow">Let&apos;s talk</p>
              <h2>Ready to find what you need?</h2>
              <p>
                Reach out for product availability, bulk enquiries, delivery questions
                or a personalised order.
              </p>
              <a
                className="button"
                href={createWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon width={20} height={20} />
                Chat on WhatsApp
              </a>
            </div>
            <address className="contact-details">
              <a href={`tel:${siteConfig.phoneE164}`}>
                <span>
                  <PhoneIcon />
                </span>
                <div>
                  <small>Phone &amp; WhatsApp</small>
                  <strong>{siteConfig.phoneDisplay}</strong>
                </div>
              </a>
              <a href={`mailto:${siteConfig.email}`}>
                <span>
                  <MailIcon />
                </span>
                <div>
                  <small>Email</small>
                  <strong>{siteConfig.email}</strong>
                </div>
              </a>
              <div>
                <span>
                  <LocationIcon />
                </span>
                <div>
                  <small>Visit us</small>
                  <strong>{siteConfig.address}</strong>
                </div>
              </div>
            </address>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand brand-light" href="#home">
              <span className="monogram" aria-hidden="true">
                FH
              </span>
              <span className="brand-copy">
                <strong>Fabulous Hajja</strong>
                <small>Enterprise</small>
              </span>
            </a>
            <p>
              Quality Nigerian products, personal service and nationwide delivery from
              Abuja.
            </p>
          </div>
          <div>
            <h2>Explore</h2>
            <a href="#products">Our products</a>
            <a href="#clothing">Clothing materials</a>
            <a href="#about">About us</a>
            <a href="#delivery">Delivery</a>
          </div>
          <div>
            <h2>Products</h2>
            <a href="#products">Premium kilishi</a>
            <a href="#products">Foodstuffs</a>
            <a href="#products">Furniture</a>
            <a href="#products">Livestock</a>
          </div>
          <div>
            <h2>Contact</h2>
            <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phoneDisplay}</a>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <p>Jahi, Abuja, Nigeria</p>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} Fabulous Hajja Enterprise. All rights reserved.</p>
          <p>Nationwide delivery across Nigeria</p>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={createWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order from Fabulous Hajja Enterprise on WhatsApp"
      >
        <WhatsAppIcon width={28} height={28} />
        <span>Order on WhatsApp</span>
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
