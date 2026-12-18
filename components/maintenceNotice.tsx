"use client";

import Link from "next/link";
import { Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

type MaintenanceNoticeProps = {
    title?: string;
    message?: string;
    showHomeButton?: boolean;
};

/** Aviso de sección en mantenimiento o próximamente disponible. */
export default function MaintenanceNotice({
    title = "Funcionalidad en mantenimiento",
    message = "Estamos mejorando esta sección para brindarte una mejor experiencia.",
    showHomeButton = true,
}: MaintenanceNoticeProps) {
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <Wrench />
                </EmptyMedia>
                <EmptyTitle>{title}</EmptyTitle>
                <EmptyDescription>{message}</EmptyDescription>
            </EmptyHeader>
            {showHomeButton && (
                <EmptyContent>
                    <Button asChild variant="outline">
                        <Link href="/">Volver al inicio</Link>
                    </Button>
                </EmptyContent>
            )}
        </Empty>
    );
}
