import type { ProductsAPIResponse } from "@/src/schemas";
import Link from "next/link";
import Image from "next/image";
import { Star, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

export default function ProductsTablePOS({ products }: { products?: ProductsAPIResponse | null }) {
    if (!products || products.products.length === 0) {
        return (
            <Empty>
                <EmptyHeader>
                    <EmptyTitle>No se encontraron productos</EmptyTitle>
                    <EmptyDescription>Ajusta la búsqueda o los filtros.</EmptyDescription>
                </EmptyHeader>
            </Empty>
        );
    }

    return (
        <div className="overflow-x-auto rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead className="hidden md:table-cell">SKU</TableHead>
                        <TableHead>Precio</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead className="hidden text-center md:table-cell">Activo</TableHead>
                        <TableHead className="text-center">Nuevo</TableHead>
                        <TableHead className="hidden text-center md:table-cell">Destacado</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {products.products.map((product) => (
                        <TableRow key={product._id}>
                            <TableCell>
                                <Link href={`/pos/productos/${product._id}`} className="flex items-center gap-3 hover:underline">
                                    <Image
                                        src={product.imagenes?.[0] || "/logo.png"}
                                        alt={product.nombre}
                                        width={40}
                                        height={40}
                                        className="size-10 rounded-md border object-cover"
                                    />
                                    <div className="min-w-0">
                                        <p className="max-w-xs truncate font-medium">{product.nombre}</p>
                                        <p className="text-xs text-muted-foreground">ID: {product._id.slice(-6)}</p>
                                    </div>
                                </Link>
                            </TableCell>

                            <TableCell className="hidden uppercase text-muted-foreground md:table-cell">{product.sku}</TableCell>

                            <TableCell className="tabular-nums">S/ {product.precio?.toFixed(2)}</TableCell>

                            <TableCell>
                                <Badge variant={(product.stock ?? 0) > 0 ? "default" : "destructive"}>{product.stock ?? 0}</Badge>
                            </TableCell>

                            <TableCell className="hidden text-center md:table-cell">
                                <Badge variant={product.isActive ? "default" : "destructive"}>{product.isActive ? "Activo" : "Inactivo"}</Badge>
                            </TableCell>

                            <TableCell className="text-center">
                                {product.esNuevo ? <Badge variant="secondary">Nuevo</Badge> : <span className="text-muted-foreground">—</span>}
                            </TableCell>

                            <TableCell className="hidden text-center md:table-cell">
                                {product.esDestacado ? (
                                    <Star className="mx-auto size-4 fill-current" aria-label="Destacado" />
                                ) : (
                                    <X className="mx-auto size-4 text-muted-foreground" aria-label="No destacado" />
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
