import { PrismaClient } from "@/generated/prisma"
import { cache } from "@/lib/cache";


const prisma  = new PrismaClient();

export const  getBestSellers = cache(() => {

   const bestSellers =   prisma.product.findMany({
    where: {
        orders:{
            some:{}
        },
    
    },
    orderBy:{
        orders:{
              _count: 'desc',
        }
    },
        include: {
          sizes: true,
          extras:true,
    
        },
      })
      return  bestSellers ;

},["best-sellers"],{revalidate:3600})  


export const getProductsByCategory = cache(
    
    () => {
      const products = prisma.category.findMany({
        include: {
          products: {
            include: {
              sizes: true,
              extras: true,
            },
          },
        },
      });
      return products;
    },
    ["products-by-category"],
    { revalidate: 3600 }
  );



export const getProducts = cache(
  () => {
    const products = prisma.product.findMany({
      orderBy: {
        order: "asc",
      },
    });
    return products;
  },
  ["products"],
  { revalidate: 3600 }
);

export const getProduct = cache(
  (id: string) => {
    const product = prisma.product.findUnique({
      where: {
        id,
      },
      include: {
        sizes: true,
        extras: true,
      },
    });
    return product;
  },
  [`product-${crypto.randomUUID()}`],
  { revalidate: 3600 }
);