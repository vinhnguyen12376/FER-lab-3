import Link from "next/link";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import CartIcon from "@/components/CartIcon";





export default function Home() {
  return (
    <main>
      <header className="flex justify-between items-center p-4 border-b">
        <h1 className="text-xl font-bold">My Shop</h1>

        <div className="flex gap-2">
          <CartIcon />
          <Link href="/login">
            <Button>Login</Button>
          </Link>
          <Link href="/register">
            <Button variant="outline">Register</Button>
          </Link>
        </div>
      </header>

      <section className="p-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>
    </main>
  );
}
