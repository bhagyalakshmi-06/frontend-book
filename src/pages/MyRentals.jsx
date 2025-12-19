import { useEffect, useState } from "react";
import api from "../api/api";

const MyRentals = () => {
  const [rentals, setRentals] = useState([]);

  useEffect(() => {
    const fetchRentals = async () => {
      const res = await api.get("/rentals/my");
      setRentals(res.data);
    };
    fetchRentals();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>📚 My Rentals</h2>

      {rentals.length === 0 && <p>No rentals yet</p>}

      <table style={{ width: "100%", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Book</th>
            <th>Status</th>
            <th>Rented At</th>
            <th>Return Date</th>
          </tr>
        </thead>

        <tbody>
          {rentals.map((r) => (
            <tr key={r._id}>
              <td>{r.book?.title}</td>
              <td>{r.status}</td>
              <td>{new Date(r.createdAt).toLocaleDateString()}</td>
              <td>
                {r.returnDate
                  ? new Date(r.returnDate).toLocaleDateString()
                  : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyRentals;
