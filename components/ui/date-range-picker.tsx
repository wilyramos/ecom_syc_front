"use client";

import { useState } from "react";
import { format } from "date-fns";
import { es as esDateFns } from "date-fns/locale";
import { es } from "react-day-picker/locale";
import { CalendarDays } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type DateRangePickerProps = {
    value: DateRange | undefined;
    onChange: (range: DateRange | undefined) => void;
    /** Texto cuando no hay rango seleccionado */
    placeholder?: string;
    align?: "start" | "center" | "end";
    className?: string;
};

/** Selector de rango de fechas reutilizable (Popover + Calendar en modo rango). Totalmente controlado. */
export function DateRangePicker({ value, onChange, placeholder = "Seleccionar fechas", align = "end", className }: DateRangePickerProps) {
    const [open, setOpen] = useState(false);

    const formatDate = (date?: Date) => (date ? format(date, "dd MMM yyyy", { locale: esDateFns }) : "—");
    const label = value?.from
        ? `${formatDate(value.from)} – ${formatDate(value.to ?? value.from)}`
        : placeholder;

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="outline" className={cn("justify-start font-normal", !value?.from && "text-muted-foreground", className)}>
                    <CalendarDays />
                    {label}
                </Button>
            </PopoverTrigger>
            <PopoverContent align={align} className="w-auto p-0">
                <Calendar
                    mode="range"
                    selected={value}
                    onSelect={(next) => {
                        onChange(next);
                        if (next?.from && next?.to) setOpen(false);
                    }}
                    defaultMonth={value?.from}
                    numberOfMonths={1}
                    locale={es}
                />
            </PopoverContent>
        </Popover>
    );
}
