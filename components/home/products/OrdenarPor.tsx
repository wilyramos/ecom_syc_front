"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ArrowDownWideNarrow } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const DEFAULT_VALUE = "default";

const sortOptions = [
    { label: "Relevancia", value: DEFAULT_VALUE },
    { label: "Precio: menor a mayor", value: "price-asc" },
    { label: "Precio: mayor a menor", value: "price-desc" },
    { label: "Nombre: A-Z", value: "name-asc" },
    { label: "Nombre: Z-A", value: "name-desc" },
    { label: "Más recientes", value: "recientes" },
];

type Props = {
    pathname?: string;
};

export default function OrdenarPor({ pathname }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentPath = usePathname();

    const basePath = pathname || currentPath;
    const currentSort = searchParams.get("sort") || DEFAULT_VALUE;

    const handleChange = (value: string) => {
        if (value === currentSort) return;

        const params = new URLSearchParams(searchParams.toString());
        if (value === DEFAULT_VALUE) {
            params.delete("sort");
        } else {
            params.set("sort", value);
        }

        router.push(`${basePath}?${params.toString()}`);
    };

    return (
        <Select value={currentSort} onValueChange={handleChange}>
            <SelectTrigger className="w-56" aria-label="Ordenar productos">
                <ArrowDownWideNarrow />
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                        {option.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
