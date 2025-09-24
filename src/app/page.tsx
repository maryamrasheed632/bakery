import Image from "next/image";
import Link from "next/link";


import { products } from "@/lib/products";
import ProductCard from "@/components/productCard";




export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="flex flex-col md:flex-row items-center gap-8 py-16">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-pink-700 mb-4">Freshly Baked Everyday</h1>
          <p className="text-lg text-gray-600 mb-6">
            Discover the taste of happiness with our bread, cakes, and pastries made with love.
          </p>
          <Link href="/products" className="px-6 py-3 rounded-xl bg-pink-600 text-white hover:bg-pink-700">
            Explore Products
          </Link>
        </div>
        <div className="flex-shrink-0">
          <Image src="/download.jpeg" alt="Bakery" width={400} height={300} className="rounded-xl shadow-lg" />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12">
        <h2 className="text-2xl font-bold mb-6 text-pink-700">Our Bestsellers</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
