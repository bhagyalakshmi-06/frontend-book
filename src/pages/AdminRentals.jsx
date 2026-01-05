import { useEffect, useState } from "react";
import api from "../api/api";
import { toast } from "react-toastify";

const AdminRentals = () => {
  const [rentals, setRentals] = useState([]);

  // 🔹 Fetch all rentals (ADMIN)
  const fetchRentals = async () => {
    try {
      const res = await api.get("/rentals");
      console.log("ADMIN RENTALS:", res.data); // DEBUG
      setRentals(res.data);
    } catch (err) {
      console.log(
        "ADMIN RENTALS ERROR:",
        err.response?.data || err.message
      );
    }
  };

  // 🔹 Load rentals on page load
  useEffect(() => {
    fetchRentals();
  }, []);

  // 🔹 Mark book as returned
  const markReturned = async (id) => {
    try {
      await api.put(`/rentals/${id}/return`);
      toast.success("Rental marked as returned");
      fetchRentals();
    } catch (err) {
      toast.error("Failed to update rental");
    }
  };

  // 🔹 No rentals
  if (rentals.length === 0) {
    return <p style={{ padding: "30px" }}>No rentals yet</p>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>📚 Manage Rentals ({rentals.length})</h2>

      <div style={styles.grid}>
        {rentals
          .filter((r) => r.status === "requested" || r.status === "rented")
          .map((r) => (
            <div key={r._id} style={styles.card}>
              <img
                src={r.book?.image}
                alt={r.book?.title}
                style={styles.image}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/150x220?text=No+Image";
                }}
              />

              <div style={styles.info}>
                <h3>{r.book?.title || "Unknown Book"}</h3>
                <p>{r.book?.author || "-"}</p>
                <p>
                  <strong>Status:</strong> {r.status}
                </p>
                <p>
                  <strong>Requested:</strong>{" "}
                  {new Date(r.createdAt).toLocaleDateString()}
                </p>
                <p>
                  <strong>Return:</strong>{" "}
                  {r.returnDate
                    ? new Date(r.returnDate).toLocaleDateString()
                    : "-"}
                </p>

                {r.status !== "returned" && (
                  <button
                    style={styles.returnBtn}
                    onClick={() => markReturned(r._id)}
                  >
                    ✅ Mark as Returned
                  </button>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "25px",
    marginTop: "15px",
  },
  card: {
    background: "#fff",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    height: "300px",
    objectFit: "cover",
  },
  info: {
    padding: "12px",
    textAlign: "center",
  },
  returnBtn: {
    marginTop: "10px",
    padding: "6px 12px",
    background: "#16a34a",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default AdminRentals;