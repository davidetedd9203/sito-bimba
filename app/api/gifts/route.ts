import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import * as z from "zod";

const giftSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  imageUrl: z.string().url(),
  store: z.string().min(1),
  productUrl: z.string().url(),
  price: z.number().optional(),
});

export async function GET() {
  try {
    const gifts = await prisma.gift.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ gifts });
  } catch (error) {
    console.error("Error fetching gifts:", error);
    return NextResponse.json(
      { error: "Errore nel caricamento dei regali" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: "Non autorizzato" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { name, description, imageUrl, store, productUrl, price } =
      giftSchema.parse(body);

    const gift = await prisma.gift.create({
      data: {
        name,
        description,
        imageUrl,
        store,
        productUrl,
        price,
        status: "available",
      },
    });

    return NextResponse.json(gift);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Dati non validi" },
        { status: 400 }
      );
    }

    console.error("Error creating gift:", error);
    return NextResponse.json(
      { error: "Errore nella creazione del regalo" },
      { status: 500 }
    );
  }
}
