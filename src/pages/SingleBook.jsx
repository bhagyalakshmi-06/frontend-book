import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

const SingleBook = () => {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [liked, setLiked] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}`);
        setBook(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchBook();
  }, [id]);

  const handleLike = () => {
    setLiked(!liked);
  };

  const handleRent = () => {
    if (!book.available) {
      setMessage("This book is already rented.");
      return;
    }
    setMessage("Rental request sent!");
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
        style={{
          ...styles.btn,
          backgroundColor: book.available ? "#28a745" : "#999",
          cursor: book.available ? "pointer" : "not-allowed"
        }}
        disabled={!book.available}
      >
        Rent Book
      </button>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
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
