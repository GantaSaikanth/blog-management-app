import { Link } from "react-router-dom";
import LogoutButton from "./LogoutButton";

function Navbar() {
  const token = localStorage.getItem("token");

  return (
    <nav style={styles.nav}>
      <h1 style={styles.logo}>Blog Management</h1>
      <div>
        {!token && <Link style={styles.link} to="/">Login</Link>}
        {!token && <Link style={styles.link} to="/register">Register</Link>}
        {token && <Link style={styles.link} to="/dashboard">Dashboard</Link>}
        {token && <LogoutButton />}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#1e90ff",
    color: "white",
  },
  logo: { margin: 0 },
  link: { marginRight: "10px", color: "white", textDecoration: "none" },
};

export default Navbar;
