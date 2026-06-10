import ExpenseCard from "./ExpenseCard";

const ExpenseList = ({ expenses, getExpenses }) => {
  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <ExpenseCard
          key={expense._id}
          expense={expense}
          getExpenses={getExpenses}
        />
      ))}
    </div>
  );
};

export default ExpenseList;
