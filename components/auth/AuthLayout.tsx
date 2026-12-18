
"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F6F6F6] px-4 py-12">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-[#e9e9e9] blur-3xl" />
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[440px]"
      >
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-block text-2xl font-bold tracking-tight text-[#171717]"
          >
            S&C <span className="text-[#8b1538]">Mobile</span>
          </Link>

          <p className="mt-2 text-sm text-[#737373]">
            Tu experiencia comienza aquí.
          </p>
        </div>

        <div className="rounded-2xl border border-[#eaeaea] bg-white p-7 shadow-[0_12px_50px_rgba(0,0,0,0.045)] sm:p-9">
          {children}
        </div>

        <footer className="mt-8 text-center text-xs text-[#999]">
          © {new Date().getFullYear()} S&C Mobile. Todos los derechos
          reservados.
        </footer>
      </motion.div>
    </main>
  );
}
