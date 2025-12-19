import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await axios.post("http://localhost:5000/api/admin/books", book);
    toast.success("Book added successfully");
    navigate("/admin/books");
  } catch (err) {
    toast.error(err.response?.data?.message || "Error adding book");
  }
};


const AddBook = () => {
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    year: "",
    available: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBook({
      ...book,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/admin/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...book,
          year: Number(book.year),
        }),
      });
      const express = require("express");
      const cors = require("cors");
      const dotenv = require("dotenv");
      const connectDB = require("./config/db");
      app.use((req, res, next) => {
        console.log("➡️", req.method, req.originalUrl);
        next();
      });
      
      
      const authRoutes = require("./routes/authRoutes");
      const bookRoutes = require("./routes/bookRoutes");
      const adminRoutes = require("./routes/adminRoutes");
      const userRoutes = require("./routes/userRoutes"); // ✅ ADD
      
      dotenv.config();
      connectDB();
      
      const app = express();
      
      app.use(cors());
      app.use(express.json());
      
      app.use("/api/auth", authRoutes);
      app.use("/api/books", bookRoutes);
      app.use("/api/admin", adminRoutes);
      app.use("/api/users", userRoutes); // ✅ ADD
      
      app.get("/", (req, res) => {
        res.send("Bookstore Backend Running");
      });
      
      const PORT = process.env.PORT || 5000;
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
      
      alert("Book added successfully!");
      navigate("/admin/books");
    } catch (error) {
      console.error("Add book error:", error);
      alert("Failed to add book");
    }
  };

  return (
    <div style={styles.container}>
      <h2>➕ Add New Book</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={book.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="genre"
          placeholder="Genre"
          value={book.genre}
          onChange={handleChange}
        />

        <input
          type="number"
          name="year"
          placeholder="Published Year"
          value={book.year}
          onChange={handleChange}
        />

        <label style={styles.checkbox}>
          <input
            type="checkbox"
            name="available"
            checked={book.available}
            onChange={handleChange}
          />
          Available
        </label>

        <button type="submit" style={styles.btn}>
          Add Book
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    maxWidth: "500px",
    margin: "auto",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  checkbox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  btn: {
    padding: "10px",
    backgroundColor: "#16a34a",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default AddBook;
