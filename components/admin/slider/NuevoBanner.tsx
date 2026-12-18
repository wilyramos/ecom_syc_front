"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function NuevoBanner() {
    const router = useRouter();

    return (
        <Button
            onClick={() => router.push("/admin/slider/new")}
            className="flex items-center gap-2"
        >
            <Plus className="h-4 w-4" />
            <span>Nuevo</span>
        </Button>
    );
}