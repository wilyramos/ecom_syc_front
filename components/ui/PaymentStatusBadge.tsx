import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, XCircle, type LucideIcon } from "lucide-react";

const STATUS: Record<string, { icon: LucideIcon; variant: "default" | "secondary" | "destructive" | "outline" }> = {
    approved: { icon: CheckCircle2, variant: "default" },
    pending: { icon: Clock, variant: "outline" },
    rejected: { icon: XCircle, variant: "destructive" },
    failed: { icon: XCircle, variant: "destructive" },
};

export default function PaymentStatusBadge({ status }: { status: string }) {
    const config = STATUS[status] ?? { icon: Clock, variant: "outline" as const };
    const Icon = config.icon;

    return (
        <Badge variant={config.variant} className="gap-1.5 capitalize">
            <Icon />
            <span className="hidden md:inline">{status.toLowerCase()}</span>
        </Badge>
    );
}
