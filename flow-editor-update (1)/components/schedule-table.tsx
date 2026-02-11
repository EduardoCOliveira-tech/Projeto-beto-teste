"use client"

import type { SelectedItem } from "@/lib/proposal-types"
import { formatCurrency } from "@/lib/proposal-types"

interface ScheduleTableProps {
  items: SelectedItem[]
  total: number
  cronDias: string[]
}

export function ScheduleTable({ items, total, cronDias }: ScheduleTableProps) {
  // Calculate percentual distribution across days
  const numDays = cronDias.length
  const percPerDay = items.length > 0 && numDays > 0
    ? Math.round((100 / numDays) * 10) / 10
    : 0
  const lastDayPerc = items.length > 0 && numDays > 0
    ? Math.round((100 - percPerDay * (numDays - 1)) * 10) / 10
    : 0

  // Accumulated values
  const accValues = cronDias.map((_, i) => {
    const perc = i < numDays - 1 ? percPerDay : lastDayPerc
    const cumPerc = cronDias.slice(0, i + 1).reduce((acc, __, j) => {
      return acc + (j < numDays - 1 ? percPerDay : lastDayPerc)
    }, 0)
    return {
      perc: items.length > 0 ? perc : 0,
      cumPerc: items.length > 0 ? Math.round(cumPerc * 10) / 10 : 0,
      cumValue: items.length > 0 ? total * (cumPerc / 100) : 0,
    }
  })

  return (
    <table className="cron-table">
      <thead>
        <tr>
          <th className="bg-[#d1d5db] font-bold" rowSpan={2}>Item</th>
          <th className="bg-[#d1d5db] font-bold" rowSpan={2}>Descricao</th>
          <th className="bg-[#d1d5db] font-bold" colSpan={numDays}>
            {"Dias (Cronograma Fisico)"}
          </th>
          <th className="bg-[#d1d5db] font-bold" rowSpan={2}>{"TOTAL (R$)"}</th>
        </tr>
        <tr>
          {cronDias.map((dia, i) => (
            <th key={i} className="bg-[#d1d5db] font-bold">
              {dia || (i < 6 ? `${i + 1}` : "7 a 40")}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {items.length === 0 ? (
          <tr>
            <td colSpan={numDays + 3} className="text-gray-400 py-4 text-[8pt]">
              Nenhum item adicionado
            </td>
          </tr>
        ) : (
          items.map((item, idx) => {
            const itemTotal = item.qtd * item.preco
            return (
              <tr key={`${item.nome}-${idx}`}>
                <td>{`1.${idx + 1}`}</td>
                <td className="text-left text-[7pt]">
                  {item.nome.length > 40
                    ? `${item.nome.substring(0, 40)}...`
                    : item.nome}
                </td>
                {cronDias.map((_, i) => (
                  <td key={i} className="bg-[#86efac]">{""}</td>
                ))}
                <td>{itemTotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</td>
              </tr>
            )
          })
        )}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={2} className="font-bold text-left">
            Percentual
          </td>
          {accValues.map((v, i) => (
            <td key={i} className="bg-[#fde047] font-bold">
              {v.perc > 0 ? `${v.perc}%` : "0%"}
            </td>
          ))}
          <td className="bg-[#9ca3af] font-bold text-white">100%</td>
        </tr>
        <tr>
          <td colSpan={2} className="font-bold text-left">
            Acumulado
          </td>
          {accValues.map((v, i) => (
            <td key={i} className="text-[7pt]">
              {v.cumValue > 0
                ? v.cumValue.toLocaleString("pt-BR", { minimumFractionDigits: 2 })
                : ""}
            </td>
          ))}
          <td className="font-bold">{formatCurrency(total)}</td>
        </tr>
      </tfoot>
    </table>
  )
}
