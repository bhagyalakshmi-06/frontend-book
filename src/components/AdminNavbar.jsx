import { Link, useNavigate } from "react-router-dom";

const AdminNavbar = () => {
  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>🛠 Admin Panel</div>

      <div style={styles.links}>
        <Link to="/admin/dashboard" style={styles.link}>Dashboard</Link>
        <Link to="/admin/users" style={styles.link}>Users</Link>
        <Link to="/admin/books" style={styles.link}>Books</Link>
        <Link to="/admin/rentals" style={styles.link}>Rentals</Link>

        <button style={styles.logout} onClick={logoutHandler}>
          Logout
        </button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "linear-gradient(135deg, #1e293b, #0f172a)",
    boxShadow: "0 4px 14px rgba(0,0,0,0.25)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },

  logo: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#e5e7eb",
  },

  links: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },

  link: {
    textDecoration: "none",
    color: "#e5e7eb",
    fontWeight: 500,
  },

  logout: {
    padding: "6px 14px",
    backgroundColor: "#dc2626",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 600,
  },
};

export default AdminNavbar;
