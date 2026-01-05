import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import { toast } from "react-toastify";

const AdminBooks = () => {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    try {
      const res = await api.get("/admin/books");
      setBooks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    try {
      await api.delete(`/admin/books/${id}`);
      toast.success("Book deleted");
      fetchBooks();
    } catch (err) {
      toast.error("Failed to delete book");
    }
  };

  return (
    <div style={styles.container}>
      <h2>📚 Manage Books</h2>
      <Link to="/admin/add-book" style={styles.addLink}>➕ Add Book</Link>

      <div style={styles.grid}>
        {books.map((b) => (
          <div
            key={b._id}
            style={styles.card}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img src={b.image} alt={b.title} style={styles.image} />
            <div style={styles.info}>
              <h3>{b.title}</h3>
              <p>{b.author}</p>
              <p style={{ color: b.available ? "#16a34a" : "#dc2626", fontWeight: "bold" }}>
                {b.available ? "Available" : "Rented"}
              </p>
              <button style={styles.deleteBtn} onClick={() => deleteBook(b._id)}>🗑 Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f8f8f8 0%, #e0f7fa 50%, #e1bee7 100%)"
  },
  addLink: {
    display: "inline-block",
    marginBottom: "20px",
    textDecoration: "none",
    color: "#fff",
    background: "#3b82f6",
    padding: "8px 15px",
    borderRadius: "8px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "25px"
  },
  card: {
    background: "rgba(255,255,255,0.85)",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
    textAlign: "center"
  },
  image: {
    width: "100%",
    height: "300px",
    objectFit: "cover",
    borderRadius: "15px 15px 0 0",
    transition: "transform 0.3s ease"
  },
  info: {
    padding: "12px"
  },
  deleteBtn: {
    marginTop: "10px",
    padding: "6px 12px",
    background: "#dc2626",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default AdminBooks;
