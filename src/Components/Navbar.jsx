import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();

  const { logout } = useAuth();

  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  return (
    <div className="navbar-custom">
      <h2 className="navbar-brand">Expense Tracker</h2>

      <button className="btn-logout" onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Navbar;
