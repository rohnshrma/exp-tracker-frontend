import { useState } from "react";

import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", formData);
      login(res.data.data.token);
      alert("Logged in  Successfully");
      setFormData({
        email: "",
        password: "",
      });
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="auth-page">
      <h2 className="auth-title">Welcome Back</h2>
      <p className="auth-subtitle">Sign in to manage your expenses</p>
      <form
        className="auth-form"
        onSubmit={submitHandler}
      >
        <div className="form-group">
          <input
            name="email"
            onChange={changeHandler}
            value={formData.email}
            type="email"
            placeholder="Enter Email Address..."
            className="form-control custom-input"
          />
        </div>
        <div className="form-group">
          <input
            name="password"
            onChange={changeHandler}
            value={formData.password}
            type="password"
            className="form-control custom-input"
            placeholder="Enter Password..."
          />
        </div>
        <button type="submit" className="btn-accent w-100">LOGIN</button>
      </form>
      <p className="auth-footer">
        Don't have an account? <a href="/register">Register</a>
      </p>
    </div>
  );
};

export default Login;
