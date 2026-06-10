import { useReducer } from "react";
import API from "../api/axios";

const initialState = {
  name: "",
  amount: "",
};

const expenseReducer = (state, action) => {
  if (action.type === "name" || action.type === "amount") {
    return {
      ...state,
      [action.type]: action.payload,
    };
  }

  if (action.type === "RESET") {
    return initialState;
  }

  return initialState;
};

const ExpenseForm = ({ getExpenses }) => {
  const [expense, dispatch] = useReducer(expenseReducer, initialState);

  const changeHandler = (e) => {
    const { name, value } = e.target;
    dispatch({ type: name, payload: value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await API.post("/expenses", expense);
      dispatch({ type: "RESET" });
      getExpenses();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <form className="expense-form-card" onSubmit={submitHandler}>
      <p className="expense-form-title">Add New Expense</p>
      <div className="expense-form-row">
        <div className="form-group">
          <input
            type="text"
            name="name"
            placeholder="Expense Name..."
            className="form-control custom-input"
            onChange={changeHandler}
            value={expense.name}
          />
        </div>
        <div className="form-group">
          <input
            type="number"
            name="amount"
            placeholder="Amount (₹)..."
            className="form-control custom-input"
            onChange={changeHandler}
            value={expense.amount}
          />
        </div>
        <button type="submit" className="btn-accent">
          ADD
        </button>
      </div>
    </form>
  );
};

export default ExpenseForm;
