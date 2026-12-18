"use client";

import Link from "next/link";
import { ExternalLink, MoreHorizontal, Pencil } from "lucide-react";
import DeleteProductForm from "./DeleteProductButton";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Props {
    productId: string;
    productSlug?: string;
}

export default function ProductMenuAction({ productId, productSlug }: Props) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon-sm" aria-label="Acciones del producto">
                    <MoreHorizontal />
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuItem asChild>
                    <Link href={`/admin/products/${productId}`}>
                        <Pencil />
                        Editar
                    </Link>
                </DropdownMenuItem>

                {productSlug && (
                    <DropdownMenuItem asChild>
                        <Link href={`/productos/${productSlug}`} target="_blank" rel="noopener noreferrer">
                            <ExternalLink />
                            Ver en tienda
                        </Link>
                    </DropdownMenuItem>
                )}

                <DropdownMenuSeparator />

                <div className="px-1.5 py-0.5">
                    <DeleteProductForm productId={productId} />
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
