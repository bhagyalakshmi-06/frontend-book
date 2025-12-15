import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const Register = () => {
  const navigate = useNavigate();

  // Form state
  const [form, setForm] = useState({
    name: "",
    place: "",
    age: "",
    email: "",
    education: "",
    contact: "",
    phone: "",
    password: "",
    terms: false
  });

  const [error, setError] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.terms) {
      setError("You must accept the terms and conditions.");
      return;
    }

    try {
      const res = await api.post("/auth/register", form);
      console.log(res.data);
      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      console.log(err.response?.data || err.message);
      setError("Registration failed. Try again.");
    }
  };

  return (
    <div style={styles.container}>
      <h2>User Registration</h2>

      {error && <p style={styles.error}>{error}</p>}

      <form onSubmit={handleSubmit} style={styles.form}>

        <input name="name" placeholder="Name" required value={form.name} onChange={handleChange} style={styles.input} />
        <input name="place" placeholder="Place" required value={form.place} onChange={handleChange} style={styles.input} />
        <input name="age" type="number" placeholder="Age" required value={form.age} onChange={handleChange} style={styles.input} />
        <input name="email" type="email" placeholder="Email" required value={form.email} onChange={handleChange} style={styles.input} />
        <input name="education" placeholder="Education" required value={form.education} onChange={handleChange} style={styles.input} />
        <input name="contact" placeholder="Contact Details" required value={form.contact} onChange={handleChange} style={styles.input} />
        <input name="phone" placeholder="Phone Number" required value={form.phone} onChange={handleChange} style={styles.input} />
        <input name="password" type="password" placeholder="Password" required value={form.password} onChange={handleChange} style={styles.input} />

        <label style={{ marginBottom: "10px" }}>
          <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} /> I accept terms and conditions
        </label>

        <button type="submit" style={styles.btn}>Register</button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ccc"
  },
  form: {
    display: "flex",
    flexDirection: "column"
  },
  input: {
    padding: "8px",
    marginBottom: "10px"
  },
  btn: {
    padding: "10px",
    backgroundColor: "#222",
    color: "#fff",
    border: "none",
    cursor: "pointer"
  },
  error: {
    color: "red"
  }
};

export default Register;
