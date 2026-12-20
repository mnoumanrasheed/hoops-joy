import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="container section empty">
      <h1>This thread has come loose</h1>
      <p>We cannot find that page. Try the shop, or search for what you need.</p>
      <Link className="button" href="/shop">
        Back to the shop
      </Link>
    </div>
  );
}
