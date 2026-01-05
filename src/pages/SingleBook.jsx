import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import { toast } from "react-toastify";

const SingleBook = () => {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const bookRes = await api.get(`/books/${id}`);
        setBook(bookRes.data);

        if (token) {
          const likedRes = await api.get("/users/liked", {
            headers: { Authorization: `Bearer ${token}` },
          });

          const likedIds = likedRes.data.map((b) => b._id);
          setLiked(likedIds.includes(bookRes.data._id));
        }
      } catch (err) {
        toast.error("Failed to load book");
      }
    };

    fetchData();
  }, [id, token]);

  const handleLike = async () => {
    if (!token) return toast.error("Please login to like books");

    try {
      setLikeLoading(true);
      await api.post(
        `/users/like/${book._id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setLiked((prev) => !prev);
      toast.success(liked ? "Removed from likes" : "Added to likes");
    } catch {
      toast.error("Failed to update like");
    } finally {
      setLikeLoading(false);
    }
  };

  const handleRent = async () => {
    if (!token) return toast.error("Please login to rent books");
    if (!book.available) return toast.error("Book already rented");

    try {
      setLoading(true);
      await api.post(
        "/rentals",
        { bookId: book._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Rental request sent!");
      setBook((prev) => ({ ...prev, available: false }));
    } catch (err) {
      toast.error(err.response?.data?.message || "Rental failed");
    } finally {
      setLoading(false);
    }
  };

  if (!book)
    return <p style={{ padding: "40px", color: "#fff" }}>Loading book...</p>;

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <div style={styles.card}>
          {/* BOOK IMAGE */}
          <div style={styles.imageWrap}>
            <img
              src={
                book.image ||
                "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500"
              }
              alt={book.title}
              style={styles.image}
            />
          </div>

          {/* BOOK INFO */}
          <div style={styles.info}>
            <span style={styles.category}>{book.category || "Book"}</span>

            <h1 style={styles.title}>{book.title}</h1>
            <p style={styles.author}>by {book.author}</p>

            <div style={styles.details}>
              <p><strong>Genre:</strong> {book.genre || "Unknown"}</p>
              <p><strong>ISBN:</strong> {book.isbn || "N/A"}</p>
              {book.year && <p><strong>Year:</strong> {book.year}</p>}
            </div>

            <p
              style={{
                ...styles.status,
                color: book.available ? "#22c55e" : "#ef4444",
              }}
            >
              {book.available ? "Available" : "Currently Rented"}
            </p>

            {/* ACTION BUTTONS */}
            <div style={styles.actions}>
              <button
                onClick={handleLike}
                disabled={likeLoading}
                style={{
                  ...styles.likeBtn,
                  background: liked
                    ? "linear-gradient(135deg,#f43f5e,#e11d48)"
                    : "rgba(255,255,255,0.15)",
                }}
              >
                {likeLoading ? "..." : liked ? "❤️ Liked" : "🤍 Like"}
              </button>

              <button
                onClick={handleRent}
                disabled={!book.available || loading}
                style={{
                  ...styles.rentBtn,
                  background: book.available
                    ? "linear-gradient(135deg,#22c55e,#16a34a)"
                    : "#555",
                  cursor: book.available ? "pointer" : "not-allowed",
                }}
              >
                {loading ? "Processing..." : "📖 Rent Book"}
              </button>
            </div>
          </div>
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
    fontFamily: "sans-serif",
  },

  overlay: {
    minHeight: "100vh",
    background:
      "linear-gradient(rgba(0,0,0,0.75), rgba(15,15,15,0.95))",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
  },

  card: {
    display: "grid",
    gridTemplateColumns: "320px 1fr",
    gap: "40px",
    maxWidth: "950px",
    width: "100%",
    background: "rgba(30,30,30,0.9)",
    borderRadius: "26px",
    padding: "36px",
    boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
    backdropFilter: "blur(10px)",
  },

  imageWrap: {
    display: "flex",
    justifyContent: "center",
  },

  image: {
    width: "100%",
    height: "460px",
    objectFit: "cover",
    borderRadius: "18px",
    boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
  },

  info: {
    color: "#fff",
  },

  category: {
    display: "inline-block",
    padding: "6px 14px",
    borderRadius: "999px",
    background: "#b28e68",
    color: "#fff",
    fontSize: "12px",
    marginBottom: "14px",
  },

  title: {
    fontSize: "34px",
    fontWeight: "800",
    color: "#FFD580",
    marginBottom: "8px",
  },

  author: {
    fontSize: "16px",
    color: "#ddd",
    marginBottom: "18px",
  },

  details: {
    fontSize: "14px",
    color: "#ccc",
    lineHeight: "1.6",
    marginBottom: "18px",
  },

  status: {
    fontSize: "15px",
    fontWeight: "700",
    marginBottom: "22px",
  },

  actions: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
  },

  likeBtn: {
    padding: "12px 26px",
    borderRadius: "999px",
    border: "none",
    color: "#fff",
    fontWeight: "700",
    cursor: "pointer",
    backdropFilter: "blur(6px)",
  },

  rentBtn: {
    padding: "12px 26px",
    borderRadius: "999px",
    border: "none",
    color: "#fff",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default SingleBook;
