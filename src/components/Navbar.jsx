import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logoutHandler = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <span style={styles.logo}>📚 MyLibrary</span>
      </div>

      <div style={styles.links}>
        <NavLink to="/" label="Home" />
        <NavLink to="/liked-books" label="❤️ Liked" />
        <NavLink to="/my-rentals" label="My Rentals" />
        <NavLink to="/profile" label="Profile" />
        {!token && <NavLink to="/register" label="Register" />}

        {token && (
          <button style={styles.logout} onClick={logoutHandler}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

const NavLink = ({ to, label }) => (
  <Link
    to={to}
    style={styles.link}
    onMouseEnter={(e) => {
      e.currentTarget.style.color = "#fff"; // hover color white
      e.currentTarget.style.transform = "translateY(-2px)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.color = "#fdfdfd"; // normal text color
      e.currentTarget.style.transform = "translateY(0)";
    }}
  >
    {label}
  </Link>
);

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 40px",
    backdropFilter: "blur(12px)",
    background: "linear-gradient(135deg, #cadae4ff, #567996ff, #b5b3b0ff, #5f967aff)", // colorful gradient
    backgroundSize: "400% 400%",
    animation: "gradientBG 15s ease infinite", // subtle animated gradient
    borderBottom: "1px solid rgba(0,0,0,0.1)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    fontFamily: "sans-serif",
  },

  left: {
    display: "flex",
    alignItems: "center",
  },

  logo: {
    fontSize: "26px",
    fontWeight: "800",
    color: "#fdfdfd",
    letterSpacing: "1px",
    fontFamily: "sans-serif",
  },

  links: {
    display: "flex",
    alignItems: "center",
    gap: "26px",
  },

  link: {
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: "600",
    color: "#fdfdfd",
    position: "relative",
    paddingBottom: "4px",
    transition: "color 0.3s ease, transform 0.2s ease",
    fontFamily: "sans-serif",
  },

  logout: {
    marginLeft: "12px",
    padding: "8px 20px",
    background: "linear-gradient(135deg, #facc15, #f59e0b)",
    border: "none",
    borderRadius: "999px",
    color: "#1f2937",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 6px 16px rgba(250, 204, 21,0.4)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    fontFamily: "sans-serif",
  },

  // 🔹 Add animation for gradient
  '@keyframes gradientBG': {
    '0%': { backgroundPosition: '0% 50%' },
    '50%': { backgroundPosition: '100% 50%' },
    '100%': { backgroundPosition: '0% 50%' },
  },
};

export default Navbar;
