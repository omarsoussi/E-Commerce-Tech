export type ProductSpec = {
  group: string;
  key: string;
  value: string;
};

export type ProductVariant = {
  id: string;
  label: string;
  color?: string;
  storage?: string;
  ram?: string;
  priceTND: number;
  stock: number;
};

export type ProductReview = {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  verifiedPurchase: boolean;
};

export type ProductEntity = {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: string;
  brand: string;
  summary: string;
  description: string;
  priceTND: number;
  comparePriceTND?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  isFeatured: boolean;
  isOnSale: boolean;
  badge?: string;
  image: string;
  gallery: string[];
  featureBullets: string[];
  specs: ProductSpec[];
  variants: ProductVariant[];
  reviews: ProductReview[];
  qa: Array<{ question: string; answer: string }>;
  sourceUrl?: string;
  cloudinaryUrl?: string;
  priceHistory: number[];
};

export type DashboardMetric = {
  label: string;
  value: string;
  note: string;
};

export type OrderTimelineEvent = {
  label: string;
  status: "done" | "active" | "pending";
  date: string;
};
