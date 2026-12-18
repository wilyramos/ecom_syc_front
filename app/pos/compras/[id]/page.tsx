import { getPurchase } from "@/src/services/purchases";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";

type Params = Promise<{ id: string }>;

export default async function PurchasePage({ params }: { params: Params }) {
    const { id } = await params;
    const purchase = await getPurchase(id);

    if (!purchase) {
        return (
            <div className="max-w-3xl mx-auto mt-10 text-center text-gray-500">
                Compra no encontrada
            </div>
        );
    }

    return (

        <main>

            <header className="flex items-center border-b pb-2 border-gray-300">
                <nav aria-label="Volver a compras">
                    <Link
                        href="/pos/compras"
                        className="flex items-center text-gray-600 hover:text-black"
                    >
                        <ChevronLeft className="mr-1" />
                        <span className="text-sm font-medium">Volver</span>
                    </Link>
                </nav>
                <h1 className="text-xl font-bold px-4">Detalles de la Compra</h1>
            </header>


            <div className="max-w-4xl mx-auto py-10 px-6">
                {/* Encabezado comprobante */}
                <div className="border-b pb-4 text-center space-y-1">
                    <h1 className="text-2xl font-bold uppercase tracking-wide">
                        Comprobante de Compra
                    </h1>
                    <p className="text-sm text-gray-500">(Factura / Boleta)</p>
                    <p className="text-sm text-gray-600">
                        N° {purchase.numeroCompra?.toString().padStart(6, "0")}
                    </p>
                    <p className="text-xs text-gray-400">
                        Fecha:{" "}
                        {purchase.createdAt ? formatDate(purchase.createdAt) : "Sin fecha"}

                    </p>
                </div>

                {/* Proveedor */}
                <div className="mt-6">
                    <p className="text-sm text-gray-600">Proveedor:</p>
                    <p className="text-lg font-semibold text-gray-800">
                        {purchase.proveedor}
                    </p>
                </div>

                {/* Tabla de productos */}
                <div className="overflow-x-auto mt-6">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-12">#</TableHead>
                                <TableHead>Producto</TableHead>
                                <TableHead className="text-center">Cantidad</TableHead>
                                <TableHead className="text-center">Costo U.</TableHead>
                                <TableHead className="text-right">Total</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {purchase.items.map((item, i) => (
                                <TableRow key={item.productId?._id ?? i}>
                                    <TableCell>{i + 1}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            {item?.productId?.imagenes?.length ? (
                                                <Image
                                                    src={item.productId!.imagenes![0]}
                                                    alt={item.productId?.nombre || "Sin nombre"}
                                                    width={35}
                                                    height={35}
                                                    className="rounded-md border"
                                                />
                                            ) : (
                                                <Badge variant="outline" className="size-9 justify-center p-0 text-[9px]">N/A</Badge>
                                            )}
                                            <div className="min-w-0">
                                                <p className="font-medium">{item.productId?.nombre}</p>
                                                <p className="text-xs text-muted-foreground">SKU: {item.productId?.sku}</p>
                                                <p className="text-xs text-muted-foreground">Cod: {item.productId?.barcode}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">{item.quantity}</TableCell>
                                    <TableCell className="text-center tabular-nums">S/ {item.priceUnit.toFixed(2)}</TableCell>
                                    <TableCell className="text-right font-semibold tabular-nums">S/ {item.totalPrice?.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                {/* Totales */}
                <div className="flex justify-end mt-6">
                    <div className="text-right">
                        <p className="text-sm text-gray-600">Importe Total</p>
                        <p className="text-2xl font-bold text-gray-800">
                            S/ {purchase.total?.toFixed(2)}
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 border-t pt-4 text-xs text-gray-400 text-center">
                    <p>Este comprobante ha sido generado automáticamente</p>
                </div>
            </div>

        </main>
    );
}