"use client";

import { useState } from "react";
import type { ProductWithCategoryResponse } from "@/src/schemas";
import { LabelWithTooltip } from "@/components/utils/LabelWithTooltip";
import { Switch } from "@/components/ui/switch";

export default function ProductSwitches({ product }: { product?: ProductWithCategoryResponse }) {
    const [isActive, setIsActive] = useState(product?.isActive ?? true);
    const [esDestacado, setEsDestacado] = useState(product?.esDestacado ?? false);
    const [esNuevo, setEsNuevo] = useState(product?.esNuevo ?? false);

    const switches = [
        {
            id: "isActive",
            label: "Producto activo",
            tooltip: "Si está desactivado, el producto no aparecerá en la tienda para los clientes.",
            checked: isActive,
            onChange: setIsActive,
        },
        {
            id: "esDestacado",
            label: "Producto destacado",
            tooltip: "Aparecerá en las secciones de productos destacados de la página de inicio.",
            checked: esDestacado,
            onChange: setEsDestacado,
        },
        {
            id: "esNuevo",
            label: "Marcar como nuevo",
            tooltip: "Mostrará una etiqueta de 'Nuevo' sobre la imagen del producto.",
            checked: esNuevo,
            onChange: setEsNuevo,
        },
    ];

    return (
        <div className="flex flex-col gap-5">
            {switches.map(({ id, label, tooltip, checked, onChange }) => (
                <div key={id} className="flex items-center justify-between gap-4">
                    <LabelWithTooltip htmlFor={id} label={label} tooltip={tooltip} />
                    <Switch id={id} checked={checked} onCheckedChange={onChange} />
                    <input type="hidden" name={id} value={checked ? "true" : "false"} />
                </div>
            ))}
        </div>
    );
}
