'use client';

import { ProductWithCategoryResponse, VariantCart } from "@/src/schemas";
import { FaWhatsapp } from "react-icons/fa";
import { toast } from "sonner";
import CtaButton from "@/components/store/CtaButton";

// Definición estricta de la API del Pixel de TikTok
interface TikTokPixel {
    track: (
        event: 'Contact' | 'AddToCart' | 'ViewContent' | 'CompletePayment' | string,
        payload?: Record<string, unknown>
    ) => void;
    page: () => void;
    load: (pixelId: string) => void;
}

declare global {
    interface Window {
        ttq?: TikTokPixel;
    }
}

interface Props {
    product: ProductWithCategoryResponse;
    variant?: VariantCart;
    disabled?: boolean;
}

export default function ShopNowButton({ product, variant, disabled }: Props) {
    const stock = variant?.stock ?? product.stock ?? 0;

    // Validaciones de estado
    const hasVariants = (product.variants ?? []).length > 0;
    const isSelectionIncomplete = hasVariants && !variant;
    const isVisuallyDisabled = disabled || stock <= 0 || isSelectionIncomplete;

    const handleWhatsAppRedirect = () => {
        // 1. Validaciones previas
        if (isSelectionIncomplete) {
            toast.error("Por favor, selecciona las opciones del producto.");
            return;
        }

        if (stock <= 0) {
            toast.error("Este producto no tiene stock disponible.");
            return;
        }

        const precioFinal = variant?.precio ?? product.precio ?? 0;

        // 2. Disparar evento de TikTok Ads con metadata para mejor optimización del algoritmo
        if (typeof window !== 'undefined' && window.ttq) {
            window.ttq.track('Contact', {
                content_id: variant?._id ?? product._id,
                content_name: product.nombre,
                value: precioFinal,
                currency: 'PEN'
            });
        }

        // 3. Construcción del mensaje
        const detallesVariante = variant?.atributos
            ? Object.entries(variant.atributos)
                .map(([key, val]) => `*${key}:* ${val}`)
                .join("\n")
            : "";

        const mensaje = `Hola S&C Mobile! Me interesa comprar este producto:\n\n*Producto:* ${product.nombre}\n${detallesVariante ? detallesVariante + "\n" : ""}*Precio:* S/ ${precioFinal.toFixed(2)}\n\n¿Podrían confirmarme la disponibilidad para concretar el pedido?`;

        // 4. Generar URL y redireccionar
        const whatsappUrl = `https://wa.me/51972416683?text=${encodeURIComponent(mensaje)}`;

        toast.success("Redirigiendo a WhatsApp...");
        window.open(whatsappUrl, '_blank');
    };

    return (
        stock <= 0 ? (
            <CtaButton variant="outline" disabled>Agotado</CtaButton>
        ) : (
            <CtaButton onClick={handleWhatsAppRedirect} disabled={isVisuallyDisabled} icon={<FaWhatsapp size={18} />}>
                Comprar por WhatsApp
            </CtaButton>
        )
    );
}