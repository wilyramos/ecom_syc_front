import { getOrder } from "@/src/services/orders";
import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/utils";
import { Archive } from "lucide-react";
import AdminPageWrapper from "@/components/admin/AdminPageWrapper";
import OrderStatusBadge from "@/components/ui/OrderStatusBadge";
import PaymentStatusBadge from "@/components/ui/PaymentStatusBadge";
import OrderActions from "@/components/admin/orders/OrderActions";
import PrintOrderButton from "@/components/admin/orders/PrintOrderButton";
import PrintLabelButton from "@/components/admin/orders/PrintLabelButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

type Params = Promise<{ id: string }>;

export default async function OrderDetailsPage({ params }: { params: Params }) {
    const { id } = await params;
    const order = await getOrder(id);

    if (!order) {
        return (
            <AdminPageWrapper title="Pedido no encontrado" breadcrumbItems={[{ label: "Pedidos", href: "/admin/orders" }]} showBackButton={false}>
                <Empty>
                    <EmptyHeader>
                        <EmptyTitle>No existe un pedido con ese identificador</EmptyTitle>
                        <EmptyDescription>
                            <Link href="/admin/orders" className="underline underline-offset-4">Volver a pedidos</Link>
                        </EmptyDescription>
                    </EmptyHeader>
                </Empty>
            </AdminPageWrapper>
        );
    }

    const currency = order.currency || "PEN";

    return (
        <AdminPageWrapper
            title={order.orderNumber}
            description={`Creado el ${formatDate(order.createdAt)}`}
            breadcrumbItems={[{ label: "Pedidos", href: "/admin/orders" }]}
            breadcrumbCurrent={order.orderNumber}
            showBackButton={false}
            actions={
                <>
                    <OrderStatusBadge status={order.status} />
                    <OrderActions orderId={id} currentStatus={order.status} />
                    <PrintOrderButton orderId={id} />
                    <PrintLabelButton orderId={id} />
                    <Button variant="outline">
                        <Archive />
                        Archivar
                    </Button>
                </>
            }
        >
            <div className="flex flex-col gap-6">
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Cliente</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-1 text-sm">
                            <p><span className="font-medium">Nombre:</span> {order.user.nombre} {order.user.apellidos}</p>
                            <p><span className="font-medium">Email:</span> {order.user.email}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Pago</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-1 text-sm">
                            <p><span className="font-medium">Método:</span> {order.payment.provider}</p>
                            <p><span className="font-medium">ID de pago:</span> {order.payment.transactionId || "—"}</p>
                            <p className="flex items-center gap-2">
                                <span className="font-medium">Estado:</span> <PaymentStatusBadge status={order.payment.status} />
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Envío</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-1 text-sm">
                            <p>{order.shippingAddress?.direccion}</p>
                            <p>
                                {order.shippingAddress?.distrito}, {order.shippingAddress?.provincia}, {order.shippingAddress?.departamento}
                            </p>
                            {order.shippingAddress?.referencia && (
                                <p><span className="font-medium">Referencia:</span> {order.shippingAddress.referencia}</p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Productos</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <Table className="min-w-[500px]">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Producto</TableHead>
                                    <TableHead className="text-center">Cantidad</TableHead>
                                    <TableHead className="text-right">Precio</TableHead>
                                    <TableHead className="text-right">Subtotal</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {order.items.map((item, i) => {
                                    const variantAttrs = item.variantAttributes || {};
                                    return (
                                        <TableRow key={i}>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Image
                                                        src={item.imagen || "/favicon.ico"}
                                                        alt={item.nombre || "Producto sin imagen"}
                                                        className="size-10 rounded-md border object-cover"
                                                        width={40}
                                                        height={40}
                                                    />
                                                    <div className="flex flex-col">
                                                        <span>{item.nombre}</span>
                                                        {Object.keys(variantAttrs).length > 0 && (
                                                            <span className="text-xs text-muted-foreground">
                                                                {Object.entries(variantAttrs).map(([key, value]) => (
                                                                    <span key={key} className="mr-2">{key}: {value}</span>
                                                                ))}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-center">{item.quantity}</TableCell>
                                            <TableCell className="text-right">{currency} {item.price.toFixed(2)}</TableCell>
                                            <TableCell className="text-right">{currency} {(item.quantity * item.price).toFixed(2)}</TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Historial de movimientos</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {order.statusHistory?.length ? (
                                <ol className="flex flex-col gap-4">
                                    {[...order.statusHistory].reverse().map((h, idx) => (
                                        <li key={idx} className="flex flex-col gap-1 border-l-2 pl-4">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="text-sm font-medium">{h.status.replace(/_/g, " ").toUpperCase()}</span>
                                                {h.status === "canceled" && <Badge variant="destructive">Stock restaurado</Badge>}
                                                {h.status === "processing" && <Badge variant="secondary">Stock descontado</Badge>}
                                            </div>
                                            <span className="text-xs text-muted-foreground">{formatDate(String(h.changedAt))}</span>
                                        </li>
                                    ))}
                                </ol>
                            ) : (
                                <p className="text-sm text-muted-foreground">Sin movimientos registrados</p>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Resumen del pedido</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-2 text-sm">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>{currency} {order.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Envío</span>
                                <span>{currency} {order.shippingCost.toFixed(2)}</span>
                            </div>
                            <Separator className="my-2" />
                            <div className="flex justify-between text-base font-semibold">
                                <span>Total</span>
                                <span>{currency} {order.totalPrice.toFixed(2)}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AdminPageWrapper>
    );
}
