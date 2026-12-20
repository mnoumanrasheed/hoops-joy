import { Schema, model, models, type SchemaDefinition } from 'mongoose';
const mixed = Schema.Types.Mixed;
const productSchema = new Schema(
  {
    code: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: String,
    category: { type: String, required: true },
    occasions: [String],
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft' },
    personalizable: { type: Boolean, default: true },
    price: { type: Number, default: null, min: 0 },
    options: { type: [mixed], default: [] },
    images: { type: [mixed], default: [] },
    featured: { type: Boolean, default: false },
    stockStatus: { type: String, enum: ['available', 'sold-out'], default: 'available' },
  },
  { timestamps: true },
);
const orderSchema = new Schema(
  {
    number: { type: String, unique: true },
    tokenHash: { type: String, unique: true },
    idempotency: { type: String, unique: true },
    customer: { type: mixed, required: true },
    items: { type: [mixed], required: true },
    subtotal: Number,
    discount: Number,
    delivery: Number,
    total: Number,
    advance: Number,
    balance: Number,
    status: { type: String, default: 'BILL_CREATED' },
    giftNote: String,
    discountCode: String,
    history: { type: [mixed], default: [] },
    tracking: { type: mixed, default: {} },
    paidAmount: { type: Number, default: 0 },
    billRevision: { type: Number, default: 1 },
  },
  { timestamps: true },
);
const adminSchema = new Schema(
  {
    email: { type: String, unique: true, required: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['owner', 'staff'], default: 'owner' },
    totpSecret: { type: String, required: true },
    failed: { type: Number, default: 0 },
    lockedUntil: Date,
  },
  { timestamps: true },
);
const settingsSchema = new Schema(
  {
    _id: { type: String, default: 'main' },
    whatsapp: String,
    email: String,
    announcement: String,
    deliveryFee: { type: Number, default: null },
    freeDeliveryThreshold: { type: Number, default: null },
    advancePercent: { type: Number, default: 50 },
    paymentsVerified: { type: Boolean, default: false },
    accounts: { type: [mixed], default: [] },
    policiesApproved: { type: Boolean, default: false },
    pauseUntil: Date,
    calendar: { type: [mixed], default: [] },
    policies: { type: mixed, default: {} },
  },
  { timestamps: true },
);
const simple = (fields: SchemaDefinition) => new Schema(fields, { timestamps: true });
export const Product = models.Product || model('Product', productSchema);
export const Order = models.Order || model('Order', orderSchema);
export const Admin = models.Admin || model('Admin', adminSchema);
export const Settings = models.Settings || model('Settings', settingsSchema);
export const Counter = models.Counter || model('Counter', simple({ _id: String, value: Number }));
export const CustomRequest =
  models.CustomRequest ||
  model(
    'CustomRequest',
    simple({
      number: { type: String, unique: true },
      customer: mixed,
      description: String,
      itemType: String,
      occasion: String,
      stitchText: String,
      sizeColours: String,
      quantity: Number,
      neededBy: Date,
      budget: String,
      media: [mixed],
      status: { type: String, default: 'NEW' },
      quote: Number,
      linkedOrder: String,
    }),
  );
export const Discount =
  models.Discount ||
  model(
    'Discount',
    simple({
      code: { type: String, unique: true },
      percent: Number,
      amount: Number,
      minimum: Number,
      maximumUses: Number,
      uses: { type: Number, default: 0 },
      startsAt: Date,
      endsAt: Date,
      active: Boolean,
    }),
  );
export const Review =
  models.Review ||
  model(
    'Review',
    simple({
      orderNumber: String,
      phoneHash: String,
      productCode: String,
      rating: Number,
      text: String,
      displayName: String,
      consent: Boolean,
      status: { type: String, default: 'pending' },
    }),
  );
export const Contact =
  models.Contact ||
  model('Contact', simple({ name: String, contact: String, orderNumber: String, message: String }));
export const Newsletter =
  models.Newsletter ||
  model(
    'Newsletter',
    simple({
      email: { type: String, unique: true },
      consentAt: Date,
      unsubscribeHash: String,
      active: Boolean,
    }),
  );
export const Exhibition =
  models.Exhibition ||
  model(
    'Exhibition',
    simple({ title: String, description: String, date: Date, location: String, published: Boolean }),
  );
export const Media =
  models.Media ||
  model(
    'Media',
    simple({
      publicId: { type: String, unique: true },
      privacy: String,
      resourceType: String,
      ownerConsent: Boolean,
      productCode: String,
      width: Number,
      height: Number,
      deleteAfter: Date,
    }),
  );
export const Audit =
  models.Audit || model('Audit', simple({ actor: String, action: String, target: String, details: mixed }));
export const Outbox =
  models.Outbox ||
  model(
    'Outbox',
    simple({
      kind: String,
      to: String,
      subject: String,
      body: String,
      status: { type: String, default: 'pending' },
      attempts: { type: Number, default: 0 },
      lastError: String,
    }),
  );
export const RateLimit =
  models.RateLimit ||
  model(
    'RateLimit',
    simple({ key: { type: String, unique: true }, count: Number, resetAt: { type: Date, expires: 0 } }),
  );
