import Link from "next/link";

export default function NotFoundPage() {
    return (
        <div className="flex flex-col items-center justify-center text-center px-6 pt-10">
            <h1 className="text-4xl font-bold text-[var(--color-text-primary)]">404 - Página no encontrada</h1>
            <p className="text-[var(--color-text-secondary)] mt-3 max-w-md">
                Lo sentimos, no pudimos encontrar la página que estás buscando.
            </p>
            <Link
                href="/"
                className="mt-6 inline-block bg-gray-900 text-white px-5 py-2 rounded-md hover:bg-[var(--color-action-primary-hover)] transition-colors"
            >
                Volver al inicio
            </Link>
        </div>
    );
}
