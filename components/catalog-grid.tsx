import Image from "next/image";
import Link from "next/link";
import styles from "./catalog.module.css";

type CatalogItem = {
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  summary: string;
  category?: string;
  role?: string;
};

export function CatalogGrid({
  items,
  basePath,
  linkLabel,
}: {
  items: CatalogItem[];
  basePath: string;
  linkLabel: string;
}) {
  return (
    <ul className={styles.grid} role="list">
      {items.map((item) => (
        <li key={item.slug}>
          <Link
            className={styles.card}
            href={`${basePath}/${item.slug}`}
            aria-label={`${item.name} — ${linkLabel}`}
          >
            <div className={styles.image}>
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 94vw, (max-width: 1000px) 46vw, (max-width: 1420px) 32vw, 430px"
              />
            </div>
            <div className={styles.cardCopy}>
              {item.category && (
                <small className={styles.category}>{item.category}</small>
              )}
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
              {item.role && <small className={styles.credit}>{item.role}</small>}
              <span className={styles.cardLink}>{linkLabel}</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
