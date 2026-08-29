"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GiftCard } from "@/components/GiftCard";
import { Gift } from "@prisma/client";
import { Heart, Baby } from "lucide-react";

export default function Home() {
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGifts();
  }, []);

  const fetchGifts = async () => {
    try {
      const response = await fetch("/api/gifts");
      const data = await response.json();
      setGifts(data.gifts);
    } catch (error) {
      console.error("Error fetching gifts:", error);
    } finally {
      setLoading(false);
    }
  };

  const totalGifts = gifts.length;
  const reservedGifts = gifts.filter((g) => g.status === "reserved").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50">
      {/* Header */}
      <motion.div
        className="text-center py-12 px-4 sm:py-16"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-6">
          <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full bg-gradient-to-br from-rose-200 to-pink-300 border-4 border-white shadow-lg flex items-center justify-center">
            <Baby className="w-12 h-12 sm:w-16 sm:h-16 text-white" strokeWidth={1.5} />
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2">
          Benvenuti!
        </h1>

        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Grazie per voler condividere con noi questo momento speciale{" "}
          <Heart className="inline text-rose-400" size={24} />
        </p>

        {/* Progress Bar */}
        {totalGifts > 0 && (
          <div className="max-w-md mx-auto mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">
                {reservedGifts} di {totalGifts} regali prenotati
              </span>
              <span className="text-sm font-medium text-gray-600">
                {Math.round((reservedGifts / totalGifts) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-rose-400 to-pink-400 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(reservedGifts / totalGifts) * 100}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>
        )}
      </motion.div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-200 rounded-lg h-96 animate-pulse"
              />
            ))}
          </div>
        ) : gifts.length === 0 ? (
          <div className="text-center py-16">
            <Heart size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg">
              Non ci sono regali al momento
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gifts.map((gift) => (
              <GiftCard
                key={gift.id}
                gift={gift}
                onReservationSuccess={fetchGifts}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600">
          <p>Con amore, dalla famiglia</p>
        </div>
      </footer>
    </div>
  );
}
