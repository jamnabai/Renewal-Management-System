import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    // clear auth data
    localStorage.clear();

    // redirect to login
    navigate("/");
  };

  return (
    <div
      style={{
        background: "#2c3e50",
        padding: "10px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      {/* LEFT MENU */}
      <div>
        <Link style={linkStyle} to="/dashboard">Dashboard</Link>
        <Link style={linkStyle} to="/vendors">Vendors</Link>
        <Link style={linkStyle} to="/services">Services</Link>
        <Link style={linkStyle} to="/licenses">Licenses</Link>

        {/* USERS – ADMIN ONLY */}
        {role === "Admin" && (
          <Link style={linkStyle} to="/users">Users</Link>
        )}
      </div>

      {/* RIGHT MENU */}
      <div>
        <button onClick={logout} style={logoutBtn}>
          Logout
        </button>
      </div>
    </div>
  );
}

/* ======================
   STYLES
====================== */
const linkStyle = {
  color: "white",
  marginRight: 15,
  textDecoration: "none",
  fontWeight: "500"
};

const logoutBtn = {
  background: "#e74c3c",
  color: "white",
  border: "none",
  padding: "6px 12px",
  cursor: "pointer",
  borderRadius: 4
};
