"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader } from "lucide-react";

const giftSchema = z.object({
  name: z.string().min(2, "Il nome deve avere almeno 2 caratteri"),
  description: z.string().min(10, "La descrizione deve avere almeno 10 caratteri"),
  imageUrl: z.string().url("URL immagine non valido"),
  store: z.string().min(2, "Il negozio deve avere almeno 2 caratteri"),
  productUrl: z.string().url("URL prodotto non valido"),
  price: z.coerce.number().optional(),
});

type GiftFormData = z.infer<typeof giftSchema>;

interface GiftFormProps {
  onSuccess?: () => void;
}

export function GiftForm({ onSuccess }: GiftFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<GiftFormData>({
    resolver: zodResolver(giftSchema) as any,
  });

  const onSubmit = async (data: any) => {
    const validatedData = giftSchema.parse(data) as GiftFormData;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/gifts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validatedData),
      });

      if (!response.ok) {
        throw new Error("Errore nella creazione del regalo");
      }

      reset();
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Errore sconosciuto");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-sm p-6 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nome
          </label>
          <input
            {...register("name")}
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-300"
            placeholder="es. Passeggino"
          />
          {errors.name && (
            <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Negozio
          </label>
          <input
            {...register("store")}
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-300"
            placeholder="es. Amazon"
          />
          {errors.store && (
            <p className="text-sm text-red-600 mt-1">{errors.store.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Descrizione
        </label>
        <textarea
          {...register("description")}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-300"
          placeholder="Descrizione del regalo..."
          rows={3}
        />
        {errors.description && (
          <p className="text-sm text-red-600 mt-1">{errors.description.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            URL Immagine
          </label>
          <input
            {...register("imageUrl")}
            type="url"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-300"
            placeholder="https://..."
          />
          {errors.imageUrl && (
            <p className="text-sm text-red-600 mt-1">{errors.imageUrl.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Prezzo (€)
          </label>
          <input
            {...register("price")}
            type="number"
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-300"
            placeholder="es. 99.99"
          />
          {errors.price && (
            <p className="text-sm text-red-600 mt-1">{errors.price.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          URL Prodotto
        </label>
        <input
          {...register("productUrl")}
          type="url"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-300"
          placeholder="https://amazon.it/..."
        />
        {errors.productUrl && (
          <p className="text-sm text-red-600 mt-1">{errors.productUrl.message}</p>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-3 py-2 rounded-lg text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 disabled:opacity-50 text-white font-medium py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        {loading && <Loader size={16} className="animate-spin" />}
        {loading ? "Creazione..." : "Aggiungi Regalo"}
      </button>
    </form>
  );
}
