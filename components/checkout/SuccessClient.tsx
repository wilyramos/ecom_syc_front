'use client';

import { useEffect } from 'react';
import CtaLink from "@/components/store/CtaLink";
import { useCartStore } from '@/src/store/cartStore';
import { useCheckoutStore } from '@/src/store/checkoutStore';
import type { TOrderPopulated } from '@/src/schemas';
import { toast } from 'sonner';
import { ArrowLeftCircle, CircleCheck, ClipboardCheck, CreditCard, FileText, ShoppingBag, Truck } from "lucide-react";


export default function SuccessClient({ order }: { order: TOrderPopulated }) {
    const clearCart = useCartStore((state) => state.clearCart);
    const clearCheckout = useCheckoutStore((state) => state.clearCheckout);

    useEffect(() => {
        if (order?.payment?.status === 'approved') {
            clearCart();
            clearCheckout();
            toast.success('¡Pago exitoso! Tu orden ha sido procesada correctamente.');
        }
    }, [order, clearCart, clearCheckout]);

    return (
        <div className="flex items-center justify-center px-4 py-20 bg-[var(--color-bg-primary)]">
            <div className="w-full max-w-lg p-10 text-center bg-[var(--color-bg-tertiary)] rounded-2xl border border-[var(--color-border-subtle)] shadow-sm">
                <CircleCheck className="text-[var(--color-success)] text-7xl mx-auto mb-6" />
                
                <h1 className="text-3xl font-semibold text-[var(--color-text-primary)] mb-2 flex items-center justify-center gap-2">
                    <ShoppingBag className="text-[var(--color-action-primary)]" />
                    Pago aprobado
                </h1>
                
                <p className="text-[var(--color-text-secondary)] text-sm mb-8 tracking-wide">
                    Tu orden está en proceso. Gracias por confiar en nosotros.
                </p>

                {/* Detalles con íconos */}
                <div className="text-left text-sm text-[var(--color-text-primary)] space-y-4 border-t border-[var(--color-border-default)] pt-6">
                    <p className="flex items-center gap-2">
                        <ClipboardCheck className="text-[var(--color-text-tertiary)]" />
                        <span className="text-[var(--color-text-secondary)]">Número de orden:</span>
                        <span className="font-medium">{order._id}</span>
                    </p>
                    <p className="flex items-center gap-2">
                        <CreditCard className="text-[var(--color-text-tertiary)]" />
                        <span className="text-[var(--color-text-secondary)]">Estado del pago:</span>
                        <span className="text-[var(--color-success)] font-medium">
                            {order.payment?.status || "Desconocido"}
                        </span>
                    </p>
                    <p className="flex items-center gap-2">
                        <FileText className="text-[var(--color-text-tertiary)]" />
                        <span className="text-[var(--color-text-secondary)]">Total:</span>
                        <span className="font-medium">S/ {order.totalPrice.toFixed(2)}</span>
                    </p>
                    <p className="flex items-center gap-2">
                        <Truck className="text-[var(--color-text-tertiary)]" />
                        <span className="text-[var(--color-text-secondary)]">Envío:</span>
                        <span className="font-medium">{order.status}</span>
                    </p>
                </div>

                {/* Acciones */}
                <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
                    <CtaLink href="/catalogo" variant="outline" icon={<ArrowLeftCircle className="text-lg" />}>Seguir comprando</CtaLink>
                    <CtaLink href="/profile/orders" icon={<ClipboardCheck className="text-lg" />}>Ver mis pedidos</CtaLink>
                </div>
            </div>
        </div>
    );
}