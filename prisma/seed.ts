import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  await prisma.product.createMany({
    data: [
      {
        name: "iPhone 15",
        original: 25000000,
        discount: 23000000,
        smemberDiscount: 0,
        sstudentDiscount: 0,
        imageUrl: "/iphone15.png",
        inch: "6.1",
        capacity: "128GB",
        rating: 4.8
      },
      {
        name: "Samsung S24",
        original: 22000000,
        discount: 21000000,
        smemberDiscount: 0,
        sstudentDiscount: 0,
        imageUrl: "/s24.png",
        inch: "6.2",
        capacity: "256GB",
        rating: 4.6
      }
    ]
  })
}

main()
  .then(() => prisma.$disconnect())
  .catch(e => {
    console.error(e)
    prisma.$disconnect()
  })
