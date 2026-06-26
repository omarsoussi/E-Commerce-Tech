import { slugify } from "@/lib/utils";
import { catalogFixture } from "@/server/infrastructure/fixtures/catalog-fixture";

type ExternalSeedProduct = typeof catalogFixture[number];

type DummyJsonProduct = {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  brand?: string;
  category: string;
  thumbnail: string;
  images: string[];
};

type FakeStoreProduct = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
};

function tnd(amount: number) {
  return Math.round(amount * 1000);
}

function pickCategory(sourceCategory: string) {
  const key = sourceCategory.toLowerCase();
  if (key.includes("laptop")) return "laptops";
  if (key.includes("phone")) return "smartphones";
  if (key.includes("tablet")) return "tablets";
  if (key.includes("head")) return "headphones";
  if (key.includes("watch")) return "smartwatches";
  if (key.includes("monitor")) return "monitors";
  if (key.includes("game")) return "gaming";
  return "accessories";
}

function buildDummyJsonProduct(product: DummyJsonProduct): ExternalSeedProduct {
  const category = pickCategory(product.category);
  const brand = product.brand ?? "NEXORA";

  return {
    id: `dummy-${product.id}`,
    slug: slugify(`${brand}-${product.title}`),
    sku: `DUMMY-${product.id}`,
    name: product.title,
    category,
    brand,
    summary: product.description,
    description: product.description,
    priceTND: tnd(product.price * 32),
    comparePriceTND: tnd(product.price * 35),
    rating: product.rating,
    reviewCount: Math.max(12, Math.round(product.rating * 20)),
    stock: product.stock,
    isFeatured: product.rating >= 4.5,
    isOnSale: true,
    badge: "API Sync",
    image: product.thumbnail,
    gallery: product.images.length ? product.images : [product.thumbnail],
    featureBullets: ["API-synced catalog entry", "Fast delivery across Tunisia", "Localized warranty support"],
    specs: [
      { group: "Source", key: "Provider", value: "DummyJSON" },
      { group: "Catalog", key: "Category", value: category },
      { group: "Fulfillment", key: "Delivery", value: "Tunisia-wide" },
    ],
    variants: [
      {
        id: `dummy-${product.id}-default`,
        label: "Default",
        priceTND: tnd(product.price * 32),
        stock: product.stock,
      },
    ],
    reviews: [],
    qa: [
      {
        question: "Can I order this item with cash on delivery?",
        answer: "Yes. NEXORA supports cash on delivery throughout Tunisia with the configured COD fee.",
      },
    ],
    sourceUrl: "https://dummyjson.com/products/category/laptops",
    priceHistory: [tnd(product.price * 35), tnd(product.price * 33), tnd(product.price * 32)],
  };
}

function buildFakeStoreProduct(product: FakeStoreProduct): ExternalSeedProduct {
  const category = pickCategory(product.category);
  const basePrice = tnd(product.price * 34);

  return {
    id: `fakestore-${product.id}`,
    slug: slugify(product.title),
    sku: `FAKE-${product.id}`,
    name: product.title,
    category,
    brand: "Tech Essentials",
    summary: product.description,
    description: product.description,
    priceTND: basePrice,
    comparePriceTND: Math.round(basePrice * 1.12),
    rating: 4.4,
    reviewCount: 44,
    stock: 18,
    isFeatured: false,
    isOnSale: true,
    badge: "Electronics",
    image: product.image,
    gallery: [product.image],
    featureBullets: ["Electronics feed", "Protected checkout", "Fast nationwide shipping"],
    specs: [
      { group: "Source", key: "Provider", value: "Fake Store API" },
      { group: "Support", key: "Warranty", value: "Local support team" },
    ],
    variants: [{ id: `fakestore-${product.id}-default`, label: "Default", priceTND: basePrice, stock: 18 }],
    reviews: [],
    qa: [
      {
        question: "Is this available in-store pickup?",
        answer: "Yes. Pickup can be enabled from the checkout delivery step.",
      },
    ],
    sourceUrl: "https://fakestoreapi.com/products/category/electronics",
    priceHistory: [Math.round(basePrice * 1.12), Math.round(basePrice * 1.05), basePrice],
  };
}

async function fetchJson<T>(url: string) {
  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
    },
    next: {
      revalidate: 3600,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function loadExternalCatalog() {
  const products: ExternalSeedProduct[] = [];

  try {
    const dummyLaptops = await fetchJson<{ products: DummyJsonProduct[] }>(
      "https://dummyjson.com/products/category/laptops",
    );
    const dummyPhones = await fetchJson<{ products: DummyJsonProduct[] }>(
      "https://dummyjson.com/products/category/smartphones",
    );

    products.push(
      ...dummyLaptops.products.slice(0, 4).map(buildDummyJsonProduct),
      ...dummyPhones.products.slice(0, 4).map(buildDummyJsonProduct),
    );
  } catch {
    products.push(...catalogFixture.slice(0, 4));
  }

  try {
    const fakeStore = await fetchJson<FakeStoreProduct[]>(
      "https://fakestoreapi.com/products/category/electronics",
    );

    products.push(...fakeStore.slice(0, 4).map(buildFakeStoreProduct));
  } catch {
    products.push(...catalogFixture.slice(4));
  }

  const deduped = new Map<string, ExternalSeedProduct>();
  [...catalogFixture, ...products].forEach((product) => {
    deduped.set(product.slug, product);
  });

  return [...deduped.values()];
}
