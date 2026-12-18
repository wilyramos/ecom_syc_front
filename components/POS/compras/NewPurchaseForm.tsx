"use client";

import { Label } from "@/components/ui/label";
import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createPurchaseAction } from "@/actions/pos/add-purchase-action";
import { toast } from "sonner";
import { usePurchaseStore, PurchaseItem } from "@/src/store/purchaseStore";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NewPurchaseForm() {
    const router = useRouter();
    const [state, dispatch] = useActionState(createPurchaseAction, {
        errors: [],
        success: "",
    });

    const [supplier, setSupplier] = useState("");

    const items = usePurchaseStore((state) => state.items);
    const updateItem = usePurchaseStore((state) => state.updateItem);
    const removeItem = usePurchaseStore((state) => state.removeItem);
    const clearItems = usePurchaseStore((state) => state.clearItems);

    const total = items.reduce((acc, item) => acc + item.total, 0).toFixed(2);

    useEffect(() => {
        if (state.success) {
            clearItems();
            toast.success(state.success);
        }
        if (state.errors) {
            state.errors.forEach((error) => toast.error(error));
        }
    }, [state, router, clearItems]);

    const handleItemChange = (
        item: PurchaseItem,
        field: "cantidad" | "costo" | "total",
        value: number
    ) => {
        let newQuantity = item.cantidad;
        let newCosto = item.costo;

        if (field === "cantidad") newQuantity = value > 0 ? value : 0;
        if (field === "costo") newCosto = value >= 0 ? value : 0;
        if (field === "total") {
            const newTotal = value >= 0 ? value : 0;
            newCosto = newQuantity > 0 ? newTotal / newQuantity : 0;
        }
        updateItem(item.productId, newQuantity, newCosto);
    };

    return (
        <form
            noValidate
            action={dispatch}
            className="max-w-4xl mx-auto bg-white shadow-sm rounded-xl py-10 px-4"
        >
            {/* Hidden inputs */}
            <input type="hidden" name="supplier" value={supplier} />
            <input type="hidden" name="total" value={total} />
            <input type="hidden" name="items" value={JSON.stringify(items)} />

            <div className="space-y-4">
                {/* Encabezado tipo comprobante */}
                <div className="border-b pb-4">
                    <h1 className="text-xl font-bold text-center uppercase tracking-wide">
                        Comprobante de Compra
                    </h1>
                    <p className="text-center text-sm text-gray-500">
                        (Factura / Boleta)
                    </p>
                </div>

                {/* Tabla de productos */}
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-12">#</TableHead>
                                <TableHead>Producto</TableHead>
                                <TableHead className="text-center">Cantidad</TableHead>
                                <TableHead className="text-center">Costo U.</TableHead>
                                <TableHead className="text-center">Total</TableHead>
                                <TableHead className="text-center">Acción</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {items.length > 0 ? (
                                items.map((item, i) => (
                                    <TableRow key={item.productId}>
                                        <TableCell>{i + 1}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                {item.imagen ? (
                                                    <Image src={item.imagen} alt={item.nombre} width={30} height={30} className="rounded-md border" />
                                                ) : (
                                                    <Badge variant="outline" className="size-8 justify-center p-0 text-[9px]">N/A</Badge>
                                                )}
                                                <span className="font-medium">{item.nombre}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <Input
                                                type="number"
                                                min={1}
                                                value={item.cantidad}
                                                onChange={(e) => handleItemChange(item, "cantidad", Number(e.target.value))}
                                                className="mx-auto w-20 text-center"
                                            />
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <Input
                                                type="number"
                                                value={item.costo || ""}
                                                onChange={(e) => updateItem(item.productId, item.cantidad, Number(e.target.value) || 0)}
                                                placeholder="0.00"
                                                className="mx-auto w-24 text-center"
                                            />
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <Input
                                                type="number"
                                                step="0.01"
                                                value={item.total || ""}
                                                onChange={(e) => handleItemChange(item, "total", Number(e.target.value))}
                                                placeholder="0.00"
                                                className="mx-auto w-28 text-center"
                                            />
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon-sm"
                                                aria-label={"Quitar " + item.nombre}
                                                onClick={() => removeItem(item.productId)}
                                                className="text-destructive hover:text-destructive"
                                            >
                                                <Trash2 />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="py-6 text-center italic text-muted-foreground">
                                        No hay productos agregados
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                {/* Total general */}
                <div className="flex justify-end">
                    <div className="text-right">
                        <p className="text-sm text-gray-600">Importe Total</p>
                        <p className="text-2xl font-bold text-gray-800">S/ {total}</p>
                    </div>
                </div>

                {/* Proveedor */}
                <div className="pt-4 border-t">
                    <Label className="block text-sm font-medium text-gray-700 mb-1">
                        Proveedor
                    </Label>
                    <input
                        type="text"
                        value={supplier}
                        onChange={(e) => setSupplier(e.target.value)}
                        placeholder="Ingrese nombre o razón social del proveedor"
                        className="w-full border rounded-lg px-3 py-2 "
                    />
                </div>

                {/* Botón guardar */}
                {items.length > 0 && (
                    <div className="flex justify-end pt-4">
                        <button
                            type="submit"
                            className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-900 transition font-medium"
                        >
                            Guardar compra
                        </button>
                    </div>
                )}
            </div>
        </form>
    );
}
