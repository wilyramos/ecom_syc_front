"use client";

import Link from "next/link";
import Image from "next/image";
import ProductMenuAction from "./ProductMenuActionts";
import type { TApiProduct } from "@/src/schemas";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

interface ProductsTableProps {
    products: TApiProduct[];
}

function stockVariant(stock: number | undefined) {
    if (stock === undefined) return "outline" as const;
    if (stock === 0) return "destructive" as const;
    if (stock <= 5) return "secondary" as const;
    return "default" as const;
}

export default function ProductsTable({ products }: ProductsTableProps) {
    if (!products || products.length === 0) {
        return (
            <Empty>
                <EmptyHeader>
                    <EmptyTitle>No se encontraron productos</EmptyTitle>
                    <EmptyDescription>Ajusta los filtros o crea un producto nuevo.</EmptyDescription>
                </EmptyHeader>
            </Empty>
        );
    }

    return (
        <div className="rounded-md border overflow-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead className="hidden sm:table-cell">SKU</TableHead>
                        <TableHead>Precio</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead className="hidden md:table-cell">Marca</TableHead>
                        <TableHead className="hidden lg:table-cell">Categoría</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="w-[56px] text-right">
                            <span className="sr-only">Acciones</span>
                        </TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {products.map((product) => (
                        <TableRow key={product._id}>
                            <TableCell>
                                <Link href={`/admin/products/${product._id}`} className="flex items-center gap-3 hover:underline">
                                    {product.imagenes?.[0] ? (
                                        <Image
                                            src={product.imagenes[0]}
                                            alt={product.nombre}
                                            width={36}
                                            height={36}
                                            className="size-9 rounded-md border object-contain"
                                            quality={20}
                                            unoptimized
                                        />
                                    ) : (
                                        <Badge variant="outline" className="size-9 justify-center p-0 text-[9px]">
                                            N/A
                                        </Badge>
                                    )}
                                    <span className="line-clamp-2 font-medium">{product.nombre}</span>
                                </Link>
                            </TableCell>

                            <TableCell className="hidden sm:table-cell">
                                <code className="text-xs text-muted-foreground">{product.sku || "—"}</code>
                            </TableCell>

                            <TableCell className="tabular-nums">S/ {product.precio?.toFixed(2)}</TableCell>

                            <TableCell>
                                <Badge variant={stockVariant(product.stock)}>{product.stock !== undefined ? product.stock : "—"}</Badge>
                            </TableCell>

                            <TableCell className="hidden md:table-cell max-w-[110px] truncate text-muted-foreground">
                                {product.brand?.nombre || "—"}
                            </TableCell>

                            <TableCell className="hidden lg:table-cell max-w-[120px] truncate text-muted-foreground">—</TableCell>

                            <TableCell>
                                <Badge variant={product.isActive ? "default" : "destructive"}>
                                    {product.isActive ? "Activo" : "Inactivo"}
                                </Badge>
                            </TableCell>

                            <TableCell className="text-right">
                                <ProductMenuAction productId={product._id} productSlug={product.slug} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
