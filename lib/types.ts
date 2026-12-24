export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export interface QuickPrompt {
  id: string
  label: string
  prompt: string
}

export type ConsultationType = "contract" | "business" | "family" | "property" | "criminal" | "other"

export interface Appointment {
  id: string
  clientName: string
  clientEmail: string
  clientPhone?: string
  lawyerName?: string
  /** Day of the appointment as YYYY-MM-DD. */
  date: string
  time: string
  status: "scheduled" | "confirmed" | "completed" | "cancelled"
  consultationType: ConsultationType | string
  /** Fee in rupees. */
  price?: number
  notes?: string
  createdAt?: Date
}

export type CaseStatus =
  | "draft"
  | "open"
  | "pending"
  | "in-progress"
  | "review"
  | "completed"
  | "cancelled"
  | "closed"
  | "on-hold"

export type Priority = "low" | "medium" | "high" | "urgent"

export interface Case {
  id: string
  title: string
  client: string
  status: CaseStatus
  priority?: Priority
  category: string
  description: string
  /** Deadline as YYYY-MM-DD. */
  dueDate?: string
  /** Agreed fee, already formatted, e.g. "Rs 2,50,000". */
  budget?: string
  progress?: number
  lastUpdate?: Date
  createdAt?: Date
  updatedAt?: Date
}

export interface Bid {
  id: string
  caseId: string
  lawyerId: string
  lawyerName: string
  /** Quoted fee in rupees. */
  amount: number
  /** How long the lawyer expects to need, e.g. "3 weeks". */
  timeline: string
  proposal: string
  status: "pending" | "accepted" | "rejected"
  createdAt: Date
}

export interface Client {
  id: string
  name: string
  email: string
  phone: string
  casesCount: number
  lastContact: Date
}
