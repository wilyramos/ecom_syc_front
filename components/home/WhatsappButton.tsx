"use client";

import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";

// Burbuja flotante de WhatsApp: mismo botón primario de la tienda, en forma de icono.
export default function WhatsappButton() {
    return (
        <div className="fixed bottom-6 right-6 z-50 group">
            <Button asChild variant="primary" size="icon" className="size-14 rounded-full shadow-lg transition-transform duration-300 hover:-translate-y-0.5">
                <Link
                    href="https://wa.me/51972416683?text=Hola%20S%26C%20Mobile%2C%20estoy%20viendo%20su%20tienda%20web%20y%20deseo%20hacer%20una%20consulta"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat en WhatsApp"
                >
                    <FaWhatsapp className="size-6 transition-transform duration-300 group-hover:scale-105" />
                </Link>
            </Button>
        </div>
    );
}
