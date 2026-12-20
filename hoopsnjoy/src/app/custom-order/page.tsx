import Image from 'next/image';
import { CustomForm } from '@/components/forms/custom-form';
import { seedProducts } from '@/lib/catalogue';
import { artFor } from '@/lib/showcase';

const types: Record<string, string> = {
  hoops: 'Hoop',
  'tote-bags': 'Tote bag',
  clothing: 'Clothing',
  'gift-boxes': 'Gift box',
};

export default async function CustomOrder({
  searchParams,
}: {
  searchParams: Promise<{ design?: string; stitch?: string }>;
}) {
  const q = await searchParams;
  const design = seedProducts.find((p) => p.code === q.design);
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">A gift that starts with your idea</span>
          <h1>Tell us what you are imagining</h1>
          <p>
            Fill in what you know and leave the rest. We will reply with a price and a date. You pay nothing
            until you agree.
          </p>
        </div>
      </header>
      <div className="container section order-layout">
        <div className="panel">
          <CustomForm
            itemType={design ? types[design.category] : undefined}
            description={design ? `I would like the ${design.title} (${design.code}).` : undefined}
            stitch={typeof q.stitch === 'string' ? q.stitch.slice(0, 60) : undefined}
          />
        </div>
        <aside>
          <Image
            src={artFor(design?.code || 'H01').image}
            alt={design ? design.title : 'Couple name hoop design'}
            width={600}
            height={600}
          />
          <h3>How it works</h3>
          <ol className="steps">
            {['Tell us your idea', 'Get a price', 'Approve the design', 'We stitch and send it'].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </aside>
      </div>
    </>
  );
}
