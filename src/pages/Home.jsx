import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get("/books");
        // take only 20 random books
        const shuffled = res.data.sort(() => 0.5 - Math.random());
        setBooks(shuffled.slice(0, 20));
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) return <p style={{ padding: "20px" }}>Loading books...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Newest Books</h2>

      <div style={styles.grid}>
        {books.map((book) => (
          <Link
            key={book._id}
            to={`/book/${book._id}`}
            style={styles.cardLink}
          >
            <div style={styles.card}>
              <h3>{book.title}</h3>
              <p>Author: {book.author}</p>
              <p>Status: {book.available ? "Available" : "Rented"}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "15px"
  },
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    height: "100%",
    backgroundColor: "#f9f9f9"
  },
  cardLink: {
    textDecoration: "none",
    color: "inherit"
  }
};

export default Home;
