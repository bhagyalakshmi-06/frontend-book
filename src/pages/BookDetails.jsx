import { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";
import { toast } from "react-toastify";

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const carouselRef = useRef(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}`);
        setBook(res.data);
      } catch (err) {
        console.log(err);
        toast.error("Failed to fetch book");
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleRent = async () => {
    try {
      await api.post(`/rentals/rent/${book._id}`);
      toast.success("Book rented successfully!");
    } catch (err) {
      toast.error("Failed to rent book");
    }
  };

  if (loading) return <p style={{ padding: "30px" }}>Loading book details...</p>;
  if (!book) return <p style={{ padding: "30px" }}>Book not found</p>;

  // Recommended books
  const [recommended, setRecommended] = useState([]);
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get("/books");
        setRecommended(res.data.filter((b) => b._id !== id).slice(0, 5));
      } catch {}
    };
    fetchBooks();
  }, [id]);

  return (
    <div style={styles.container}>
      {/* Book Details */}
      <div style={styles.card}>
        <img src={book.image} alt={book.title} style={styles.image} />
        <div style={styles.info}>
          <h1>{book.title}</h1>
          <h3 style={styles.author}>{book.author}</h3>
          {book.category && <p>Category: {book.category}</p>}
          {book.isbn && <p>ISBN: {book.isbn}</p>}
          <p style={{ color: book.available ? "#16a34a" : "#dc2626", fontWeight: "bold" }}>
            {book.available ? "Available" : "Rented"}
          </p>
          {book.available && (
            <button style={styles.rentBtn} onClick={handleRent}>
              📖 Rent this book
            </button>
          )}
        </div>
      </div>

      {/* Recommended Carousel */}
      <h2 style={{ marginTop: "50px" }}>✨ You might also like</h2>
      <div style={styles.carousel} ref={carouselRef}>
        {recommended.map((b) => (
          <Link key={b._id} to={`/book/${b._id}`} style={styles.link}>
            <div
              style={styles.cardSmall}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img src={b.image} alt={b.title} style={styles.imageSmall} />
              <p style={styles.cardTitle}>{b.title}</p>
              <p style={styles.cardAuthor}>{b.author}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    background: "linear-gradient(135deg, #f8f8f8 0%, #e0f7fa 50%, #e1bee7 100%)",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  card: {
    display: "flex",
    flexWrap: "wrap",
    background: "rgba(255,255,255,0.9)",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
    overflow: "hidden",
    padding: "20px",
    alignItems: "center",
    gap: "30px"
  },
  image: {
    width: "300px",
    height: "400px",
    objectFit: "cover",
    borderRadius: "12px"
  },
  info: {
    flex: 1,
    minWidth: "250px"
  },
  author: {
    color: "#555",
    marginBottom: "10px"
  },
  rentBtn: {
    marginTop: "15px",
    padding: "10px 20px",
    background: "#16a34a",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
    transition: "background 0.2s ease"
  },
  carousel: {
    display: "flex",
    gap: "20px",
    overflowX: "auto",
    scrollSnapType: "x mandatory",
    paddingBottom: "10px",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
    scrollBehavior: "smooth"
  },
  cardSmall: {
    minWidth: "160px",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    background: "rgba(255,255,255,0.85)",
    textAlign: "center",
    padding: "5px",
    scrollSnapAlign: "center",
    transition: "transform 0.3s ease"
  },
  imageSmall: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "10px"
  },
  cardTitle: {
    fontSize: "1rem",
    margin: "8px 0 3px",
    color: "#222"
  },
  cardAuthor: {
    fontSize: "0.85rem",
    color: "#555",
    marginBottom: "5px"
  },
  link: {
    textDecoration: "none",
    color: "inherit"
  }
};

export default BookDetails;
