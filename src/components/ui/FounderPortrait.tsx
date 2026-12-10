import Image from 'next/image';
import { founder } from '@/content/company';

export function FounderPortrait({ priority = false }: { priority?: boolean }) {
  return (
    <figure className="founder-portrait">
      <Image
        src={founder.portrait}
        alt={`${founder.name}, Founder and CEO of JASEL COMPANY`}
        width={640}
        height={640}
        sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 760px) 520px, (max-width: 1000px) 40vw, 460px"
        priority={priority}
      />
    </figure>
  );
}
