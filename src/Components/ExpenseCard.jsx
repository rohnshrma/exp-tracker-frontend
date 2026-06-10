import API from "../api/axios";

const ExpenseCard = ({ expense, getExpenses }) => {
  const deleteHandler = async () => {
    try {
      await API.delete(`/expenses/${expense._id}`);
      getExpenses();
    } catch (err) {
      console.log(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="expense-card">
      <div className="expense-info">
        <h2>{expense.name}</h2>
      </div>
      <div className="expense-actions">
        <p>₹ {expense.amount}</p>
        <button className="btn-danger-custom" onClick={deleteHandler}>DELETE</button>
      </div>
    </div>
  );
};

export default ExpenseCard;
