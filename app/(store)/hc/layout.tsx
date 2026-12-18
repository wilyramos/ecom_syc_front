import React from "react";
import Sidebarcs from "@/components/home/clientservice/Sidebarcs";
import StoreContainer from "@/components/store/StoreContainer";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Centro de Ayuda | S&C Mobile Perú",
    description:
        "Encuentra soporte, políticas de compra, garantías, devoluciones y ayuda en S&C Mobile. Atención personalizada y respuestas rápidas a tus consultas.",
    keywords: [
        "S&C Mobile Perú",
        "centro de ayuda",
        "soporte",
        "garantías",
        "devoluciones",
        "preguntas frecuentes",
        "contacto",
        "proceso de compra",
        "tienda online Perú",
        "atención al cliente"
    ],
    openGraph: {
        title: "Centro de Ayuda | S&C Mobile Perú",
        description:
            "Soporte y soluciones rápidas para tus compras en S&C Mobile. Revisa garantías, devoluciones, políticas, contacto y más.",
        url: "https://sycmobile.pe/hc",
        siteName: "S&C Mobile Perú",
        type: "website",
        images: [
            {
                url: "https://sycmobile.pe/og-image.jpg", // *Si no tienes imagen aún, puedo generarte una*
                width: 1200,
                height: 630,
                alt: "Centro de Ayuda sycmobile Perú"
            },
        ],
    },
    robots: {
        index: true,
        follow: true,
    },
    authors: [{ name: "S&C Mobile Perú" }],
    creator: "S&C Mobile Perú",
    publisher: "S&C Mobile Perú",
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen">

            <StoreContainer className="flex flex-1 pt-10 pb-20 md:pb-6">
                <Sidebarcs />
                <div className="flex-1 md:pl-4">{children}</div>
            </StoreContainer>

        </div>
    );
}
