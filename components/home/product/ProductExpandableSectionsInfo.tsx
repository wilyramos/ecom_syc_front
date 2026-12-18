"use client";

import Link from "next/link";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { KeyValueTable } from "@/components/ui/key-value-table";
import type { ProductWithCategoryResponse } from "@/src/schemas";

type Props = {
    producto: ProductWithCategoryResponse;
};

export default function ProductExpandableSectionsInfo({ producto }: Props) {
    const descripcionRaw = producto.descripcion ?? "";
    const specsArray = producto.especificaciones ?? [];

    const hasWeight = Boolean(producto.weight);
    const hasDimensions = Boolean(
        producto.dimensions?.length || producto.dimensions?.width || producto.dimensions?.height
    );
    const hasPhysicalData = hasWeight || hasDimensions;

    const hasDescripcion = descripcionRaw.trim().length > 0;
    const hasSpecs = specsArray.length > 0 || hasPhysicalData;

    // Si ninguna sección tiene contenido, no renderizamos nada
    if (!hasDescripcion && !hasSpecs) return null;

    return (
        <Accordion type="multiple" className="w-full border-t">
            {hasDescripcion && (
                <AccordionItem value="descripcion">
                    <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline">Descripción</AccordionTrigger>
                    <AccordionContent className="pt-2 pb-8">
                        <div
                            className="prose prose-sm max-w-none text-sm leading-relaxed text-muted-foreground md:text-base prose-headings:text-foreground prose-strong:text-foreground"
                            dangerouslySetInnerHTML={{ __html: descripcionRaw }}
                        />
                    </AccordionContent>
                </AccordionItem>
            )}

            {hasSpecs && (
                <AccordionItem value="especificaciones">
                    <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline">Especificaciones</AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-6 pt-2 pb-8">
                        {specsArray.length > 0 && (
                            <KeyValueTable
                                title="Especificaciones técnicas"
                                rows={specsArray.map((spec) => ({ label: spec.key, value: spec.value }))}
                            />
                        )}

                        {hasPhysicalData && (
                            <KeyValueTable
                                title="Dimensiones y peso"
                                rows={hasWeight ? [{ label: "Peso", value: `${producto.weight} kg` }] : []}
                            />
                        )}
                    </AccordionContent>
                </AccordionItem>
            )}

            <AccordionItem value="envios">
                <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline">Entrega y devoluciones</AccordionTrigger>
                <AccordionContent className="pt-2 pb-8">
                    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
                        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                            {hasWeight && (
                                <p>
                                    Peso estimado del paquete: <span className="font-semibold text-foreground">{producto.weight} kg</span>
                                </p>
                            )}
                            <p className="leading-relaxed">
                                Ofrecemos despachos coordinados rápidos en Cañete y envíos protegidos a nivel nacional.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 rounded-2xl border bg-muted/40 p-5">
                            <h4 className="text-sm font-bold">Cambios sin complicaciones</h4>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                Cuentas con un periodo de <span className="font-bold text-foreground">7 días</span> para gestionar cambios por fallas de origen.
                            </p>
                            <Link href="/hc/garantias-y-devoluciones" className="text-sm font-semibold underline-offset-4 hover:underline">
                                Ver políticas de garantía
                            </Link>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>

            <AccordionItem value="garantia">
                <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline">Garantía oficial</AccordionTrigger>
                <AccordionContent className="pt-2 pb-8">
                    <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                        Todos los equipos y dispositivos distribuidos por S&amp;C Mobile son{" "}
                        <span className="font-semibold text-foreground">100% originales</span> con procedencia de marca oficial. Este producto cuenta con cobertura extendida de{" "}
                        <span className="font-semibold text-foreground">12 meses</span> contra defectos técnicos estructurales de fábrica.
                    </p>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}
