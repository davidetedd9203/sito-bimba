"use client";

import { useEffect, useState } from "react";
import { Gift, Reservation } from "@prisma/client";
import { X, Trash2, Loader } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface GiftWithReservations extends Gift {
  reservations: Reservation[];
}

interface ReservationDetailsProps {
  giftId: string;
  onClose: () => void;
  onUpdate?: () => void;
}

export function ReservationDetails({
  giftId,
  onClose,
  onUpdate,
}: ReservationDetailsProps) {
  const [gift, setGift] = useState<GiftWithReservations | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    fetchGift();
  }, [giftId]);

  const fetchGift = async () => {
    try {
      const response = await fetch(`/api/gifts/${giftId}`);
      const data = await response.json();
      setGift(data);
    } catch (error) {
      console.error("Error fetching gift:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReleaseGift = async (reservationId: string) => {
    if (!confirm("Sei sicuro di voler liberare questo regalo?")) return;

    setDeleting(reservationId);
    try {
      const response = await fetch(`/api/reservations/${reservationId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchGift();
        onUpdate?.();
      }
    } catch (error) {
      console.error("Error releasing gift:", error);
    } finally {
      setDeleting(null);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      <motion.div
        className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg max-h-[80vh] overflow-y-auto"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            Prenotazioni
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {loading ? (
          <div className="text-center py-8">Caricamento...</div>
        ) : gift ? (
          <div className="space-y-6">
            {/* Gift Info */}
            <div className="flex gap-4 pb-6 border-b">
              <img
                src={gift.imageUrl}
                alt={gift.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <h3 className="font-semibold text-gray-900">{gift.name}</h3>
                <p className="text-sm text-gray-600">{gift.store}</p>
              </div>
            </div>

            {/* Reservations List */}
            {gift.reservations.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                Nessuna prenotazione
              </p>
            ) : (
              <div className="space-y-4">
                {gift.reservations.map((reservation) => (
                  <div
                    key={reservation.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-gray-900">
                        {reservation.firstName} {reservation.lastName}
                      </p>
                      <p className="text-sm text-gray-600">
                        {reservation.email}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Prenotato il{" "}
                        {new Date(reservation.reservedAt).toLocaleDateString(
                          "it-IT"
                        )}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        handleReleaseGift(reservation.id)
                      }
                      disabled={deleting === reservation.id}
                      className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
                      title="Rendi disponibile"
                    >
                      {deleting === reservation.id ? (
                        <Loader size={18} className="animate-spin" />
                      ) : (
                        <Trash2 size={18} />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </motion.div>
    </AnimatePresence>
  );
}
