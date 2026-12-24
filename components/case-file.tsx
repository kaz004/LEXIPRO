"use client"

import { useState } from "react"

const BIDS = [
  { name: "Adv. Priya Sharma", fee: "₹25,000", rating: "4.9", cases: 150 },
  { name: "Adv. Rajesh Kumar", fee: "₹22,000", rating: "4.8", cases: 120 },
  { name: "Adv. Meera Patel", fee: "₹28,000", rating: "5.0", cases: 200 },
]

/** A sample case with bids. Choosing a lawyer marks the bid, nothing is saved. */
export function CaseFile() {
  const [chosen, setChosen] = useState<string | null>(null)

  return (
    <div className="relative pt-9">
      <p className="absolute left-0 top-0 h-12 rounded-t-xl bg-[#ece4d0] px-5 pt-2.5 text-sm text-[#5d5442]">Sample case</p>
      <div className="relative rounded-xl rounded-tl-none bg-[#f7f2e6] p-6 text-[#1d1a14] sm:p-8">
        <h2 className="font-serif text-2xl leading-tight sm:text-3xl">Landlord will not return my deposit</h2>
        <p className="mt-2 text-[#5d5442]">Property, Mumbai. Three lawyers have made an offer.</p>
        <ul className="mt-6 divide-y divide-[#1d1a14]/15 border-y border-[#1d1a14]/15">
          {BIDS.map((bid) => (
            <li key={bid.name} className="flex items-center justify-between gap-4 py-4">
              <div>
                <p className="font-medium">{bid.name}</p>
                <p className="text-sm text-[#5d5442]">
                  Rated {bid.rating}, {bid.cases} cases
                </p>
              </div>
              <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:gap-4">
                <span className="font-medium tabular-nums">{bid.fee}</span>
                <button
                  type="button"
                  aria-pressed={chosen === bid.name}
                  aria-label={`Choose ${bid.name}`}
                  onClick={() => setChosen(chosen === bid.name ? null : bid.name)}
                  className={`h-11 w-24 rounded-lg text-sm font-medium transition-colors duration-150 ${
                    chosen === bid.name ? "bg-[#1d1a14] text-[#f7f2e6]" : "bg-[#e7dec8] hover:bg-[#dcd1b6]"
                  }`}
                >
                  {chosen === bid.name ? "Chosen" : "Choose"}
                </button>
              </div>
            </li>
          ))}
        </ul>
        <p role="status" className="mt-4 min-h-6 text-sm text-[#5d5442]">
          {chosen && `${chosen} would now be told, and the case opened for both of you.`}
        </p>
      </div>
    </div>
  )
}
