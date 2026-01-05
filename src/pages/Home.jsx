import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get("/books");
        setBooks(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  const filteredBooks = books.filter((book) =>
    `${book.title || ""} ${book.author || ""} ${book.category || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) return <p style={{ padding: "40px", color: "#fff" }}>Loading…</p>;

  return (
    <div style={styles.page}>
      {/* Floating warm lights */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          style={{
            ...styles.light,
            animationDelay: `${Math.random() * 5}s`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Soft particle overlay */}
      <div style={styles.particles}></div>

      {/* Glass overlay */}
      <div style={styles.overlay}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.heading}>Welcome to MyLibrary</h1>
          <p style={styles.subheading}>
            Step into a cozy, peaceful reading space
          </p>

          <input
            type="text"
            placeholder="Search title, author, category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.search}
          />
        </div>

        {/* Books Grid */}
        <div style={styles.grid}>
          {filteredBooks.map((book) => (
            <Link key={book._id} to={`/book/${book._id}`} style={styles.link}>
              <div
                style={styles.card}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px) scale(1.03)";
                  e.currentTarget.style.boxShadow =
                    "0 30px 60px rgba(0,0,0,0.35)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 18px 40px rgba(187, 175, 175, 0.25)";
                }}
              >
                <img
                  src={
                    book.image ||
                    "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=400"
                  }
                  alt={book.title}
                  loading="lazy"
                  onError={(e) => {
                    e.target.src =
                      "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=400";
                  }}
                  style={styles.image}
                />

                <div style={styles.info}>
                  {book.category && (
                    <span style={styles.category}>{book.category}</span>
                  )}
                  <h3 style={styles.title}>{book.title}</h3>
                  <p style={styles.author}>{book.author}</p>
                </div>
              </div>
            </Link>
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
      "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1600')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    fontFamily: "'Poppins', sans-serif",
    position: "relative",
    overflow: "hidden",
  },

  overlay: {
    minHeight: "100vh",
    background:
      "linear-gradient(to bottom, rgba(0,0,0,0.85), rgba(20,20,20,0.95))",
    padding: "40px 24px",
    backdropFilter: "blur(6px)",
    position: "relative",
    zIndex: 2,
  },

  header: {
    maxWidth: "720px",
    margin: "0 auto 60px",
    textAlign: "center",
    position: "relative",
    zIndex: 3,
  },

  heading: {
    fontSize: "44px",
    fontWeight: "700",
    marginBottom: "10px",
    color: "#FFD580",
    letterSpacing: "-0.5px",
  },

  subheading: {
    fontSize: "16px",
    color: "#FFF3E0",
    marginBottom: "26px",
  },

  search: {
    width: "100%",
    padding: "16px 20px",
    borderRadius: "18px",
    border: "1px solid rgba(255,255,255,0.2)",
    fontSize: "14px",
    outline: "none",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
  },

  grid: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "36px",
    position: "relative",
    zIndex: 3,
  },

  link: {
    textDecoration: "none",
    color: "inherit",
  },

  card: {
    background: "rgba(40,40,40,0.85)",
    borderRadius: "24px",
    overflow: "hidden",
    cursor: "pointer",
    boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
    transition: "all 0.3s ease",
    backdropFilter: "blur(10px)",
  },

  image: {
    width: "100%",
    height: "270px",
    objectFit: "cover",
  },

  info: {
    padding: "16px",
  },

  category: {
    display: "inline-block",
    fontSize: "11px",
    padding: "5px 12px",
    borderRadius: "999px",
    background: "#8B5E3C",
    color: "#FFF3E0",
    marginBottom: "10px",
  },

  title: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#FFD580",
    marginBottom: "6px",
  },

  author: {
    fontSize: "13px",
    color: "#FFF3E0",
  },

  light: {
    position: "absolute",
    width: "20px",
    height: "20px",
    background: "rgba(255, 200, 120, 0.3)",
    borderRadius: "50%",
    filter: "blur(14px)",
    animation: "float 8s infinite alternate",
    zIndex: 1,
  },

  particles: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    background:
      "radial-gradient(circle, rgba(157, 207, 203, 0.03) 1px, transparent 1px) repeat",
    backgroundSize: "4px 4px",
    zIndex: 1,
  },
};

export default Home;
