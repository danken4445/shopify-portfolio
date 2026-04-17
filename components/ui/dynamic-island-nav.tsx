"use client";

import Link from "next/link";

import GlassSurface from "@/components/ui/glass-surface";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/#shop" },
  { label: "About", href: "/#about" },
];

export default function DynamicIslandNav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <GlassSurface
        width="min(740px, 96vw)"
        height={72}
        borderRadius={999}
        borderWidth={0.08}
        brightness={58}
        opacity={0.9}
        blur={12}
        displace={0.8}
        backgroundOpacity={0.22}
        saturation={1.25}
        distortionScale={-140}
        redOffset={-50}
        greenOffset={10}
        blueOffset={20}
        mixBlendMode="screen"
        className="pointer-events-auto px-2"
      >
        <nav aria-label="Main navigation" className="w-full">
          <ul className="grid h-full grid-cols-3 items-center gap-1">
            {navItems.map((item) => (
              <li key={item.label} className="h-full">
                <Link
                  href={item.href}
                  className="group flex h-full items-center justify-center rounded-full px-4 py-2 text-sm font-semibold tracking-wide text-cyan-50/90 transition hover:bg-white/10 hover:text-white"
                >
                  <span className="relative">
                    {item.label}
                    <span className="absolute -bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-cyan-100/90 transition-all duration-200 group-hover:w-full" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </GlassSurface>
    </header>
  );
}
