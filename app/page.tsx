import Link from "next/link"
import { CaseFile } from "@/components/case-file"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"

const TOOLS = [
  ["Ask a legal question", "/ai-assistant", "An assistant that explains Indian law in plain words. It needs an OpenAI key to reply."],
  ["Draft a document", "/document-generator", "Start an NDA, a contract or a legal notice from a template and fill in the details."],
  ["Find a lawyer", "/marketplace", "Browse open cases and see what each lawyer would charge."],
  ["Walk through a case", "/story-mode", "Turn the facts of a case into a step-by-step strategy."],
  ["Record evidence", "/blockchain", "A prototype log that shows when a document was added and whether it changed."],
]

const LABS = [
  ["Case triage", "/labs/triage", "Sorts a new case by area of law and urgency"],
  ["Outcome predictor", "/labs/predictor", "Estimates how a case might go, and why"],
  ["Virtual courtroom", "/virtual-courtroom", "Practice for a hearing"],
]

const PLANS = [
  ["Client", "₹0", "Post a case each month, use basic templates and message your lawyer", "client"],
  ["Lawyer Basic", "₹999", "Bid on any case, manage clients and generate documents", "lawyer"],
  ["Lawyer Pro", "₹1,999", "Everything in Basic, plus Story Mode, the evidence log and video calls", "lawyer"],
  ["Law firm", "₹25,000", "Everything in Pro, plus your own branding and analytics for the whole firm", "lawyer"],
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-[#f1eee6]">
      <Navbar />
      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-32 lg:min-h-[760px] lg:grid-cols-[6fr_7fr] lg:gap-16 lg:px-8">
          <div>
            <h1 className="text-balance font-serif text-[44px] leading-[1.04] tracking-[-0.02em] sm:text-6xl">
              Post your case and let lawyers come to you
            </h1>
            <p className="mt-6 max-w-lg text-lg text-[#b4b6bf]">
              LexiPro puts the case, the bids, the documents and the messages in one place, for clients and lawyers in India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/auth/signup?type=client" className="inline-flex h-12 items-center rounded-lg bg-[#FCD34D] px-5 font-medium text-[#1d1a14] transition-colors duration-150 hover:bg-[#f0c233]">
                I need a lawyer
              </Link>
              <Link href="/auth/signup?type=lawyer" className="inline-flex h-12 items-center rounded-lg bg-[#1c2333] px-5 font-medium transition-colors duration-150 hover:bg-[#262f43]">
                I am a lawyer
              </Link>
            </div>
          </div>
          <CaseFile />
        </section>

        <section id="features" className="border-t border-white/10 bg-[#0f1420]">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[5fr_7fr] lg:px-8 lg:py-28">
            <h2 className="text-balance font-serif text-4xl leading-tight md:text-5xl">The work around the case</h2>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {TOOLS.map(([title, href, text]) => (
                <li key={href}>
                  <Link href={href} className="group block py-5">
                    <span className="text-xl font-medium transition-colors duration-150 group-hover:text-[#FCD34D]">{title}</span>
                    <span className="mt-1 block max-w-xl text-[#b4b6bf]">{text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="labs" className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <h2 className="font-serif text-4xl md:text-5xl">Experiments</h2>
          <p className="mt-3 text-[#b4b6bf]">Early ideas you can click through</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {LABS.map(([title, href, text]) => (
              <li key={href}>
                <Link href={href} className="block h-full rounded-xl bg-[#151b29] p-6 transition-colors duration-150 hover:bg-[#1c2333]">
                  <span className="text-xl font-medium">{title}</span>
                  <span className="mt-2 block text-[#b4b6bf]">{text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="pricing" className="border-t border-white/10 bg-[#0f1420]">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
            <h2 className="font-serif text-4xl md:text-5xl">Free for clients</h2>
            <p className="mt-3 text-[#b4b6bf]">Sample monthly prices. Nothing on this demo can be bought.</p>
            <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {PLANS.map(([name, price, text, type]) => (
                <li key={name} className="grid items-center gap-x-8 gap-y-2 py-6 md:grid-cols-[180px_140px_1fr_auto]">
                  <h3 className="text-xl font-medium">{name}</h3>
                  <p className="font-serif text-3xl tabular-nums">{price}</p>
                  <p className="text-[#b4b6bf]">{text}</p>
                  <Link href={`/auth/signup?type=${type}`} className="inline-flex h-11 w-fit items-center rounded-lg bg-[#1c2333] px-4 font-medium transition-colors duration-150 hover:bg-[#262f43]" aria-label={`Try ${name}`}>
                    Try it
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
