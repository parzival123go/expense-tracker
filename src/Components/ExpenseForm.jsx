import { useState } from 'react';   

function ExpenseForm({ onAddExpense }) {

    const [title, setTitle] = useState('');  
    const [amount, setAmount] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!title || !amount) {
            alert("Please fill in all fields");
            return;
        }

        const newExpense = {
            id: Math.random(),
            title,
            amount: +amount,
        };

        onAddExpense(newExpense); //send data to parent

        //reset form    

        setTitle('');
        setAmount('');
    }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>  
        <div>
            <label htmlFor="title">Description</label>
            <input type="text" id="title" name="title" placeholder="Enter description" value={title} onChange={(e) => setTitle(e.target.value)}/>
        </div>  
        <div>
            <label htmlFor="amount">Amount</label>
            <input type="number" id="amount" name="amount" placeholder="Enter amount" value={amount} onChange={(e) => setAmount(e.target.value)}/>
        </div>    
        <button type="submit">Add Expense</button>
    </form>
  );
}   

export default ExpenseForm;