"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/src/store/cartStore";
import { toast } from "sonner";
import AddToCartCta, { type AddToCartState } from "@/components/store/AddToCartCta";
import type { TApiProduct } from "@/src/schemas";

interface Props {
    product: TApiProduct;
}

export default function AddToCartButton({ product }: Props) {
    const [isAdding, setIsAdding] = useState(false);
    const addToCart = useCartStore((state) => state.addToCart);
    const setCartOpen = useCartStore((state) => state.setCartOpen);
    const router = useRouter();

    const stock = product.stock ?? 0;
    const isOutOfStock = stock <= 0;
    const hasVariants = Boolean(product.variants && product.variants.length > 0);

    const state: AddToCartState = isAdding
        ? "loading"
        : isOutOfStock
            ? "out"
            : hasVariants
                ? "variants"
                : "ready";

    const handleClick = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (isOutOfStock) {
            toast.error("Producto agotado");
            return;
        }

        if (hasVariants) {
            toast.info("Por favor, selecciona las opciones antes de añadir.");
            router.push(`/productos/${product.slug}`);
            return;
        }

        setIsAdding(true);
        addToCart(product as TApiProduct);

        await new Promise((resolve) => setTimeout(resolve, 600));

        toast.success("Añadido al carrito");
        setIsAdding(false);
        setCartOpen(true);
    };

    return <AddToCartCta state={state} onClick={handleClick} compact />;
}
