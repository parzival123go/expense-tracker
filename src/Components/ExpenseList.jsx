function ExpenseList( {items} ) {

    if (items.length === 0) {
        return <h2 className="expense-list__fallback">No expenses found.</h2>;
    }
    return (
        <div className="expense-list">            
            {items.map((expense) => (
                <div className="expense-item" key={expense.id}>
                    <h3>{expense.title}</h3>
                    <p>${expense.amount}</p>
                </div>
            ))}
        </div>
    );
}   

export default ExpenseList;