import { useState } from "react"
import { useExpense } from "./context"
import ExpenseChart from "./Chart"

export default function App() {
  const { expenses, addExpense, deleteExpense } = useExpense()
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("Food")

  const submit = () => {
    if (!title || !amount) return
    addExpense({
      id: Date.now(),
      title,
      amount,
      category
    })
    setTitle("")
    setAmount("")
  }

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0)

  return (
    <div className="app">
      <h1>Expense Tracker</h1>
      <h2>Total: ₹{total}</h2>

      <div className="form">
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <input type="number" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />
        <select onChange={e => setCategory(e.target.value)}>
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Other</option>
        </select>
        <button onClick={submit}>Add Expense</button>
      </div>

      <ExpenseChart />

      <ul>
        {expenses.map(e => (
          <li key={e.id}>
            {e.title} - ₹{e.amount} ({e.category})
            <button onClick={() => deleteExpense(e.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
