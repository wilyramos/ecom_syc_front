"use client";

import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AddProductButton() {
    const router = useRouter();

    return (
        <Button onClick={() => router.push("/admin/products/new")}>
            <Plus />
            Nuevo producto
        </Button>
    );
}
