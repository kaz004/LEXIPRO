"use client"

// Small chart wrappers over recharts, with the prop shape the pages already use.
// They replace @tremor/react, which still requires React 18.
import {
  Bar,
  BarChart as RBarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart as RLineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const PALETTE: Record<string, string> = {
  yellow: "#fcd34d",
  blue: "#60a5fa",
  green: "#34d399",
  orange: "#fb923c",
  red: "#f87171",
  purple: "#a78bfa",
  gray: "#9ca3af",
}

const hex = (name: string, i: number) => PALETTE[name] ?? Object.values(PALETTE)[i % 7]

type Datum = Record<string, string | number>

interface SeriesProps {
  data: Datum[]
  index: string
  categories: string[]
  colors?: string[]
  valueFormatter?: (value: number) => string
  yAxisWidth?: number
  className?: string
}

const axis = { stroke: "#9ca3af", fontSize: 12 }
const tooltip = {
  contentStyle: { background: "#111827", border: "1px solid #374151", borderRadius: 8, color: "#f9fafb" },
}

export function BarChart({ data, index, categories, colors = [], valueFormatter, yAxisWidth = 48, className }: SeriesProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height="100%">
        <RBarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
          <XAxis dataKey={index} {...axis} />
          <YAxis width={yAxisWidth} tickFormatter={valueFormatter} {...axis} />
          <Tooltip {...tooltip} formatter={(value) => (valueFormatter ? valueFormatter(Number(value)) : value)} />
          <Legend />
          {categories.map((category, i) => (
            <Bar key={category} dataKey={category} fill={hex(colors[i], i)} radius={[4, 4, 0, 0]} />
          ))}
        </RBarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function LineChart({ data, index, categories, colors = [], valueFormatter, yAxisWidth = 48, className }: SeriesProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height="100%">
        <RLineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
          <XAxis dataKey={index} {...axis} />
          <YAxis width={yAxisWidth} tickFormatter={valueFormatter} {...axis} />
          <Tooltip {...tooltip} formatter={(value) => (valueFormatter ? valueFormatter(Number(value)) : value)} />
          <Legend />
          {categories.map((category, i) => (
            <Line key={category} type="monotone" dataKey={category} stroke={hex(colors[i], i)} strokeWidth={2} dot={false} />
          ))}
        </RLineChart>
      </ResponsiveContainer>
    </div>
  )
}

interface DonutProps {
  data: Datum[]
  index: string
  category: string
  colors?: string[]
  valueFormatter?: (value: number) => string
  className?: string
}

export function DonutChart({ data, index, category, colors = [], valueFormatter, className }: DonutProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey={category} nameKey={index} innerRadius="55%" outerRadius="80%" paddingAngle={2}>
            {data.map((_, i) => (
              <Cell key={i} fill={hex(colors[i], i)} />
            ))}
          </Pie>
          <Tooltip {...tooltip} formatter={(value) => (valueFormatter ? valueFormatter(Number(value)) : value)} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
