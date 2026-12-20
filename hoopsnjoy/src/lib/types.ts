export type PublicProduct = {
  code: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  price: number;
  images: { url: string; alt: string }[];
  options: { key: string; label: string; values: { name: string; price: number }[] }[];
  personalizable: boolean;
  occasions: string[];
};
