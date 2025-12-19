import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import { toast } from "react-toastify";

const SingleBook = () => {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}`);
        setBook(res.data);
      } catch (err) {
        toast.error("Failed to load book");
      }
    };

    fetchBook();
  }, [id]);

  const handleLike = () => {
    setLiked(!liked);
  };

  const handleRent = async () => {
    if (!book.available) {
      toast.error("Book already rented");
      return;
    }

    try {
      setLoading(true);

      await api.post(
        "/rentals",
        { bookId: book._id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Rental request sent!");

      // Update UI instantly
      setBook((prev) => ({
        ...prev,
        available: false,
      }));
    } catch (err) {
      toast.error(err.response?.data?.message || "Rental failed");
    } finally {
      setLoading(false);
    }
  };

  if (!book) return <p style={{ padding: "20px" }}>Loading book...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>{book.title}</h2>

      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Publication Year:</strong> {book.year}</p>
      <p><strong>Genre:</strong> {book.genre}</p>
      <p><strong>ISBN:</strong> {book.isbn}</p>

      <p>
        <strong>Status:</strong>{" "}
        {book.available ? "Available" : "Rented"}
      </p>

      <button onClick={handleLike} style={styles.btn}>
        {liked ? "❤️ Liked" : "🤍 Like"}
      </button>

      <button
        onClick={handleRent}
        disabled={!book.available || loading}
        style={{
          ...styles.btn,
          backgroundColor: book.available ? "#28a745" : "#999",
          cursor: book.available ? "pointer" : "not-allowed",
          color: "#fff"
        }}
      >
        {loading ? "Processing..." : "Rent Book"}
      </button>
    </div>
  );
};

const styles = {
  btn: {
    marginRight: "10px",
    padding: "8px 12px",
    border: "none",
    cursor: "pointer"
  }
};

export default SingleBook;
