"use client";

import { VendorReport } from "@/src/services/sales";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatCurrency } from "@/src/utils/formatCurrency";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const COLORS = ["#0077B6", "#00B4D8", "#90E0EF", "#48CAE4", "#5467C3", "#03045E"];

export default function ChartsByVendors({ data }: { data: VendorReport[] }) {
    return (
        <div className="flex flex-col gap-6">
            <div className="grid gap-6 md:grid-cols-3">
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Ventas por vendedor</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-72 w-full">
                            <ResponsiveContainer>
                                <PieChart>
                                    <Pie data={data} dataKey="totalSales" nameKey="nombre" innerRadius={60} outerRadius={100} paddingAngle={3}>
                                        {data.map((_, i) => (
                                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                                    <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: "12px" }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Detalle de vendedores</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="flex flex-col">
                            {data.map((v, i) => (
                                <li key={i} className="flex justify-between border-b py-2 text-sm last:border-0">
                                    <span>{v.nombre}</span>
                                    <span className="font-semibold tabular-nums">{formatCurrency(v.totalSales)}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Resumen por vendedor</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto px-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Vendedor</TableHead>
                                <TableHead className="text-right">Ventas</TableHead>
                                <TableHead className="text-right">Unidades</TableHead>
                                <TableHead className="text-right"># Ventas</TableHead>
                                <TableHead className="text-right">Margen</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data.map((v, i) => (
                                <TableRow key={i}>
                                    <TableCell>{v.nombre}</TableCell>
                                    <TableCell className="text-right tabular-nums">{formatCurrency(v.totalSales)}</TableCell>
                                    <TableCell className="text-right">{v.totalUnits}</TableCell>
                                    <TableCell className="text-right">{v.numSales}</TableCell>
                                    <TableCell className="text-right tabular-nums">{formatCurrency(v.margin)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
