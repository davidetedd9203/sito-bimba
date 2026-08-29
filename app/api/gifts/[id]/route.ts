import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const gift = await prisma.gift.findUnique({
      where: { id },
      include: { reservations: true },
    });

    if (!gift) {
      return NextResponse.json(
        { error: "Regalo non trovato" },
        { status: 404 }
      );
    }

    return NextResponse.json(gift);
  } catch (error) {
    console.error("Error fetching gift:", error);
    return NextResponse.json(
      { error: "Errore nel caricamento del regalo" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: "Non autorizzato" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const gift = await prisma.gift.update({
      where: { id },
      data: body,
    });

    return NextResponse.json(gift);
  } catch (error) {
    console.error("Error updating gift:", error);
    return NextResponse.json(
      { error: "Errore nell'aggiornamento del regalo" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: "Non autorizzato" },
        { status: 401 }
      );
    }

    await prisma.gift.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting gift:", error);
    return NextResponse.json(
      { error: "Errore nell'eliminazione del regalo" },
      { status: 500 }
    );
  }
}
