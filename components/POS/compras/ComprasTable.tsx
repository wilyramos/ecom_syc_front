"use client";

import Link from "next/link";
import { format } from "date-fns";
import type { TPurchase } from "@/src/schemas";
import ComprasFilters from "./ComprasFilters";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

export default function ComprasTable({ purchases = [] }: { purchases?: TPurchase[] }) {
    return (
        <div className="flex flex-col gap-4">
            <ComprasFilters />

            {purchases.length === 0 ? (
                <Empty>
                    <EmptyHeader>
                        <EmptyTitle>No se encontraron compras</EmptyTitle>
                        <EmptyDescription>Prueba con otros filtros o registra una compra nueva.</EmptyDescription>
                    </EmptyHeader>
                </Empty>
            ) : (
                <div className="overflow-x-auto rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>N° compra</TableHead>
                                <TableHead>Proveedor</TableHead>
                                <TableHead>Fecha</TableHead>
                                <TableHead className="text-right">Total</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {purchases.map((purchase, idx) => (
                                <TableRow key={purchase.numeroCompra ?? idx}>
                                    <TableCell className="font-medium">
                                        <Link href={`/pos/compras/${purchase._id}`} className="underline-offset-4 hover:underline">
                                            {purchase.numeroCompra}
                                        </Link>
                                    </TableCell>
                                    <TableCell>{purchase.proveedor}</TableCell>
                                    <TableCell className="whitespace-nowrap text-muted-foreground">
                                        {purchase.createdAt ? format(new Date(purchase.createdAt), "dd/MM/yyyy") : "—"}
                                    </TableCell>
                                    <TableCell className="text-right font-semibold tabular-nums">
                                        {purchase.total ? `S/ ${purchase.total.toFixed(2)}` : "—"}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </div>
    );
}
