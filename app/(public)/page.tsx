import Link from "next/link"
export default function Home() {
  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold">Museum Mulawarman</h1>
      <p className="mt-2 text-gray-600">Selamat datang di katalog koleksi.</p>
      <Link className="underline mt-4 inline-block" href="/koleksi">Lihat Koleksi</Link>
    </main>
  )
}
