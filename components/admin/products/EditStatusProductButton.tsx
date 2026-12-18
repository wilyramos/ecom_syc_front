"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { UpdateStatusProduct } from "@/actions/product/edit-status-product";
import { Power, PowerOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export default function EditStatusProductButton({ productId, isActive }: { productId: string; isActive: boolean }) {
    const router = useRouter();
    const toggleStatusWithId = UpdateStatusProduct.bind(null, productId);
    const [state, dispatch] = useActionState(toggleStatusWithId, { errors: [], success: "" });

    useEffect(() => {
        if (state.errors.length > 0) {
            state.errors.forEach((error) => toast.error(error));
        }
        if (state.success) {
            toast.success(state.success);
            router.refresh();
        }
    }, [state, router]);

    return (
        <form action={dispatch}>
            <Button type="submit" variant="outline" size="sm">
                {isActive ? <PowerOff /> : <Power />}
                {isActive ? "Desactivar" : "Activar"}
            </Button>
        </form>
    );
}
