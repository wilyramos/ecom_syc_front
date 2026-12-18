"use client";

import { Label } from "@/components/ui/label";
// File: components/cart/ResumenCarrito.tsx
import { useCartStore } from "@/src/store/cartStore";
import ItemCarrito from "./ItemCarrito";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import PageHeader from "../store/PageHeader";
import EmptyState from "../store/EmptyState";
import { ShoppingCart } from "lucide-react";

export default function ResumenCarrito() {
    const { cart } = useCartStore();
    const total = cart.reduce((acc, item) => acc + item.subtotal, 0);
    const totalUnidades = cart.reduce((acc, item) => acc + item.cantidad, 0);
    const router = useRouter();

    if (cart.length === 0) {
        return (
            <EmptyState
                icon={<ShoppingCart size={22} />}
                title="Tu carrito está vacío"
                description="Explora el catálogo y agrega los productos que te interesen."
                action={
                    <Button onClick={() => router.push("/catalogo")} variant="primary" className="rounded-full px-6">
                        Seguir comprando
                    </Button>
                }
            />
        );
    }

    return (
        <div className="flex flex-col">
            <PageHeader
                title="Resumen del carrito"
                meta={`${totalUnidades} ${totalUnidades === 1 ? "producto" : "productos"} en tu carrito`}
                className="pb-6 md:pb-8"
            />

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6">

                {/* LISTA DE PRODUCTOS */}
                <div className="md:col-span-2 bg-[var(--color-bg-primary)] rounded-xl p-2 md:p-4 border border-[var(--color-border-subtle)]">
                    <ul className="divide-y divide-[var(--color-border-subtle)]">
                        {cart.map((item) => (
                            <ItemCarrito
                                key={`${item._id}-${item.variant?._id ?? "base"}`}
                                item={item}
                            />
                        ))}
                    </ul>
                </div>

                {/* RESUMEN DE ORDEN */}
                <div className="bg-[var(--color-bg-primary)] rounded-xl px-4 py-2 md:p-6 flex flex-col gap-4 md:gap-5 border border-[var(--color-border-subtle)] sticky top-4 h-fit">
                    <ul className="text-xs md:text-sm text-[var(--color-text-secondary)] space-y-2 md:space-y-3">
                        <li className="flex justify-between">
                            <span>Subtotal</span>
                            <span className="font-medium text-[var(--color-text-primary)]">
                                S/ {total.toFixed(2)}
                            </span>
                        </li>
                        <li>
                            <div className="flex justify-between items-center">
                                <span>Tarifa de envío</span>
                                <span className="text-[10px] md:text-xs font-bold uppercase text-[var(--color-accent-warm)] bg-[var(--color-action-primary-light)] rounded-2xl px-2 py-1">
                                    Gratis
                                </span>
                            </div>
                        </li>
                        <li className="flex justify-between border-t border-[var(--color-border-subtle)] pt-2 md:pt-3 text-base md:text-lg font-semibold">
                            <span className="text-[var(--color-text-primary)]">Total</span>
                            <span className="text-[var(--color-text-primary)]">S/ {total.toFixed(2)}</span>
                        </li>
                    </ul>

                    {/* CUPÓN */}
                    <div className="pt-1 md:pt-2">
                        <Label className="text-xs md:text-sm text-[var(--color-text-secondary)] mb-1 block">
                            ¿Tienes un cupón?
                        </Label>
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                placeholder="Ingresa tu cupón"
                                disabled
                                className="flex-1 border border-[var(--color-border-default)] bg-[var(--color-bg-secondary)] rounded-lg px-3 py-2 text-xs text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none opacity-70"
                            />
                            <Button variant="outline" size="sm" className="text-xs text-[var(--color-text-secondary)] border border-[var(--color-border-default)] px-3 py-2 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-surface-hover)] transition-colors">
                                Aplicar
                            </Button>
                        </div>
                    </div>

                    <p className="text-[10px] md:text-xs text-[var(--color-text-tertiary)]">
                        Verifica tus productos antes de continuar.
                    </p>

                    <Button onClick={() => router.push("/checkout/profile")} variant="primary">
                        Finalizar Compra
                    </Button>
                </div>
            </div>
        </div>
    );
}