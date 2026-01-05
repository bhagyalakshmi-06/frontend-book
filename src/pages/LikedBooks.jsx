import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import { toast } from "react-toastify";

const LikedBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const fetchLikedBooks = async () => {
    try {
      const res = await api.get("/users/liked", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBooks(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load liked books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLikedBooks();
  }, []);

  const handleUnlike = async (bookId) => {
    try {
      await api.post(
        `/users/like/${bookId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setBooks((prev) => prev.filter((book) => book._id !== bookId));
      toast.info("Removed from liked books ❤️");
    } catch (err) {
      toast.error("Failed to unlike book");
    }
  };

  if (loading) return <p style={{ padding: "40px", color: "#fff" }}>Loading...</p>;

  if (books.length === 0)
    return <p style={{ padding: "40px", color: "#fff" }}>No liked books yet ❤️</p>;

  return (
    <div style={styles.page}>
      {/* Soft particle overlay */}
      <div style={styles.particles}></div>

      <div style={styles.overlay}>
        <h1 style={styles.heading}>Your Liked Books ❤️</h1>

        <div style={styles.grid}>
          {books.map((book) => (
            <div
              key={book._id}
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px) scale(1.03)";
                e.currentTarget.style.boxShadow =
                  "0 28px 60px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 18px 40px rgba(0,0,0,0.25)";
              }}
            >
              <Link to={`/book/${book._id}`} style={styles.cardLink}>
                <img
                  src={
                    book.image ||
                    "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400"
                  }
                  alt={book.title}
                  style={styles.image}
                  onError={(e) => {
                    e.target.src =
                      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400";
                  }}
                />
                <h3 style={styles.title}>{book.title}</h3>
                <p style={styles.author}>{book.author}</p>
              </Link>

              <button
                style={styles.unlikeBtn}
                onClick={() => handleUnlike(book._id)}
              >
                💔 Unlike
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1600&q=80')", // Cozy library image
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    fontFamily: "'Poppins', sans-serif",
    position: "relative",
    overflow: "hidden",
  },

  overlay: {
    minHeight: "100vh",
    background: "rgba(0,0,0,0.7)", // Dark overlay for readability
    padding: "40px 24px",
    backdropFilter: "blur(5px)",
    position: "relative",
    zIndex: 2,
  },

  heading: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#FFD580",
    textAlign: "center",
    marginBottom: "30px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "28px",
    position: "relative",
    zIndex: 3,
  },

  card: {
    background: "rgba(40,40,40,0.85)",
    borderRadius: "20px",
    overflow: "hidden",
    textAlign: "center",
    padding: "14px",
    boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
    transition: "all 0.3s ease",
    backdropFilter: "blur(8px)",
    cursor: "pointer",
  },

  cardLink: {
    textDecoration: "none",
    color: "inherit",
  },

  image: {
    width: "100%",
    height: "260px",
    objectFit: "cover",
    borderRadius: "14px",
    marginBottom: "10px",
  },

  title: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#FFD580",
    marginBottom: "4px",
  },

  author: {
    fontSize: "13px",
    color: "#FFF3E0",
  },

  unlikeBtn: {
    marginTop: "10px",
    padding: "8px 16px",
    border: "none",
    borderRadius: "999px",
    backgroundColor: "#e0245e",
    color: "#fff",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "500",
    transition: "transform 0.2s ease",
  },

  particles: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    background:
      "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px) repeat",
    backgroundSize: "4px 4px",
    zIndex: 1,
  },
};

export default LikedBooks;
