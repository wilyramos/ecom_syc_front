"use client";

import { useState } from "react";
import { Camera } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BarcodeScanner from "./BarcodeScanner";

interface BarcodeFilterInputProps {
    value: string;
    onChange: (value: string) => void;
}

export default function BarcodeFilterInput({ value, onChange }: BarcodeFilterInputProps) {
    const [isScannerOpen, setIsScannerOpen] = useState(false);

    return (
        <>
            <div className="relative flex w-[200px] items-center">
                <Input
                    placeholder="Código de barras…"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full pr-10 font-mono"
                />
                <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="absolute right-1"
                    onClick={() => setIsScannerOpen(true)}
                    aria-label="Escanear con cámara"
                >
                    <Camera />
                </Button>
            </div>

            <BarcodeScanner isOpen={isScannerOpen} onClose={() => setIsScannerOpen(false)} onBarcodeDetected={onChange} />
        </>
    );
}
