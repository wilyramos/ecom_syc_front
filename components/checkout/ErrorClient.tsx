import CtaLink from "@/components/store/CtaLink";
import { CircleAlert, House, ShoppingCart } from "lucide-react";

type ErrorClientProps = {
    errorMessage?: string;
    orderId?: string;
};

export default function ErrorClient({ errorMessage, orderId }: ErrorClientProps) {
    return (
        <div className="flex items-center justify-center px-4 py-20 min-h-screen bg-[var(--color-bg-primary)]">
            <div className="w-full max-w-lg bg-[var(--color-bg-tertiary)] shadow-sm rounded-3xl p-10 text-center border border-[var(--color-error)]/20">
                <CircleAlert className="text-[var(--color-error)] text-7xl mx-auto mb-6 animate-pulse" />
                
                <h1 className="text-3xl font-semibold text-[var(--color-text-primary)] mb-2 flex items-center justify-center gap-2">
                    ¡Algo salió mal!
                </h1>
                
                <p className="text-[var(--color-text-secondary)] text-sm mb-8 tracking-wide">
                    {errorMessage || 'No pudimos procesar tu pago o hubo un problema con tu orden.'}
                    <br />
                    Por favor, revisa los detalles e intenta nuevamente.
                </p>

                {orderId && (
                    <p className="text-left text-sm text-[var(--color-text-primary)] mb-6 p-4 bg-[var(--color-bg-secondary)] rounded-xl border border-[var(--color-border-subtle)]">
                        <span className="font-medium text-[var(--color-text-secondary)]">ID de Orden:</span> {orderId}
                    </p>
                )}

                {/* Acciones */}
                <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                    <CtaLink href="/carrito" icon={<ShoppingCart className="text-lg" />}>Volver al Carrito</CtaLink>
                    <CtaLink href="/" variant="outline" icon={<House className="text-lg" />}>Ir al Inicio</CtaLink>
                </div>

                <div className="mt-10 pt-6 border-t border-[var(--color-border-subtle)] text-xs text-[var(--color-text-tertiary)]">
                    Si el problema persiste, por favor,{" "}
                    <a href="mailto:soporte@sycmobile.pe" className="text-[var(--color-action-primary)] hover:underline">
                        contacta a soporte
                    </a>.
                    <br className="mb-2" />
                    O vía WhatsApp al{" "}
                    <a href="https://wa.me/51972416683" className="text-[var(--color-action-primary)] font-medium hover:underline">
                        +51 972416683
                    </a>.
                </div>
            </div>
        </div>
    );
}