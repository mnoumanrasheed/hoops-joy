import Image from 'next/image';
import Link from 'next/link';

export function Brand() {
  return (
    <Link className="brand" href="/">
      <Image src="/logo.png" alt="" width={52} height={52} priority />
      <span>
        Hoops <i>&amp;</i> Joy<small>Embroidery</small>
      </span>
    </Link>
  );
}
