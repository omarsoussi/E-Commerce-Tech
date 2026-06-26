import "dotenv/config";

import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

import { GOVERNORATES } from "../src/lib/constants";
import { slugify } from "../src/lib/utils";
import { loadExternalCatalog } from "../src/server/infrastructure/services/external-catalog-sync";

const prisma = new PrismaClient();

async function main() {
  const products = await loadExternalCatalog();

  await prisma.reviewReply.deleteMany();
  await prisma.review.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.productSpec.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.category.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.supportTicket.deleteMany();
  await prisma.orderEvent.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.order.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.promotion.deleteMany();
  await prisma.bundle.deleteMany();
  await prisma.address.deleteMany();
  await prisma.compareItem.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.verificationToken.deleteMany();
  await prisma.user.deleteMany();

  const categoryMap = new Map<string, { id: string }>();
  const brandMap = new Map<string, { id: string }>();

  for (const product of products) {
    if (!categoryMap.has(product.category)) {
      const category = await prisma.category.create({
        data: {
          name: product.category.replace(/-/g, " "),
          slug: product.category,
          description: `${product.category} curated for Tunisian tech shoppers.`,
          icon: product.category,
        },
      });
      categoryMap.set(product.category, category);
    }

    const brandSlug = slugify(product.brand);
    if (!brandMap.has(brandSlug)) {
      const brand = await prisma.brand.create({
        data: {
          name: product.brand,
          slug: brandSlug,
          description: `${product.brand} devices and accessories.`,
        },
      });
      brandMap.set(brandSlug, brand);
    }
  }

  const adminPasswordHash = await bcrypt.hash("Admin1234!", 12);
  const customerPasswordHash = await bcrypt.hash("Customer1234!", 12);

  const admin = await prisma.user.create({
    data: {
      name: "NEXORA Admin",
      email: "admin@nexora.tn",
      passwordHash: adminPasswordHash,
      role: Role.SUPER_ADMIN,
      loyaltyPoints: 5400,
      addresses: {
        create: {
          label: "HQ",
          fullName: "NEXORA Admin",
          phone: "+21620111222",
          governorate: "Tunis",
          city: "Lac 2",
          street: "Avenue de la Bourse",
          postalCode: "1053",
          isDefault: true,
        },
      },
    },
  });

  const customer = await prisma.user.create({
    data: {
      name: "Omar S.",
      email: "customer@nexora.tn",
      passwordHash: customerPasswordHash,
      role: Role.CUSTOMER,
      loyaltyPoints: 840,
      addresses: {
        create: {
          label: "Home",
          fullName: "Omar S.",
          phone: "+21655123456",
          governorate: GOVERNORATES[11],
          city: "Sousse",
          street: "Rue des Technologies",
          postalCode: "4000",
          isDefault: true,
        },
      },
      notifications: {
        create: [
          {
            title: "Flash sale unlocked",
            body: "The gaming gear flash sale starts tonight at 20:00.",
            type: "FLASH_SALE",
          },
        ],
      },
    },
    include: {
      addresses: true,
    },
  });

  for (const product of products) {
    await prisma.product.create({
      data: {
        name: product.name,
        slug: product.slug,
        sku: product.sku,
        summary: product.summary,
        description: product.description,
        priceTND: product.priceTND,
        comparePriceTND: product.comparePriceTND,
        stock: product.stock,
        rating: product.rating,
        reviewCount: product.reviewCount,
        isFeatured: product.isFeatured,
        isOnSale: product.isOnSale,
        badge: product.badge,
        image: product.image,
        sourceUrl: product.sourceUrl,
        cloudinaryUrl: product.cloudinaryUrl,
        featureBullets: product.featureBullets,
        qaContent: product.qa,
        priceHistory: product.priceHistory,
        categoryId: categoryMap.get(product.category)!.id,
        brandId: brandMap.get(slugify(product.brand))!.id,
        images: {
          create: product.gallery.map((url, index) => ({
            url,
            alt: product.name,
            sortOrder: index,
          })),
        },
        specs: {
          create: product.specs.map((spec) => ({
            specGroup: spec.group,
            specKey: spec.key,
            specValue: spec.value,
          })),
        },
        variants: {
          create: product.variants.map((variant) => ({
            label: variant.label,
            color: variant.color,
            storage: variant.storage,
            ram: variant.ram,
            sku: `${product.sku}-${variant.id.toUpperCase()}`,
            priceTND: variant.priceTND,
            stock: variant.stock,
          })),
        },
        reviews: {
          create: product.reviews.map((review) => ({
            title: review.title,
            body: review.body,
            rating: review.rating,
            verifiedPurchase: review.verifiedPurchase,
            userId: customer.id,
          })),
        },
      },
    });
  }

  const allProducts = await prisma.product.findMany({
    take: 2,
    orderBy: { rating: "desc" },
  });

  const order = await prisma.order.create({
    data: {
      orderNumber: "NX-2026-0001",
      userId: customer.id,
      addressId: customer.addresses[0]?.id,
      subtotalTND: allProducts.reduce((acc, product) => acc + product.priceTND, 0),
      discountTND: 25000,
      deliveryFeeTND: 0,
      codFeeTND: 7000,
      taxTND: 19000,
      totalTND: allProducts.reduce((acc, product) => acc + product.priceTND, 0) + 1000,
      paymentMethod: "COD",
      paymentStatus: "PENDING",
      status: "CONFIRMED",
      loyaltyEarned: 100,
      items: {
        create: allProducts.map((product) => ({
          productId: product.id,
          snapshotName: product.name,
          snapshotSku: product.sku,
          snapshotPriceTND: product.priceTND,
          quantity: 1,
        })),
      },
      events: {
        create: [
          { status: "PENDING", note: "Order created" },
          { status: "CONFIRMED", note: "Cash on delivery confirmed" },
          { status: "PROCESSING", note: "Packing in warehouse" },
        ],
      },
      invoice: {
        create: {
          invoiceNo: "INV-2026-0001",
          pdfUrl: "",
        },
      },
    },
  });

  await prisma.coupon.create({
    data: {
      code: "WELCOME5",
      description: "5 percent off for first-time buyers",
      discountType: "PERCENT",
      discountValue: 5,
      minOrderValueTND: 250000,
      maxUses: 500,
      usedCount: 12,
      active: true,
    },
  });

  await prisma.promotion.create({
    data: {
      title: "Summer Device Drop",
      slug: "summer-device-drop",
      description: "Flash sale for premium laptops and smart devices.",
      bannerText: "Ends in 18h",
      discountPercent: 12,
      active: true,
      startsAt: new Date(),
      endsAt: new Date(Date.now() + 1000 * 60 * 60 * 18),
      categoryId: categoryMap.get("laptops")?.id,
    },
  });

  await prisma.bundle.create({
    data: {
      title: "Hybrid Work Bundle",
      slug: "hybrid-work-bundle",
      description: "Laptop, charger, and ANC headphones with a combined discount.",
      productSlugs: allProducts.map((product) => product.slug),
      discountTND: 99000,
    },
  });

  await prisma.supportTicket.create({
    data: {
      userId: customer.id,
      subject: "Need help choosing a gaming monitor",
      body: "Looking for a monitor under 2000 DT with 165Hz refresh rate.",
      locale: "en",
      status: "OPEN",
    },
  });

  console.log(`Seeded ${products.length} products and demo users. Latest order: ${order.orderNumber}`);
  console.log(`Admin login: admin@nexora.tn / Admin1234!`);
  console.log(`Customer login: customer@nexora.tn / Customer1234!`);
  console.log(`Loaded API-backed sources from DummyJSON and Fake Store API.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
