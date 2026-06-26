import { HomePage } from "@/components/home/homepage";
import { getHomeSnapshot } from "@/server/presentation/controllers/catalog-controller";

export default async function Page() {
  const snapshot = await getHomeSnapshot();

  return (
    <HomePage
      featuredProducts={snapshot.featured}
      brands={snapshot.brands}
      categories={snapshot.categories}
    />
  );
}
