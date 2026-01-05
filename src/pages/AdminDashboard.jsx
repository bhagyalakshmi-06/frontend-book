import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>👨‍💼 Admin Dashboard</h1>
      <p style={styles.subheading}>Manage your library system</p>

      <div style={styles.grid}>
        <Link to="/admin/users" style={styles.card}>
          <span style={styles.icon}>👥</span>
          <h3>Manage Users</h3>
          <p>View and control users</p>
        </Link>

        <Link to="/admin/books" style={styles.card}>
          <span style={styles.icon}>📚</span>
          <h3>Manage Books</h3>
          <p>Edit or delete books</p>
        </Link>

        <Link to="/admin/add-book" style={styles.card}>
          <span style={styles.icon}>➕</span>
          <h3>Add Book</h3>
          <p>Add new books to library</p>
        </Link>

        <Link to="/admin/rentals" style={styles.card}>
          <span style={styles.icon}>📦</span>
          <h3>Rental Requests</h3>
          <p>Approve or return books</p>
        </Link>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px 20px",
    background: "linear-gradient(135deg, #eef2ff, #fdf2f8)",
    fontFamily: "'Inter', sans-serif",
  },

  heading: {
    fontSize: "36px",
    fontWeight: "700",
    textAlign: "center",
    color: "#1f2937",
  },

  subheading: {
    textAlign: "center",
    color: "#6b7280",
    marginBottom: "40px",
  },

  grid: {
    maxWidth: "1000px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "25px",
  },

  card: {
    background: "rgba(255,255,255,0.9)",
    borderRadius: "18px",
    padding: "25px",
    textAlign: "center",
    textDecoration: "none",
    color: "#111827",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    transition: "all 0.25s ease",
  },

  icon: {
    fontSize: "42px",
    display: "block",
    marginBottom: "10px",
  },
};

export default AdminDashboard;
