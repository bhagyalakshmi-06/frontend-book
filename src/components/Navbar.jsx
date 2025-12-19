import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const isLoggedIn = !!token;
  const isAdmin = role === "admin";

  const logoutHandler = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>📚 Bookstore</h2>

      <div>
        <Link to="/home" style={styles.link}>Home</Link>

        {/* Guest */}
        {!isLoggedIn && (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Sign Up</Link>
          </>
        )}

        {/* Normal User */}
        {isLoggedIn && !isAdmin && (
          <>
            <Link to="/profile" style={styles.link}>Profile</Link>
            <Link to="/my-rentals" style={styles.link}>My Rentals</Link>
            <button onClick={logoutHandler} style={styles.btn}>Logout</button>
          </>
        )}

        {/* Admin */}
        {isAdmin && (
          <>
            <Link to="/admin/dashboard" style={styles.link}>Admin</Link>
            <button onClick={logoutHandler} style={styles.btn}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 25px",
    backgroundColor: "#1f2933",
    color: "#fff",
  },
  logo: { margin: 0 },
  link: {
    marginRight: "15px",
    color: "#fff",
    textDecoration: "none",
    fontWeight: "500",
  },
  btn: {
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "4px",
  },
};

export default Navbar;
