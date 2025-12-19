import { useEffect, useState } from "react";
import api from "../api/api";
import { toast } from "react-toastify";

const AdminRentals = () => {
  const [rentals, setRentals] = useState([]);

  const fetchRentals = async () => {
    try {
      const res = await api.get("/rentals/admin");
      setRentals(res.data);
    } catch (err) {
      toast.error("Failed to load rentals");
    }
  };

  useEffect(() => {
    fetchRentals();
  }, []);

  const approveRental = async (id) => {
    try {
      await api.put(`/rentals/${id}/approve`);
      toast.success("Rental approved");
      fetchRentals();
    } catch {
      toast.error("Approval failed");
    }
  };

  const rejectRental = async (id) => {
    try {
      await api.put(`/rentals/${id}/reject`);
      toast.success("Rental rejected");
      fetchRentals();
    } catch {
      toast.error("Reject failed");
    }
  };

  const returnBook = async (id) => {
    try {
      await api.put(`/rentals/${id}/return`);
      toast.success("Book returned successfully");
      fetchRentals();
    } catch {
      toast.error("Return failed");
    }
  };

  return (
    <div style={styles.container}>
      <h2>📦 Rental Requests</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>User</th>
            <th>Book</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {rentals.map((r) => (
            <tr key={r._id}>
              <td>{r.user?.email}</td>
              <td>{r.book?.title}</td>
              <td>{r.status}</td>

              <td>
                {r.status === "pending" && (
                  <>
                    <button
                      onClick={() => approveRental(r._id)}
                      style={styles.approve}
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => rejectRental(r._id)}
                      style={styles.reject}
                    >
                      Reject
                    </button>
                  </>
                )}

                {r.status === "rented" && (
                  <button
                    onClick={() => returnBook(r._id)}
                    style={styles.return}
                  >
                    Return Book
                  </button>
                )}

                {["rejected", "returned"].includes(r.status) && "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: { padding: "30px" },
  table: { width: "100%", borderCollapse: "collapse" },
  approve: {
    backgroundColor: "green",
    color: "white",
    border: "none",
    padding: "6px",
    marginRight: "8px",
  },
  reject: {
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "6px",
    marginRight: "8px",
  },
  return: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "6px",
  },
};

export default AdminRentals;
