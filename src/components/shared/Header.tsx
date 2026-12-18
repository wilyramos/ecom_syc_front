"use client";

import { Button } from "@/components/ui/button";
/* File: src/components/shared/Header.tsx 
    @Author: whramos 
    @Description: Header simplificado con mapeo estricto a variables CSS institucionales.
*/

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useCashStore } from "@/src/store/useCashStore";
import { Power } from "lucide-react";
import { CashClosingModal } from "@/src/components/pos/CashClosingModal";
import type { User } from "@/src/schemas";

export const Header = ({ user }: { user: User }) => {
    const pathname = usePathname();
    const { isOpen, toggleModal, currentShiftId } = useCashStore();
    const [showClosingModal, setShowClosingModal] = useState(false);

    const rawSection = pathname.split("/").filter(Boolean).pop() || "Dashboard";
    const sectionMap: Record<string, string> = {
        "terminal": "Terminal de Ventas",
        "inventory": "Gestión de Almacén",
        "sales": "Historial de Operaciones",
        "receipts": "Comprobantes",
        "daily-summary": "Resumen del Día",
        "cash-history": "Historial de Cajas",
        "reports": "Reportes",
        "settings": "Configuración",
        "cash-shift": "Caja Actual",
    };
    
    const currentTitle = sectionMap[rawSection] || rawSection;

    return (
        <>
            <header className="flex h-12 w-full items-center justify-between border-b px-8 shrink-0 z-40 bg-[var(--color-bg-primary)] border-[var(--color-border-default)]">
                
                {/* Left: Sección */}
                <h2 className="text-base font-black text-[var(--color-text-primary)] uppercase">
                    {currentTitle}
                </h2>

                {/* Right: Gestión de Cajas */}
                <div className="flex items-center gap-2">
                    {!isOpen ? (
                        <Button onClick={() => toggleModal(true)}>
                            <span className="hidden text-xs font-semibold uppercase tracking-wide sm:inline">Abrir caja</span>
                        </Button>
                    ) : (
                        <div className="flex items-center gap-1.5 bg-[var(--color-accent-light)] border border-[var(--color-accent)] px-3 py-1.5 rounded-md">
                            <div className="flex items-center gap-1.5 text-[var(--color-accent-hover)]">
                                <span className="text-[9px] font-black uppercase tracking-widest hidden sm:inline">Caja abierta</span>
                            </div>
                            <Button variant="outline" size="icon-sm" onClick={() => setShowClosingModal(true)} title="Cerrar caja" aria-label="Cerrar caja">
                                <Power />
                            </Button>
                        </div>
                    )}
                </div>
            </header>

            {isOpen && showClosingModal && currentShiftId && user._id && (
                <CashClosingModal 
                    userId={user._id}
                    shiftId={currentShiftId}
                    onClose={() => setShowClosingModal(false)}
                />
            )}
        </>
    );
};