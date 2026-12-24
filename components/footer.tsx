import Link from "next/link"

const LINKS = [
  ["Assistant", "/ai-assistant"],
  ["Documents", "/document-generator"],
  ["Marketplace", "/marketplace"],
  ["Story Mode", "/story-mode"],
  ["Evidence log", "/blockchain"],
  ["Sign in", "/auth/login"],
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0F19] text-[#b4b6bf]">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <nav aria-label="Footer" className="-mx-3 flex flex-wrap">
          {LINKS.map(([name, href]) => (
            <Link key={href} href={href} className="inline-flex h-11 items-center px-3 transition-colors duration-150 hover:text-[#f1eee6]">
              {name}
            </Link>
          ))}
        </nav>
        <div className="mt-6 flex flex-wrap justify-between gap-x-8 gap-y-2 text-sm">
          <p>LexiPro is a demo with made-up people and cases. It does not give legal advice.</p>
          <p>
            Built by{" "}
            <a href="https://github.com/kaz004" className="text-[#f1eee6] underline underline-offset-4">
              Kavyansh Singh
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
