"use client";

import { useState } from "react";
import { Tags } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
    orderId: string;
}

export default function PrintLabelButton({ orderId }: Props) {
    const [isLoading, setIsLoading] = useState(false);

    const handlePrintLabel = () => {
        setIsLoading(true);
        window.open(`/api/orders/${orderId}/label?action=view`, "_blank");
        setIsLoading(false);
    };

    return (
        <Button onClick={handlePrintLabel} disabled={isLoading} title="Imprimir etiqueta de envío">
            <Tags />
            Etiqueta
        </Button>
    );
}
