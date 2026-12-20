import { db } from '../src/lib/db';
import { Product, Settings } from '../src/lib/models';
import { seedProducts } from '../src/lib/catalogue';
import { policyDrafts } from '../src/lib/policy-drafts';
await db();
for (const product of seedProducts)
  await Product.updateOne({ code: product.code }, { $setOnInsert: product }, { upsert: true });
await Settings.updateOne(
  { _id: 'main' },
  { $setOnInsert: { policies: policyDrafts, policiesApproved: false, advancePercent: 50 } },
  { upsert: true },
);
console.log(
  `Seeded ${seedProducts.length} catalogue drafts and owner-reviewable policy drafts. No prices or images were invented.`,
);
process.exit(0);
