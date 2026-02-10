import { Pie } from "react-chartjs-2"
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js"
import { useExpense } from "./context"

ChartJS.register(ArcElement, Tooltip, Legend)

export default function ExpenseChart() {
  const { expenses } = useExpense()

  const categories = {}
  expenses.forEach(e => {
    categories[e.category] = (categories[e.category] || 0) + Number(e.amount)
  })

  return (
    <Pie
      data={{
        labels: Object.keys(categories),
        datasets: [
          {
            data: Object.values(categories),
            backgroundColor: [
              "#22c55e",
              "#3b82f6",
              "#f97316",
              "#ef4444",
              "#a855f7"
            ]
          }
        ]
      }}
    />
  )
}
