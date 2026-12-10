import Link from 'next/link';
import { Icon } from './Icon';
import styles from './HomeHero.module.css';

function HeroArtwork() {
  return (
    <figure className="m-0 min-w-0">
      <div className={styles.artwork} aria-hidden="true">
        <div className={styles.artIdentity}>
          <span>JASEL</span>
          <span>Purpose into progress</span>
        </div>
        <svg
          className={styles.artSvg}
          viewBox="0 0 560 560"
          fill="none"
          focusable="false"
        >
          <defs>
            <pattern
              id="jasel-hero-grid"
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path d="M56 0H0V56" stroke="white" strokeOpacity="0.065" />
            </pattern>
            <linearGradient
              id="jasel-hero-navy"
              x1="153"
              y1="390"
              x2="373"
              y2="120"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--jasel-navy-800)" />
              <stop offset="1" stopColor="#3b6b95" />
            </linearGradient>
            <linearGradient
              id="jasel-hero-gold"
              x1="156"
              y1="376"
              x2="407"
              y2="112"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--jasel-gold-500)" />
              <stop offset="1" stopColor="var(--jasel-gold-300)" />
            </linearGradient>
          </defs>
          <path fill="url(#jasel-hero-grid)" d="M0 0h560v560H0z" />
          <circle
            cx="280"
            cy="280"
            r="214"
            stroke="#7e9cb8"
            strokeOpacity="0.26"
          />
          <path
            d="M66 280h428M280 66v428"
            stroke="#7e9cb8"
            strokeOpacity="0.2"
          />
          <path
            d="M357 116v154c0 77-36 120-99 120s-102-38-102-96"
            stroke="url(#jasel-hero-navy)"
            strokeWidth="72"
          />
          <path
            d="M393 116v154c0 96-48 156-135 156"
            stroke="#7296b6"
            strokeOpacity="0.55"
          />
          <path
            d="M118 405C245 385 395 251 442 76"
            stroke="#b8cbd9"
            strokeOpacity="0.65"
          />
          <path
            d="M145 347c105-38 185-130 262-235-23 133-107 233-232 267Z"
            fill="url(#jasel-hero-gold)"
          />
          <path
            d="M175 361c102-47 176-126 232-249"
            stroke="#fff1c0"
            strokeOpacity="0.55"
          />
          <circle cx="151" cy="392" r="5" fill="var(--jasel-gold-300)" />
          <circle
            cx="151"
            cy="392"
            r="12"
            stroke="var(--jasel-gold-300)"
            strokeOpacity="0.4"
          />
          <path
            d="m429 75 5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1Z"
            fill="var(--jasel-gold-300)"
          />
        </svg>
        <p className={styles.artMotto}>A clearer way forward.</p>
        <span className={styles.artCorner} />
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
          <HeroArtwork />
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
