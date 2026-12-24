"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, Scale, X } from "lucide-react"

const LINKS = [
  ["Tools", "/#features"],
  ["Marketplace", "/marketplace"],
  ["Experiments", "/#labs"],
  ["Pricing", "/#pricing"],
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0B0F19] text-[#f1eee6]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold">
          <Scale className="h-5 w-5 text-[#FCD34D]" strokeWidth={1.75} aria-hidden />
          LexiPro
        </Link>
        <nav aria-label="Main" className="hidden gap-7 text-[15px] text-[#b4b6bf] md:flex">
          {LINKS.map(([name, href]) => (
            <Link key={href} href={href} className="transition-colors duration-150 hover:text-[#f1eee6]">
              {name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/auth/login" className="hidden h-10 items-center px-3 text-[15px] text-[#b4b6bf] transition-colors duration-150 hover:text-[#f1eee6] md:inline-flex">
            Sign in
          </Link>
          <Link href="/auth/signup" className="inline-flex h-10 items-center rounded-lg bg-[#1c2333] px-4 text-[15px] font-medium transition-colors duration-150 hover:bg-[#262f43]">
            Sign up
          </Link>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="-mr-3 flex h-11 w-11 items-center justify-center md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-white/10 px-6 py-3 md:hidden">
          {[...LINKS, ["Sign in", "/auth/login"]].map(([name, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="flex h-12 items-center">
              {name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
