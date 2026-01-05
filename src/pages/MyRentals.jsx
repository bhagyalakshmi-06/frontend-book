import { useEffect, useState } from "react";
import api from "../api/api";

const MyRentals = () => {
  const [rentals, setRentals] = useState([]);

  useEffect(() => {
    const fetchRentals = async () => {
      try {
        const res = await api.get("/rentals/my");
        setRentals(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchRentals();
  }, []);

  if (rentals.length === 0)
    return <p style={{ padding: "40px", color: "#fff" }}>No rentals yet 📖</p>;

  return (
    <div style={styles.page}>
      {/* Overlay for readability */}
      <div style={styles.overlay}>
        <h2 style={styles.heading}>📚 My Rentals</h2>
        <div style={styles.grid}>
          {rentals.map((r) => (
            <div
              key={r._id}
              style={styles.card}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img
                src={
                  r.book?.image ||
                  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400"
                }
                alt={r.book?.title}
                style={styles.image}
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400";
                }}
              />
              <div style={styles.info}>
                <h3 style={styles.title}>{r.book?.title}</h3>
                <p style={styles.author}>{r.book?.author}</p>
                <p>Status: {r.status}</p>
                <p>Rented: {new Date(r.createdAt).toLocaleDateString()}</p>
                <p>
                  Return:{" "}
                  {r.returnDate ? new Date(r.returnDate).toLocaleDateString() : "-"}
                </p>
              </div>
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
      "url('https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=1600&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    fontFamily: "'Poppins', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  overlay: {
    minHeight: "100vh",
    background: "rgba(0,0,0,0.65)", // semi-transparent dark overlay
    padding: "40px 24px",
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
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "25px",
  },
  card: {
    background: "rgba(255,255,255,0.1)", // glassy effect
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
    textAlign: "center",
    backdropFilter: "blur(8px)",
    color: "#fff",
  },
  image: {
    width: "100%",
    height: "300px",
    objectFit: "cover",
    borderRadius: "15px 15px 0 0",
  },
  info: {
    padding: "14px",
  },
  title: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#FFD580",
    marginBottom: "4px",
  },
  author: {
    fontSize: "13px",
    color: "#fff3e0",
    marginBottom: "6px",
  },
};

export default MyRentals;
