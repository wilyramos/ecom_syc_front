"use client";
import { useMemo, useState } from "react";
import { LayoutGrid, Info } from "lucide-react";

// Types
import type { ProductWithCategoryResponse } from "@/src/schemas";
import type { CategoryListResponse } from "@/src/schemas/category.schema";
import type { TBrand } from "@/src/schemas/brands";
import type { ProductLine } from "@/src/schemas/line.schema";

// UI Components
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LabelWithTooltip } from "@/components/utils/LabelWithTooltip";

// Form sections
import ClientCategoryAttributes from "./ClientCategoryAttributes";
import ProductSwitches from "./ProductSwitches";
import SpecificationsSection from "./SpecificationsSection";
import ProductDescriptionEditor from "./ProductDescriptionEditor";
import BrandCombobox from "./BrandCombobox";
import ProductVariantsForm from "./ProductVariantsForm";
import { MediaManager, type MediaItem } from "@/components/media";
import { uploadProductImages } from "./product-media-uploader";
import ComplementaryProductsSection from "./ComplementaryProductsSection";
import SEOProduct from "./SEOproduct";

export default function ProductForm({
    product,
    categorias,
    brands,
    lines,
}: {
    product?: ProductWithCategoryResponse;
    categorias: CategoryListResponse;
    brands: TBrand[];
    lines: ProductLine[];
}) {
    const initialBrandId = typeof product?.brand === "object" ? product?.brand?._id : product?.brand;
    const initialLineId = typeof product?.line === "object" ? product?.line?._id : product?.line;

    const [selectedCategoryId, setSelectedCategoryId] = useState<string | undefined>(product?.categoria?._id);
    const [selectedBrandId, setSelectedBrandId] = useState<string | undefined>(initialBrandId);

    // Fuente única de las imágenes del producto (el módulo de medios las controla)
    const [mediaItems, setMediaItems] = useState<MediaItem[]>(() =>
        Array.from(new Set(product?.imagenes || [])).map((url) => ({ id: url, url, status: "ready" as const }))
    );

    // URLs listas: se usan en variantes y en la biblioteca
    const masterImages = useMemo(
        () => mediaItems.filter((item) => item.status === "ready").map((item) => item.url),
        [mediaItems]
    );

    // Añade imágenes ya existentes (p. ej. subidas desde variantes) sin duplicarlas
    const handleAddImagesToPool = (newImages: string[]) => {
        setMediaItems((prev) => {
            const known = new Set(prev.map((item) => item.url));
            const additions = newImages
                .filter((url) => !known.has(url))
                .map((url) => ({ id: url, url, status: "ready" as const }));
            return [...prev, ...additions];
        });
    };

    const filteredLines = lines.filter((line) => {
        if (!selectedBrandId) return false;
        const lineBrandId = typeof line.brand === "object" ? line.brand._id : line.brand;
        return lineBrandId === selectedBrandId;
    });

    const currentCategory = categorias.find((c) => c._id === selectedCategoryId);
    const dynamicCategoryAttributes = currentCategory?.attributes || [];

    return (
        <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-4">
            {/* Columna principal */}
            <div className="flex flex-col gap-6 lg:col-span-3">
                {/* 1. Información general */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Info className="size-4" />
                            Información general
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <LabelWithTooltip htmlFor="nombre" label="Nombre del producto" required tooltip="El nombre del producto que se mostrará en la tienda." />
                            <Input id="nombre" name="nombre" defaultValue={product?.nombre} />
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div className="flex flex-col gap-1.5">
                                <LabelWithTooltip htmlFor="brand" label="Marca" required tooltip="La marca a la que pertenece el producto." />
                                <BrandCombobox brands={brands} value={selectedBrandId} onChange={(val) => setSelectedBrandId(val)} />
                                <input type="hidden" name="brand" value={selectedBrandId || ""} />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <LabelWithTooltip htmlFor="line" label="Línea / familia" tooltip="La línea o familia a la que pertenece el producto." />
                                <Select key={selectedBrandId} name="line" defaultValue={initialLineId}>
                                    <SelectTrigger disabled={!selectedBrandId || filteredLines.length === 0} className="w-full">
                                        <SelectValue placeholder={!selectedBrandId ? "Selecciona marca" : "Selecciona línea"} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {filteredLines.map((line) => (
                                            <SelectItem key={line._id} value={line._id}>
                                                {line.nombre}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <ClientCategoryAttributes
                            categorias={categorias}
                            initialCategoryId={product?.categoria?._id}
                            currentAttributes={product?.atributos}
                            onCategoryChange={setSelectedCategoryId}
                        />
                    </CardContent>
                </Card>

                {/* 2. Galería multimedia */}
                <Card>
                    <CardContent>
                        <MediaManager
                            name="imagenes"
                            value={mediaItems}
                            onChange={setMediaItems}
                            uploader={uploadProductImages}
                            library={masterImages.map((url) => ({ url }))}
                            constraints={{ maxFiles: 15 }}
                            label="Galería multimedia"
                            hint="La primera imagen es la principal. Arrastra para cambiar el orden."
                        />
                    </CardContent>
                </Card>

                {/* 3. Precios, inventario e identificación */}
                <Card>
                    <CardHeader>
                        <CardTitle>Precios e inventario</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-6">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            <div className="flex flex-col gap-1.5">
                                <LabelWithTooltip htmlFor="precio" label="Precio de venta" tooltip="El precio de venta del producto." />
                                <Input type="number" id="precio" name="precio" defaultValue={product?.precio} />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <LabelWithTooltip htmlFor="precioComparativo" label="Precio regular (tachado)" tooltip="El precio regular del producto antes de la oferta." />
                                <Input type="number" id="precioComparativo" name="precioComparativo" defaultValue={product?.precioComparativo} />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <LabelWithTooltip htmlFor="costo" label="Costo unitario" tooltip="El costo unitario del producto." />
                                <Input type="number" id="costo" name="costo" defaultValue={product?.costo} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 border-t pt-6 md:grid-cols-4">
                            <div className="flex flex-col gap-1.5">
                                <LabelWithTooltip htmlFor="stock" label="Stock global" tooltip="La cantidad disponible del producto en inventario." />
                                <Input type="number" id="stock" name="stock" defaultValue={product?.stock} />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <LabelWithTooltip htmlFor="sku" label="SKU" tooltip="El código de identificación único del producto." />
                                <Input id="sku" name="sku" defaultValue={product?.sku} placeholder="Ejem: IPH-15-TI" className="font-mono" />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <LabelWithTooltip htmlFor="barcode" label="Código de barras" tooltip="El código de barras del producto." />
                                <Input id="barcode" name="barcode" defaultValue={product?.barcode} />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <LabelWithTooltip htmlFor="diasEnvio" label="Días de despacho" tooltip="El número de días que toma el envío del producto." />
                                <Input type="number" id="diasEnvio" name="diasEnvio" defaultValue={product?.diasEnvio ?? 1} />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* 4. Variantes */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <LayoutGrid className="size-4" />
                            Variantes del producto
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ProductVariantsForm
                            product={product}
                            categoryAttributes={dynamicCategoryAttributes}
                            globalImagesPool={masterImages}
                            onUploadToPool={handleAddImagesToPool}
                        />
                    </CardContent>
                </Card>

                {/* 5. Descripción */}
                <Card>
                    <CardHeader>
                        <CardTitle>Descripción detallada</CardTitle>
                        <p className="text-sm text-muted-foreground">Descripción con formato para la ficha del producto.</p>
                    </CardHeader>
                    <CardContent>
                        <ProductDescriptionEditor initialHTML={product?.descripcion || ""} />
                    </CardContent>
                </Card>

                {/* 6. Detalles técnicos y relacionados */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <SpecificationsSection initial={product?.especificaciones} />
                    <ComplementaryProductsSection initialItems={product?.complementarios || []} />
                </div>
            </div>

            <aside className="flex flex-col gap-6">
                <div className="sticky top-6 flex flex-col gap-6">
                    <Card>
                        <CardContent>
                            <ProductSwitches product={product} />
                        </CardContent>
                    </Card>
                    <SEOProduct product={product} />
                </div>
            </aside>
        </div>
    );
}
