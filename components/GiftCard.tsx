"use client";

import { Gift } from "@prisma/client";
import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { ReservationDialog } from "./ReservationDialog";

interface GiftCardProps {
  gift: Gift;
  onReservationSuccess?: () => void;
}

export function GiftCard({ gift, onReservationSuccess }: GiftCardProps) {
  const [showReservation, setShowReservation] = useState(false);
  const isReserved = gift.status === "reserved";

  return (
    <>
      <motion.div
        className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.02 }}
      >
        <div className="relative">
          <img
            src={gift.imageUrl}
            alt={gift.name}
            className="w-full h-64 object-cover"
          />
          <div className="absolute top-3 right-3 flex gap-2">
            <span className="bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 px-3 py-1 rounded-full text-sm font-medium">
              {gift.store}
            </span>
            {isReserved && (
              <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                Prenotato
              </span>
            )}
          </div>
        </div>

        <div className="p-4 space-y-3">
          <h3 className="font-semibold text-gray-900 line-clamp-2">
            {gift.name}
          </h3>

          <p className="text-sm text-gray-600 line-clamp-2">
            {gift.description}
          </p>

          {gift.price && (
            <p className="text-lg font-semibold text-gray-900">
              € {gift.price.toFixed(2)}
            </p>
          )}

          <div className="flex gap-2 pt-2">
            <Link
              href={gift.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <ShoppingBag size={16} />
              Visualizza
            </Link>

            <button
              onClick={() => setShowReservation(true)}
              disabled={isReserved}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-100 to-pink-100 hover:from-rose-200 hover:to-pink-200 disabled:opacity-50 disabled:cursor-not-allowed text-rose-700 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <Heart size={16} />
              {isReserved ? "Prenotato" : "Prenota"}
            </button>
          </div>
        </div>
      </motion.div>

      <ReservationDialog
        open={showReservation}
        onOpenChange={setShowReservation}
        giftId={gift.id}
        giftName={gift.name}
        onSuccess={() => {
          setShowReservation(false);
          onReservationSuccess?.();
        }}
      />
    </>
  );
}
