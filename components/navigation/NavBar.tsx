import Link from "next/link";
import { User } from "lucide-react";
import Logo from "../ui/Logo";
import ButtonShowCart from "../ui/ButtonShowCart";
import ButtonSearchFormStore from "../ui/ButtonSearchFormStore";
import ServerCategorias from "./ServerCategorias";
import NavBarClient from "./NavBarClient";
import ServerSheetMobile from "./ServerSheetMobile";
import ButtonSearchMobile from "./ButtonSearchMobile";

/* Estilo único para todos los elementos de acción (links + iconos) */
const actionBase =
    "inline-flex h-10 items-center justify-center rounded-full text-[var(--color-text-primary)] transition-colors duration-200 hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-accent)]";

const navLinks = [
    { href: "/nosotros", label: "Nosotros" },
    { href: "/soporte-tecnico", label: "Soporte técnico" },
];

export default function NavBar() {
    return (
        <NavBarClient>
            <div className="relative mx-auto w-full max-w-screen-2xl px-4 md:px-8 xl:px-12">
                {/* ───────── MÓVIL: una sola fila ───────── */}
                <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center md:hidden">
                    <div className="flex items-center gap-1">
                        <ServerSheetMobile />
                        <ButtonSearchMobile />
                    </div>

                    <Link href="/" aria-label="Inicio" className="flex h-12 w-32 items-center justify-center">
                        <Logo color="black" size="fill" />
                    </Link>

                    <div className="flex items-center justify-end">
                        <ButtonShowCart />
                    </div>
                </div>

                {/* ───────── ESCRITORIO: logo ocupa las 2 filas ───────── */}
                <div className="hidden md:grid md:grid-cols-[auto_minmax(0,1fr)] md:grid-rows-[4rem_3rem]">
                    {/* Logo (row-span-2) */}
                    <Link
                        href="/"
                        aria-label="Inicio"
                        className="row-span-2 flex h-28 w-40 items-center py-3 pr-6 lg:w-48"
                    >
                        <Logo color="black" size="fill" />
                    </Link>

                    {/* Fila 1: buscador + enlaces + acciones */}
                    <div className="flex items-center gap-4">
                        <div className="min-w-0 max-w-2xl flex-1">
                            <ButtonSearchFormStore />
                        </div>

                        <nav className="ml-auto flex items-center gap-1" aria-label="Principal">
                            {navLinks.map(({ href, label }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    className={`${actionBase} px-4 text-sm font-medium`}
                                >
                                    {label}
                                </Link>
                            ))}

                            <span className="mx-2 h-5 w-px bg-[var(--color-border-subtle)]" aria-hidden />

                            <Link href="/auth/login" aria-label="Cuenta" className={`${actionBase} w-10`}>
                                <User className="h-5 w-5" />
                            </Link>
                            <ButtonShowCart />
                        </nav>
                    </div>

                    {/* Fila 2: categorías */}
                    <div className="flex min-w-0 items-center border-t border-[var(--color-border-subtle)]">
                        <ServerCategorias />
                    </div>
                </div>
            </div>
        </NavBarClient>
    );
}