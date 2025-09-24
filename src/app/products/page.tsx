import ProductCard from "@/components/productCard";
import { products } from "../../lib/products";


export default function ProductsPage() {
  return (
    <div className="py-12">
      <h1 className="text-2xl font-bold text-pink-700 mb-6">Our Products</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
