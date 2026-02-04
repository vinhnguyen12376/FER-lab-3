"use client";

import Image from "next/image";
import { useState } from "react";
import { Product } from "@/lib/products";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

export default function ProductCard({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  return (
    <Card className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="p-4">
        <div className="relative h-56 w-full overflow-hidden rounded-xl bg-slate-100">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
      </div>

      <CardContent className="px-6 pb-4">
        <h3 className="text-xl font-extrabold text-slate-900">{product.name}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{product.description}</p>
        <p className="mt-5 text-xl font-extrabold text-blue-600">
          {product.price.toLocaleString("vi-VN")} VND
        </p>

        <div className="mt-4 flex items-center gap-3">
          <Button variant="outline" className="h-10 w-10 rounded-xl" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            -
          </Button>
          <div className="min-w-10 text-center text-lg font-bold">{qty}</div>
          <Button variant="outline" className="h-10 w-10 rounded-xl" onClick={() => setQty((q) => q + 1)}>
            +
          </Button>
        </div>
      </CardContent>

      <CardFooter className="px-6 pb-6">
        <Button className="w-full rounded-xl" onClick={() => addToCart(product, qty)}>
          Thêm vào giỏ
        </Button>
      </CardFooter>
    </Card>
  );
}
