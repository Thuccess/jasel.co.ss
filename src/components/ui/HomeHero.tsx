import Image from 'next/image';
import Link from 'next/link';
import { Icon } from './Icon';
import styles from './HomeHero.module.css';

function HeroVisual() {
  return (
    <figure className="m-0 min-w-0">
      <div className={styles.visual}>
        <Image
          src="/assets/heroPic.png"
          alt="Aerial cityscape with tree-lined streets, modern buildings and connecting roads"
          fill
          preload
          sizes="(min-width: 1340px) 570px, (min-width: 1024px) calc(48vw - 72px), (min-width: 601px) 560px, calc(100vw - 40px)"
          className={styles.photo}
        />
      </div>
      <figcaption className="mt-5">
        <ul
          className={`${styles.themes} m-0 flex list-none flex-wrap justify-between gap-3 p-0 text-sm font-medium`}
        >
          <li>Strategy</li>
          <li>Entrepreneurship</li>
          <li>Leadership</li>
        </ul>
      </figcaption>
    </figure>
  );
}
export function HomeHero() {
  return (
    <section className={styles.hero} aria-labelledby="home-heading">
      <div className="container">
        <div className="grid min-w-0 items-center gap-11 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
          <div className="min-w-0">
            <p className={styles.eyebrow}>Your next chapter</p>
            <h1 id="home-heading" className={styles.headline}>
              <span className={styles.leadLine}>Ideas. Direction. </span>
              <span className={styles.possibility}>Possibility.</span>
            </h1>
            <p className={styles.summary}>
              JASEL turns promising ideas into practical opportunities—and
              equips people to make them happen.
            </p>
            <Link
              className={`${styles.primary} inline-flex min-h-14 items-center justify-between gap-8 px-6 text-base font-semibold`}
              href="/about"
            >
              About JASEL <Icon name="arrowRight" />
            </Link>
            <p className={`${styles.location} flex items-center gap-2 text-sm`}>
              <Icon name="location" /> Juba, South Sudan
            </p>
          </div>
          <HeroVisual />
        </div>
        <nav className={styles.pathways} aria-label="Find your direction">
          <p className="m-0">A place to start</p>
          <Link href="/services">
            Strengthen my business <Icon name="arrowUpRight" />
          </Link>
          <Link href="/training">
            Develop my skills <Icon name="arrowUpRight" />
          </Link>
          <Link href="/contact">
            Build a partnership <Icon name="arrowUpRight" />
          </Link>
        </nav>
      </div>
    </section>
  );
}
