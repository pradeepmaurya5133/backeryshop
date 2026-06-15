require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const products = [
  { name: 'Namkeen',        Image: 'https://i.postimg.cc/V6Mkmwtn/namkeen.jpg',   price: 120, stars: 4 },
  { name: 'Chips',          Image: 'https://i.postimg.cc/RFzz1H3J/chips.jpg',     price: 40,  stars: 5 },
  { name: 'Baklava',        Image: 'https://i.postimg.cc/wTb8fPyp/Baklava.png',   price: 250, stars: 5 },
  { name: 'Choco',          Image: 'https://i.postimg.cc/5NyDC3Pk/choco.jpg',     price: 80,  stars: 4 },
  { name: 'Biscuit',        Image: 'https://i.postimg.cc/W4LyxPsQ/biscuit.jpg',   price: 60,  stars: 3 },
  { name: 'Chocolate',      Image: 'https://i.postimg.cc/66dw8prJ/chocolate.jpg', price: 150, stars: 5 },
];

async function main() {
  const count = await prisma.products.count();
  if (count > 0) {
    console.log(`Products table already has ${count} rows — skipping seed.`);
    return;
  }
  await prisma.products.createMany({ data: products });
  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
