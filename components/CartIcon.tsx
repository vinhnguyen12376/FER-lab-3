"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { Badge } from "@/components/ui/badge";

export default function CartIcon() {
  const { totalQty } = useCart();

  return (
    <Link href="/cart" className="relative inline-flex items-center gap-2">
      <span className="text-sm font-semibold">Cart</span>
      <Badge className="h-6 min-w-6 justify-center rounded-full px-2">
        {totalQty}
      </Badge>
    </Link>
  );
}
