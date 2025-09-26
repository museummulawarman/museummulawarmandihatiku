import { prisma } from "@/lib/prisma";
import Link from "next/link";
import type { CollectionItem, Category, Media } from "@prisma/client";

type Item = CollectionItem & { category: Category; images: Media[] };

export default async function KoleksiPage() {
  const items: Item[] = await prisma.collectionItem.findMany({
    include: { category: true, images: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-xl font-semibold mb-4">Katalog Koleksi</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it: Item) => (
          <Link
            key={it.id}
            href={`/koleksi/${it.slug}`}  // <- penting: string template, bukan /.../ (RegExp)
            className="border rounded-xl p-4 block"
          >
            <div className="font-semibold">{it.name}</div>
            <div className="text-sm text-gray-600">{it.category.name}</div>
          </Link>
        ))}
        {items.length === 0 && <p className="text-gray-500">Belum ada data.</p>}
      </div>
    </main>
  );
}
