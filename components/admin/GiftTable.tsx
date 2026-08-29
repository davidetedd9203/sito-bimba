"use client";

import { Gift, Reservation } from "@prisma/client";
import { Trash2, Eye, Edit } from "lucide-react";
import { useState } from "react";
import { ReservationDetails } from "./ReservationDetails";
import { EditGiftDialog } from "./EditGiftDialog";

interface GiftTableProps {
  gifts: Gift[];
  onUpdate?: () => void;
}

export function GiftTable({ gifts, onUpdate }: GiftTableProps) {
  const [selectedGiftId, setSelectedGiftId] = useState<string | null>(null);
  const [editingGift, setEditingGift] = useState<Gift | null>(null);
  const [loading, setLoading] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Sei sicuro di voler eliminare questo regalo?")) return;

    setLoading(id);
    try {
      const response = await fetch(`/api/gifts/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        onUpdate?.();
      }
    } catch (error) {
      console.error("Error deleting gift:", error);
    } finally {
      setLoading(null);
    }
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Foto
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Nome
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Negozio
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Prezzo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Stato
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Azioni
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {gifts.map((gift) => (
              <tr key={gift.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <img
                    src={gift.imageUrl}
                    alt={gift.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {gift.name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {gift.store}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {gift.price ? `€ ${gift.price.toFixed(2)}` : "-"}
                </td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      gift.status === "reserved"
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {gift.status === "reserved" ? "Prenotato" : "Disponibile"}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm flex gap-2">
                  <button
                    onClick={() => setEditingGift(gift)}
                    className="p-2 text-amber-600 hover:bg-amber-50 rounded transition-colors"
                    title="Modifica"
                  >
                    <Edit size={18} />
                  </button>
                  {gift.status === "reserved" && (
                    <button
                      onClick={() => setSelectedGiftId(gift.id)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      title="Visualizza prenotazioni"
                    >
                      <Eye size={18} />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(gift.id)}
                    disabled={loading === gift.id}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
                    title="Elimina"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {gifts.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Nessun regalo al momento
          </div>
        )}
      </div>

      {selectedGiftId && (
        <ReservationDetails
          giftId={selectedGiftId}
          onClose={() => setSelectedGiftId(null)}
          onUpdate={onUpdate}
        />
      )}

      <EditGiftDialog
        gift={editingGift}
        onClose={() => setEditingGift(null)}
        onUpdate={onUpdate}
      />
    </>
  );
}
