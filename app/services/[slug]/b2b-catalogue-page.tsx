import Image from "next/image";
import Link from "next/link";
import { ServicePricing } from "@/components/pricing";
import { ArrowRight, ChevronDown, FileText, MapPin, Search, Send, SlidersHorizontal } from "lucide-react";
import { getProject } from "@/lib/projects";
import type { ServicePage } from "@/lib/service-pages";
import { whatsappUrl } from "@/lib/whatsapp";
import styles from "./b2b-catalogue.module.css";

const capabilities = [
  { title: "Part-number search", Icon: Search },
  { title: "Product specifications", Icon: FileText },
  { title: "Product-specific quote requests", Icon: Send },
  { title: "Catalogue management", Icon: SlidersHorizontal },
];

const project = getProject("conequiparts");
const guideHref = "/guides/b2b-spare-parts-catalog-websites-india";

export function B2BCataloguePage({ service }: { service: ServicePage }) {
  return (
    <main className={styles.page} id="main-content">
      <section className={styles.hero} aria-labelledby="catalogue-title">
        <div className={styles.shell}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">B2B product catalogues</span>
          </nav>
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.location}><MapPin size={16} aria-hidden="true" /> Built for businesses across India</p>
              <h1 id="catalogue-title">B2B product catalogue <em>website development</em> in India</h1>
              <p className={styles.intro}>{service.intro}</p>
              <div className={styles.actions}>
                <a href={whatsappUrl(service.whatsapp)} className={styles.primary}>Request a quote</a>
                {service.proof.href && <Link href={service.proof.href} className={styles.secondary}>See ConEquiparts</Link>}
              </div>
            </div>
            <figure className={`${styles.glass} ${styles.figure}`}>
              <div className={styles.scene}>
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 600px) 92vw, (max-width: 900px) 82vw, (max-width: 1440px) 44vw, 640px"
                  loading="eager"
                  fetchPriority="high"
                  className={styles.illustration}
                />
              </div>
              <figcaption className={styles.caption}>
                <span><Search size={16} aria-hidden="true" /> Find a part</span>
                <ArrowRight size={15} aria-hidden="true" />
                <span>Check specs</span>
                <ArrowRight size={15} aria-hidden="true" />
                <span>Request a quote</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className={`${styles.shell} ${styles.section}`} aria-labelledby="catalogue-features">
        <div className={styles.sectionHead}>
          <h2 id="catalogue-features">Give buyers the details they need before they enquire</h2>
          <p>A searchable catalogue makes it easier to match a part and gives your sales team more context when a request comes in.</p>
        </div>
        <ul className={styles.features}>
          {capabilities.map(({ title, Icon }, index) => (
            <li className={styles.glass} key={title}>
              <span className={styles.icon}><Icon size={21} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{service.deliverables[index]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.shell} ${styles.section}`} aria-labelledby="catalogue-proof">
        <article className={`${styles.glass} ${styles.caseStudy}`}>
          {project && <div className={styles.projectImage}>
            <Image src={project.image} alt="Earthmoving equipment at a quarry, from the ConEquiparts project imagery" fill sizes="(max-width: 900px) 84vw, 46vw" />
          </div>}
          <div className={styles.caseCopy}>
            <p className={styles.kicker}>Case study</p>
            <h2 id="catalogue-proof">{service.proof.title}</h2>
            <p>{service.proof.copy}</p>
            {project && <p className={styles.credit}>{project.role}</p>}
            {service.proof.href && <Link className={styles.textLink} href={service.proof.href}>Read the ConEquiparts case study</Link>}
          </div>
        </article>
        <aside className={`${styles.glass} ${styles.guide}`} aria-labelledby="catalogue-guide">
          <div>
            <h3 id="catalogue-guide">Planning a spare-parts catalogue?</h3>
            <p>See how part numbers, model filters, and product enquiries work together.</p>
          </div>
          <Link className={styles.textLink} href={guideHref}>Read the spare-parts catalogue guide</Link>
        </aside>
      </section>

      <section className={`${styles.shell} ${styles.section}`} aria-labelledby="catalogue-process">
        <div className={styles.sectionHead}>
          <h2 id="catalogue-process">From product sheets to a live catalogue</h2>
          <p>{service.result}</p>
        </div>
        <ol className={styles.steps}>
          {service.approach.map((step) => (
            <li className={styles.glass} key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <ServicePricing slug={service.slug} />

      <section className={`${styles.shell} ${styles.section} ${styles.faq}`} aria-labelledby="catalogue-faq">
        <div>
          <h2 id="catalogue-faq">Common questions</h2>
          <p>What to know about data imports, pricing, and working with us across India.</p>
        </div>
        <div className={`${styles.glass} ${styles.questions}`}>
          {service.faqs.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<ChevronDown size={19} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={`${styles.shell} ${styles.finish}`} aria-labelledby="catalogue-quote">
        <div>
          <h2 id="catalogue-quote">Get a quote for your catalogue</h2>
          <p>Tell us what you sell, roughly how many products you stock, and where your product data lives today.</p>
        </div>
        <div className={styles.actions}>
          <a href={whatsappUrl(service.whatsapp)} className={styles.primary}>Request a quote on WhatsApp</a>
          <Link href="/contact" className={styles.secondary}>Other ways to contact us</Link>
        </div>
      </section>
    </main>
  );
}
