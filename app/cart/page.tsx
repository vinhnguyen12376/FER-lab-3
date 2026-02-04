"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  const { items, totalPrice, setQty, removeItem, clearCart } = useCart();

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Giỏ hàng</h1>
        <Link href="/" className="text-sm underline">
          Quay lại mua hàng
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border p-8 text-center">
          <p className="text-lg font-semibold">Giỏ hàng trống</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((it) => (
            <div key={it.id} className="flex items-center justify-between rounded-xl border p-4">
              <div>
                <p className="font-semibold">{it.name}</p>
                <p className="text-sm text-slate-600">
                  {it.price.toLocaleString("vi-VN")} VND
                </p>
                <p className="mt-1 text-sm font-semibold">
                  Subtotal: {(it.price * it.quantity).toLocaleString("vi-VN")} VND
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={() => setQty(it.id, it.quantity - 1)}>-</Button>
                <span className="w-8 text-center font-semibold">{it.quantity}</span>
                <Button variant="outline" onClick={() => setQty(it.id, it.quantity + 1)}>+</Button>
                <Button variant="destructive" onClick={() => removeItem(it.id)}>
                  Xóa
                </Button>
              </div>
            </div>
          ))}

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={clearCart}>Clear cart</Button>
            <div className="rounded-xl border p-4 min-w-[260px]">
              <p className="font-semibold">Tổng tiền</p>
              <p className="text-xl font-bold text-blue-600 mt-2">
                {totalPrice.toLocaleString("vi-VN")} VND
              </p>
              <Button className="w-full mt-4">Checkout</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
