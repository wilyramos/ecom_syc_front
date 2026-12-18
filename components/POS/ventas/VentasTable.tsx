import { Sale } from "@/src/schemas";
import { formatDate } from "@/lib/utils";
import ActionsButtonsVentas from "./ActionsButtonsVentas";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function VentasTable({ ventas }: { ventas: Sale[] }) {
    const employeeName = (venta: Sale) => {
        if (!venta.employee || typeof venta.employee !== "object") return "No asignado";
        return venta.employee.nombre || "No asignado";
    };

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Ventas</CardTitle>
                <span className="text-sm text-muted-foreground">{ventas.length} registradas</span>
            </CardHeader>

            <CardContent className="px-0">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>N° comprobante</TableHead>
                                <TableHead>Cliente</TableHead>
                                <TableHead>Vendedor</TableHead>
                                <TableHead>Fecha</TableHead>
                                <TableHead>Estado</TableHead>
                                <TableHead className="text-right">Productos</TableHead>
                                <TableHead className="text-right">Total</TableHead>
                                <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {ventas.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={8} className="py-10 text-center text-muted-foreground">
                                        No se encontraron ventas
                                    </TableCell>
                                </TableRow>
                            ) : (
                                ventas.map((venta) => (
                                    <TableRow key={venta._id}>
                                        <TableCell className="whitespace-nowrap">{venta.receiptNumber || "N/A"}</TableCell>
                                        <TableCell className="whitespace-nowrap">{venta.customerDNI || "N/A"}</TableCell>
                                        <TableCell className="whitespace-nowrap">{employeeName(venta)}</TableCell>
                                        <TableCell className="whitespace-nowrap">{venta.createdAt ? formatDate(venta.createdAt) : "—"}</TableCell>
                                        <TableCell>
                                            <Badge variant={venta.status === "COMPLETED" ? "default" : "secondary"}>{venta.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">{venta.items.length}</TableCell>
                                        <TableCell className="text-right font-semibold tabular-nums">S/ {venta.totalPrice.toFixed(2)}</TableCell>
                                        <TableCell className="text-right">
                                            <ActionsButtonsVentas venta={venta} />
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
