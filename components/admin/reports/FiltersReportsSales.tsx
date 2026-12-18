"use client";

import { useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";
import { DateRangePicker } from "@/components/ui/date-range-picker";

/** Convierte "yyyy-MM-dd" a Date en hora local (evita el desfase de zona horaria). */
function parseDate(value: string | null): Date | undefined {
    if (!value) return undefined;
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? undefined : date;
}

/** Filtro de fechas de los reportes del admin: el rango vive en startDate/endDate de la URL. */
export default function DateRangeDropdown() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [range, setRange] = useState<DateRange | undefined>(() => ({
        from: parseDate(searchParams.get("startDate")) ?? new Date(),
        to: parseDate(searchParams.get("endDate")) ?? new Date(),
    }));

    const applyRange = (next: DateRange | undefined) => {
        setRange(next);
        if (!next?.from || !next?.to) return;

        const params = new URLSearchParams(searchParams.toString());
        params.set("startDate", format(next.from, "yyyy-MM-dd"));
        params.set("endDate", format(next.to, "yyyy-MM-dd"));
        router.push(`${pathname}?${params.toString()}`);
    };

    return <DateRangePicker value={range} onChange={applyRange} />;
}
