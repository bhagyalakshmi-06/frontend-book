import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const AddBook = () => {
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    year: "",
    isbn: "",
    image: "",          // ✅ NEW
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
      await axios.post("http://localhost:5000/api/admin/books", {
        ...book,
        year: Number(book.year),
      });

      toast.success("📚 Book added successfully");
      navigate("/admin/books");
    } catch (err) {
      console.error(err);
      toast.error("❌ Error adding book");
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

        <input
          type="text"
          name="isbn"
          placeholder="ISBN"
          value={book.isbn}
          onChange={handleChange}
          required
        />

        {/* ✅ IMAGE URL INPUT */}
        <input
          type="text"
          name="image"
          placeholder="Book Image URL"
          value={book.image}
          onChange={handleChange}
        />

        {/* ✅ IMAGE PREVIEW */}
        {book.image && (
          <img
            src={book.image}
            alt="Book Preview"
            style={styles.preview}
          />
        )}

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
  preview: {
    width: "120px",
    height: "160px",
    objectFit: "cover",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
};

export default AddBook;
