import Link from 'next/link';
import { occasions } from '@/lib/catalogue';

export function OccasionLinks() {
  return (
    <div className="chips">
      {occasions.map(([slug, title]) => (
        <Link key={slug} href={'/occasion/' + slug}>
          {title}
        </Link>
      ))}
    </div>
  );
}
