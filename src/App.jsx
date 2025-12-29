import { useState } from "react";

import ExpenseForm from "./Components/ExpenseForm";

import ExpenseList from "./Components/ExpenseList";

import Total from "./Components/Total";
import Footer from "./Components/Footer";
import Header from "./Components/Header";

function App() {

  const [expenses, setExpenses] = useState([]);



  const addExpenseHandler = (expenseData) => {

    setExpenses(prev => [

      { ...expenseData, id: Math.random().toString() },

      ...prev

    ]);

  };

  return (

    <div className="container">

      <Header />

      <ExpenseForm onAddExpense={addExpenseHandler} />

      <ExpenseList items={expenses} />

      <Total expenses={expenses} /> 

      <Footer />

    </div>

  );

}

export default App;