import { useState } from "react";

import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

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
      await API.post("/auth/register", formData);
      alert("Registered Successfully");
      setFormData({
        email: "",
        password: "",
      });
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="auth-page">
      <h2 className="auth-title">Create Account</h2>
      <p className="auth-subtitle">Start tracking your expenses today</p>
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
        <button type="submit" className="btn-accent w-100">REGISTER</button>
      </form>
      <p className="auth-footer">
        Already have an account? <a href="/login">Login</a>
      </p>
    </div>
  );
};

export default Register;
