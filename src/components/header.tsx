import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="font-bold text-xl text-pink-700">SweetBakery</h1>
        <nav className="flex gap-6 text-gray-700">
          <Link href="/" className="hover:text-pink-600">Home</Link>
          <Link href="/about" className="hover:text-pink-600">About</Link>
          <Link href="/products" className="hover:text-pink-600">Products</Link>
          <Link href="/contact" className="hover:text-pink-600">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
