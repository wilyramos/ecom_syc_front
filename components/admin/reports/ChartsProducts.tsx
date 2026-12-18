"use client";

import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatCurrency } from "@/src/utils/formatCurrency";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type ProductData = {
    productId: string;
    nombre: string;
    margin: number;
    totalQuantity: number;
    totalSales: number;
}[];

export default function ChartsProducts({ data }: { data: ProductData }) {
    const maxSales = Math.max(0, ...data.map((item) => item.totalSales));

    return (
        <div className="grid gap-6 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Ventas totales por producto</CardTitle>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data} layout="vertical" margin={{ top: 10, right: 90, left: 20, bottom: 10 }} barSize={12} barCategoryGap={10}>
                            <XAxis
                                type="number"
                                tickFormatter={formatCurrency}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12 }}
                                domain={[0, maxSales * 1.1]}
                            />
                            <YAxis dataKey="nombre" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 13 }} width={120} />
                            <Tooltip formatter={(value: number) => formatCurrency(value)} />
                            <Bar dataKey="totalSales" fill="currentColor" className="fill-primary" radius={[0, 4, 4, 0]} name="Ventas">
                                <LabelList dataKey="totalSales" position="right" formatter={(value: number) => formatCurrency(value)} style={{ fontSize: 12 }} />
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Detalle por producto</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto px-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Producto</TableHead>
                                <TableHead className="text-right">Cantidad</TableHead>
                                <TableHead className="text-right">Ventas</TableHead>
                                <TableHead className="text-right">Margen</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data.map((p) => (
                                <TableRow key={p.productId}>
                                    <TableCell>{p.nombre}</TableCell>
                                    <TableCell className="text-right">{p.totalQuantity}</TableCell>
                                    <TableCell className="text-right tabular-nums">{formatCurrency(p.totalSales)}</TableCell>
                                    <TableCell className="text-right tabular-nums">{formatCurrency(p.margin)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
