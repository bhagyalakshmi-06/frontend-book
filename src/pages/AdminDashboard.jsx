import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div style={styles.container}>
      <h2>👨‍💼 Admin Dashboard</h2>

      <div style={styles.links}>
        <Link to="/admin/users" style={styles.link}>Manage Users</Link>
        <Link to="/admin/books" style={styles.link}>Manage Books</Link>
        <Link to="/admin/add-book" style={styles.link}>Add Book</Link>
        <Link to="/admin/rentals">📦 Rental Requests</Link>

      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    textAlign: "center",
  },
  links: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginTop: "20px",
  },
  link: {
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "white",
    textDecoration: "none",
    borderRadius: "5px",
    fontSize: "16px",
  },
};

export default AdminDashboard;
