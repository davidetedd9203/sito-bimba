"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Gift, Reservation } from "@prisma/client";
import { LogOut, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { GiftForm } from "./GiftForm";
import { GiftTable } from "./GiftTable";

export function AdminPageContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/admin/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetchGifts();
    }
  }, [status]);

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

  if (status === "loading") {
    return <div>Caricamento...</div>;
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Admin</h1>
          <button
            onClick={() => signOut({ redirect: true })}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            Esci
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Add Gift Button */}
        <div className="mb-8">
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <Plus size={20} />
            Aggiungi Regalo
          </button>
        </div>

        {/* Gift Form */}
        {showForm && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <GiftForm
              onSuccess={() => {
                setShowForm(false);
                fetchGifts();
              }}
            />
          </motion.div>
        )}

        {/* Gifts Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <GiftTable gifts={gifts} onUpdate={fetchGifts} />
        </div>
      </main>
    </div>
  );
}
