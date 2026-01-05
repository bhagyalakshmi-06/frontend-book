import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    education: "",
    phone: "",
    address: "",
    contactDetails: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/users/register", form);
      toast.success("Account created successfully");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={styles.page}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} required />
        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <input name="age" type="number" placeholder="Age" onChange={handleChange} />
        <input name="education" placeholder="Education" onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" onChange={handleChange} />
        <textarea name="address" placeholder="Address" onChange={handleChange} />
        <textarea name="contactDetails" placeholder="Contact Details" onChange={handleChange} />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a",
    fontFamily: "sans-serif"
  },
  card: {
    background: "#1e293b",
    padding: "30px",
    borderRadius: "14px",
    width: "350px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    color: "#fff"
  }
};

export default Register;
