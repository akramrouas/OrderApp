import { PrismaClient } from "@/generated/prisma";
import { cache } from "@/lib/cache";

const prisma = new PrismaClient()

export const getCategories = cache(
  () => {
    const categories = prisma.category.findMany({
      orderBy: {
        order: "asc",
      },
    });
    return categories;
  },
  ["categories"],
  { revalidate: 3600 }
);