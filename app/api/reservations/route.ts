import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import * as z from "zod";

const reservationSchema = z.object({
  giftId: z.string().cuid(),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { giftId, firstName, lastName, email } = reservationSchema.parse(body);

    // Check if gift exists
    const gift = await prisma.gift.findUnique({
      where: { id: giftId },
    });

    if (!gift) {
      return NextResponse.json(
        { error: "Regalo non trovato" },
        { status: 404 }
      );
    }

    // Check if already reserved
    if (gift.status === "reserved") {
      return NextResponse.json(
        { error: "Questo regalo è già prenotato" },
        { status: 400 }
      );
    }

    // Check if reservation already exists for this gift
    const existingReservation = await prisma.reservation.findUnique({
      where: { giftId },
    });

    if (existingReservation) {
      return NextResponse.json(
        { error: "Questo regalo è già prenotato" },
        { status: 400 }
      );
    }

    // Create reservation and update gift status
    const reservation = await prisma.reservation.create({
      data: {
        giftId,
        firstName,
        lastName,
        email,
      },
    });

    // Update gift status
    await prisma.gift.update({
      where: { id: giftId },
      data: { status: "reserved" },
    });

    return NextResponse.json({
      success: true,
      reservation,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Dati non validi" },
        { status: 400 }
      );
    }

    console.error("Reservation error:", error);
    return NextResponse.json(
      { error: "Errore durante la prenotazione" },
      { status: 500 }
    );
  }
}
