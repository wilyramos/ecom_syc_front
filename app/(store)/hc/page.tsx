"use client";

import Link from "next/link";
import { ChevronRight, Headphones, MessageCircle, ShieldCheck, ShoppingBag, Truck, Wallet } from "lucide-react";

export default function PageCentroAyuda() {
    const categories = [
        { title: "Pedidos", desc: "Rastreo y estados", href: "/hc/proceso-de-compra", icon: ShoppingBag },
        { title: "Envíos", desc: "Plazos y entrega", href: "/hc/proceso-de-compra", icon: Truck },
        { title: "Reembolsos", desc: "Devolución de dinero", href: "/hc/garantias-y-devoluciones", icon: Wallet },
        { title: "Soporte", desc: "Chat en vivo 24/7", href: "/hc/contacto-y-soporte", icon: Headphones }
    ];

    return (
        <div className="max-w-4xl mx-auto py-8 px-4 space-y-10">
            <header className="space-y-1">
                <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Centro de Ayuda</h1>
                <p className="text-sm text-[var(--color-text-tertiary)]">Asistencia para tus compras en S&C Mobile.</p>
            </header>

            <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {categories.map((cat, idx) => (
                    <Link key={idx} href={cat.href} className="p-4 bg-card border border-[var(--color-border-subtle)] rounded-lg hover:border-primary transition-colors flex flex-col items-center text-center gap-2">
                        <cat.icon className="text-primary" size={24} />
                        <div className="space-y-0.5">
                            <h3 className="text-xs font-bold uppercase">{cat.title}</h3>
                            <p className="text-[10px] text-[var(--color-text-tertiary)]">{cat.desc}</p>
                        </div>
                    </Link>
                ))}
            </section>

            <section className="space-y-2">
                <h2 className="text-sm font-bold text-[var(--color-text-primary)] mb-3">Temas comunes</h2>
                {[
                    { title: "Preguntas frecuentes", href: "/hc/preguntas-frecuentes", icon: MessageCircle },
                    { title: "Garantías de productos", href: "/hc/garantias-y-devoluciones", icon: ShieldCheck },
                    { title: "Políticas de privacidad", href: "/hc/politicas-de-privacidad", icon: ShieldCheck },
                ].map((item, i) => (
                    <Link key={i} href={item.href} className="flex items-center justify-between p-4 bg-card border border-[var(--color-border-subtle)] rounded-lg hover:bg-secondary transition-colors">
                        <div className="flex items-center gap-3">
                            <item.icon className="text-[var(--color-text-tertiary)]" size={18} />
                            <span className="text-sm font-medium">{item.title}</span>
                        </div>
                        <ChevronRight className="text-[var(--color-text-tertiary)]" size={18} />
                    </Link>
                ))}
            </section>

            <footer className="p-6 bg-[var(--color-bg-inverse)] text-[var(--color-text-inverse)] rounded-lg text-center space-y-4">
                <div className="space-y-1">
                    <h3 className="font-bold">¿Necesitas más ayuda?</h3>
                    <p className="text-xs text-[var(--color-text-inverse)]/70">Nuestro equipo está disponible para asistirte.</p>
                </div>
                <Link href="/hc/contacto-y-soporte" className="inline-block bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] px-6 py-2 rounded-md text-xs font-bold hover:opacity-90 transition-opacity">
                    Contáctanos
                </Link>
            </footer>
        </div>
    );
}