"use client";

import { useState } from "react";
import { Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
    orderId: string;
}

export default function PrintOrderButton({ orderId }: Props) {
    const [isLoading, setIsLoading] = useState(false);

    // Abre el PDF en una nueva pestaña (ideal para previsualizar e imprimir)
    const handleViewPdf = () => {
        setIsLoading(true);
        window.open(`/api/orders/${orderId}/pdf?action=view`, "_blank");
        setIsLoading(false);
    };

    // Fuerza la descarga del archivo sin abrirlo
    const handleDownloadPdf = () => {
        setIsLoading(true);
        const link = document.createElement("a");
        link.href = `/api/orders/${orderId}/pdf?action=download`;
        link.setAttribute("download", `Orden-${orderId}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.parentNode?.removeChild(link);
        setIsLoading(false);
    };

    return (
        <>
            <Button variant="outline" onClick={handleViewPdf} disabled={isLoading} title="Ver e imprimir PDF">
                <Printer />
                Imprimir
            </Button>
            <Button variant="outline" onClick={handleDownloadPdf} disabled={isLoading} title="Descargar PDF">
                <Download />
                Descargar
            </Button>
        </>
    );
}
