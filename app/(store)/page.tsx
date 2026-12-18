import { Metadata } from "next";
import ProductosDestacados from "@/components/home/ProductosDestacados";
import CategoriasDestacadasWrapper from "@/components/home/CategoriasDestacadasWrapper";
import CarruselPrincipal from "@/components/home/CarruselPrincipal";
import ColleccionesSection from "@/components/home/Colleccionessection";
import ProductosNuevos from "@/components/home/ProductosNuevos";
import VideosSection from "@/components/home/VideosSection";

export const metadata: Metadata = {
    title: "S&C Mobile | Venta de iPhones y Tecnología en Cañete",
    description: "Tienda líder en Cañete para la compra de iPhones, accesorios y repuestos originales. Tecnología con garantía, envío rápido y atención personalizada.",
    alternates: {
        canonical: "https://sycmobile.pe",
    },
    openGraph: {
        title: "S&C Mobile | Tecnología y iPhones en Cañete",
        description: "Tu tienda de confianza para comprar iPhones, accesorios y gadgets con garantía y envío rápido en Perú.",
        url: "https://sycmobile.pe",
        siteName: "S&C Mobile",
        type: "website",
        images: [{ url: "https://sycmobile.pe/favicon.ico", width: 1200, height: 630, alt: "S&C Mobile" }],
    },
};

// Cada bloque (StoreSection) gestiona su propio contenedor y espaciado,
// así la página se mantiene homogénea y no depende de márgenes externos.
export default function HomePage() {
    return (
        <div className="flex flex-col bg-[var(--color-bg-primary)]">
            <section className="w-full">
                <CarruselPrincipal />
            </section>

                        <CategoriasDestacadasWrapper />
            <VideosSection />
            <ProductosNuevos />
            <ColleccionesSection />
            <ProductosDestacados />
        </div>
    );
}
