import React from "react";

function Total({ expenses }) {
    const totalAmount = expenses.reduce((acc, expense) => acc + expense.amount, 0);     

    return (
        <div className="total-expenses">
            <h3>Total Expense: ${totalAmount.toFixed(2)}</h3>
        </div>
    );
}

export default Total;