"use client";

import { useState } from "react";
import { format } from "date-fns";
import { es } from "react-day-picker/locale";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

type CustomDatePickerProps = {
    selected: Date | null;
    onChange: (date: Date | null) => void;
    placeholder?: string;
    /** Límite inferior (p. ej. fecha "desde" para el selector "hasta") */
    startDate?: Date | null;
    /** Límite superior (p. ej. fecha "hasta" para el selector "desde") */
    endDate?: Date | null;
    /** Props de compatibilidad con la API anterior; no se usan en la implementación actual */
    selectsStart?: boolean;
    selectsEnd?: boolean;
};

/** Selector de fecha única con Popover + Calendar de shadcn/ui. */
export default function CustomDatePicker({ selected, onChange, placeholder = "Seleccionar fecha", startDate, endDate }: CustomDatePickerProps) {
    const [open, setOpen] = useState(false);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-40 justify-start font-normal", !selected && "text-muted-foreground")}>
                    <CalendarDays />
                    {selected ? format(selected, "dd/MM/yyyy") : placeholder}
                </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-auto p-0">
                <Calendar
                    mode="single"
                    selected={selected ?? undefined}
                    onSelect={(date) => {
                        onChange(date ?? null);
                        setOpen(false);
                    }}
                    disabled={(date) => (startDate ? date < startDate : false) || (endDate ? date > endDate : false)}
                    defaultMonth={selected ?? undefined}
                    locale={es}
                />
            </PopoverContent>
        </Popover>
    );
}
