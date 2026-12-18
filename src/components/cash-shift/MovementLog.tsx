/* File: src/components/cash-shift/MovementLog.tsx
    Tabla de auditoría para movimientos manuales de caja. Usa Table y Empty de shadcn/ui.
*/

import { ArrowDownLeft, ArrowUpRight, ReceiptText } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface Movement {
    _id: string;
    type: "INCOME" | "EXPENSE";
    amount: number;
    reason: string;
    createdAt: string | Date;
}

interface Props {
    movements: Movement[];
}

export function MovementLog({ movements }: Props) {
    if (!movements || movements.length === 0) {
        return (
            <Empty>
                <EmptyHeader>
                    <EmptyMedia variant="icon">
                        <ReceiptText />
                    </EmptyMedia>
                    <EmptyTitle>Sin registros manuales</EmptyTitle>
                    <EmptyDescription>No hay movimientos manuales en este turno.</EmptyDescription>
                </EmptyHeader>
            </Empty>
        );
    }

    return (
        <div className="overflow-x-auto rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Hora</TableHead>
                        <TableHead>Operación</TableHead>
                        <TableHead>Concepto / motivo</TableHead>
                        <TableHead className="text-right">Monto</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {movements.map((m) => {
                        const isIncome = m.type === "INCOME";
                        return (
                            <TableRow key={m._id}>
                                <TableCell className="font-mono text-muted-foreground">{format(new Date(m.createdAt), "HH:mm:ss")}</TableCell>
                                <TableCell>
                                    <Badge variant={isIncome ? "default" : "secondary"} className="gap-1">
                                        {isIncome ? <ArrowUpRight /> : <ArrowDownLeft />}
                                        {isIncome ? "Entrada" : "Salida"}
                                    </Badge>
                                </TableCell>
                                <TableCell className="max-w-[300px] truncate">{m.reason}</TableCell>
                                <TableCell className="text-right font-semibold tabular-nums">
                                    {isIncome ? "+" : "-"} S/ {m.amount.toFixed(2)}
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}
