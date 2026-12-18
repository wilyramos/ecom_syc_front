// Indicador de carga centrado. Basado en el Spinner de shadcn/ui.
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

type SpinnerLoadingProps = {
    className?: string;
    /** Tamaño del icono, p. ej. "size-6" o "size-10" */
    size?: string;
};

export default function SpinnerLoading({ className, size = "size-10" }: SpinnerLoadingProps) {
    return (
        <div className={cn("flex min-h-[300px] items-center justify-center", className)}>
            <Spinner className={cn(size, "text-[var(--color-accent)]")} />
        </div>
    );
}
