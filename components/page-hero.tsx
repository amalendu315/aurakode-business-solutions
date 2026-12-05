import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./page-hero.module.css";

type HeroLink = { href: string; label: string };

type PageHeroProps = {
  currentPage: string;
  parent?: HeroLink;
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  details?: ReactNode;
  actions?: (HeroLink & { newTab?: boolean; download?: boolean })[];
  image?: { src: string; alt: string; caption: [string, string] };
  compactOnPhone?: boolean;
  children?: ReactNode;
};

export function PageHero({
  currentPage,
  parent,
  eyebrow,
  title,
  description,
  details,
  actions,
  image,
  compactOnPhone,
  children,
}: PageHeroProps) {
  return (
    <section className={compactOnPhone ? `${styles.hero} ${styles.compactOnPhone}` : styles.hero}>
      <div className="site-shell">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {parent && (
            <>
              <ChevronRight size={13} aria-hidden="true" />
              <Link href={parent.href}>{parent.label}</Link>
            </>
          )}
          <ChevronRight size={13} aria-hidden="true" />
          <span aria-current="page">{currentPage}</span>
        </nav>

        <div className={image ? styles.split : styles.centered}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>
              <span className={styles.dot} aria-hidden="true" />
              {eyebrow}
            </span>
            <h1 className={styles.heading}>{title}</h1>
            <p className={styles.description}>{description}</p>
            {details && <div className={styles.details}>{details}</div>}
            {actions && (
              <div className={styles.actions}>
                {actions.map(({ href, label, newTab, download }) => (
                  <Link
                    key={href}
                    href={href}
                    download={download}
                    prefetch={download ? false : undefined}
                    target={newTab ? "_blank" : undefined}
                    rel={newTab ? "noopener noreferrer" : undefined}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {image && (
            <figure className={styles.visual}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload
                sizes="(max-width: 850px) 94vw, (max-width: 1420px) 40vw, 560px"
              />
              <figcaption>
                <span>{image.caption[0]}</span>
                <span>{image.caption[1]}</span>
              </figcaption>
            </figure>
          )}
        </div>

        {children && <div className={styles.supplement}>{children}</div>}
      </div>
    </section>
  );
}
