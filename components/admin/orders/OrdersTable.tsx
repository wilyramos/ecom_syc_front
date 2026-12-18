"use client";

import Link from "next/link";
import { Eye } from "lucide-react";
import type { TOrder } from "@/src/schemas";
import { formatDate } from "@/lib/utils";
import OrderStatusBadge from "@/components/ui/OrderStatusBadge";
import PaymentStatusBadge from "@/components/ui/PaymentStatusBadge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

interface OrdersTableProps {
    orders: TOrder[];
}

export default function OrdersTable({ orders }: OrdersTableProps) {
    if (!orders || orders.length === 0) {
        return (
            <Empty>
                <EmptyHeader>
                    <EmptyTitle>No hay pedidos disponibles</EmptyTitle>
                    <EmptyDescription>Cuando se registren pedidos aparecerán aquí.</EmptyDescription>
                </EmptyHeader>
            </Empty>
        );
    }

    return (
        <div className="rounded-md border overflow-x-auto">
            <Table className="min-w-[850px]">
                <TableHeader>
                    <TableRow>
                        <TableHead>Pedido</TableHead>
                        <TableHead>Fecha</TableHead>
                        <TableHead>Pago</TableHead>
                        <TableHead>Envío</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="w-[80px] text-right">Opciones</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {orders.map((order) => (
                        <TableRow key={order._id}>
                            <TableCell className="font-medium">
                                <Link href={`/admin/orders/${order._id}`} className="underline-offset-4 hover:underline">
                                    {order.orderNumber || order._id.slice(0, 8)}
                                </Link>
                            </TableCell>

                            <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(order.createdAt)}</TableCell>

                            <TableCell>
                                <div className="flex flex-col items-start gap-1.5">
                                    <span className="font-semibold">S/. {order.totalPrice.toFixed(2)}</span>
                                    <PaymentStatusBadge status={order.payment.status} />
                                </div>
                            </TableCell>

                            <TableCell className="max-w-[240px] truncate text-muted-foreground">
                                {order.shippingAddress?.direccion && (
                                    <>
                                        {order.shippingAddress.direccion}
                                        <span className="block text-xs">{order.shippingAddress.distrito}</span>
                                    </>
                                )}
                            </TableCell>

                            <TableCell>
                                <OrderStatusBadge status={order.status} />
                            </TableCell>

                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon-sm" asChild aria-label="Ver pedido">
                                    <Link href={`/admin/orders/${order._id}`}>
                                        <Eye />
                                    </Link>
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
