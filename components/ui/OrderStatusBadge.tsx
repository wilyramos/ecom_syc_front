import { Badge } from "@/components/ui/badge";
import { Clock, Truck, CheckCircle2, XCircle, PackageX, HelpCircle, type LucideIcon } from "lucide-react";

const STATUS: Record<string, { label: string; icon: LucideIcon; variant: "default" | "secondary" | "destructive" | "outline" }> = {
    awaiting_payment: { label: "Pendiente de pago", icon: Clock, variant: "outline" },
    processing: { label: "Procesando", icon: Truck, variant: "secondary" },
    shipped: { label: "Enviado", icon: Truck, variant: "default" },
    delivered: { label: "Entregado", icon: CheckCircle2, variant: "default" },
    canceled: { label: "Cancelado", icon: XCircle, variant: "destructive" },
    paid_but_out_of_stock: { label: "Sin stock", icon: PackageX, variant: "destructive" },
};

export default function OrderStatusBadge({ status }: { status: string }) {
    const config = STATUS[status] ?? { label: "Desconocido", icon: HelpCircle, variant: "outline" as const };
    const Icon = config.icon;

    return (
        <Badge variant={config.variant} className="gap-1.5">
            <Icon />
            <span className="hidden md:inline">{config.label}</span>
        </Badge>
    );
}
