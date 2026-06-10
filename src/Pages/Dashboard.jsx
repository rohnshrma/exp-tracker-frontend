import { useEffect, useState } from "react";
import ExpenseForm from "../Components/ExpenseForm";
import ExpenseList from "../Components/ExpenseList";
import API from "../api/axios";
import Navbar from "../Components/Navbar";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);

  const getExpenses = async () => {
    try {
      const res = await API.get("/expenses");
      setExpenses(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getExpenses();
  }, []);

  return (
    <div className="dashboard">
      <Navbar />
      <div className="dashboard-content">
        <h1 className="dashboard-heading">
          <span className="emoji">💰</span> Dashboard
        </h1>
        <ExpenseForm getExpenses={getExpenses} />
        <ExpenseList getExpenses={getExpenses} expenses={expenses} />
      </div>
    </div>
  );
};

export default Dashboard;
