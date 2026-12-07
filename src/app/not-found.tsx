import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="container section">
      <p className="eyebrow">404 · Page not found</p>
      <h1>Let’s find your way forward.</h1>
      <p>The page may have moved, or this content has not been published.</p>
      <Link className="button" href="/">
        Return home <Icon name="arrowUpRight" />
      </Link>
    </section>
  );
}
