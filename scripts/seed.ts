import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";

async function main() {
  try {
    // Create admin user
    const adminPassword = await hash("admin123", 10);
    const admin = await prisma.admin.upsert({
      where: { username: "admin" },
      update: {},
      create: {
        username: "admin",
        passwordHash: adminPassword,
      },
    });

    console.log("Admin user created:", admin);

    // Create sample gifts
    const gifts = await prisma.gift.createMany({
      data: [
        {
          name: "Passeggino Cybex Priam",
          description:
            "Passeggino elegante e leggero, perfetto per le passeggiate. Telaio in alluminio e seduta ergonomica.",
          imageUrl:
            "https://images.unsplash.com/photo-1590685269569-efc8d37c4651?w=500&h=500&fit=crop",
          store: "Amazon",
          productUrl: "https://amazon.it",
          price: 899.99,
          status: "available",
        },
        {
          name: "Culletta Chicco Next2Me",
          description:
            "Culletta con movimento oscillante automatico. Perfetta per le prime notti del bambino.",
          imageUrl:
            "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop",
          store: "IKEA",
          productUrl: "https://ikea.it",
          price: 149.99,
          status: "available",
        },
        {
          name: "Monitor Videocamera Motorola Comfort+",
          description:
            "Videocamera per monitorare il bambino con visione notturna e comunicazione bidirezionale.",
          imageUrl:
            "https://images.unsplash.com/photo-1621905251300-48416b8af509?w=500&h=500&fit=crop",
          store: "Amazon",
          productUrl: "https://amazon.it",
          price: 129.99,
          status: "available",
        },
        {
          name: "Cuscino Allattamento Ergonomico",
          description:
            "Cuscino per l'allattamento realizzato in cotone biologico, morbido e supportante.",
          imageUrl:
            "https://images.unsplash.com/photo-1575156588041-cc0af47d1054?w=500&h=500&fit=crop",
          store: "Prenatal",
          productUrl: "https://prenatal.it",
          price: 59.99,
          status: "available",
        },
        {
          name: "Carrozzina Leggera Hauck",
          description:
            "Carrozzina compatta e leggera, ideale per i viaggi e le gite fuori casa.",
          imageUrl:
            "https://images.unsplash.com/photo-1564293203297-f5e22f6ac70d?w=500&h=500&fit=crop",
          store: "Amazon",
          productUrl: "https://amazon.it",
          price: 249.99,
          status: "available",
        },
        {
          name: "Set Copripiumini Morbidi",
          description:
            "Completo letto in cotone 100% biologico, ipoallergenico e molto confortevole.",
          imageUrl:
            "https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=500&h=500&fit=crop",
          store: "IKEA",
          productUrl: "https://ikea.it",
          price: 89.99,
          status: "available",
        },
      ],
    });

    console.log("Sample gifts created:", gifts);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
