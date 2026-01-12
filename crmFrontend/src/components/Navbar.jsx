import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav style={{ padding: "10px", background: "#222" }}>
      <Link to="/" style={{ color: "#fff", marginRight: 15 }}>Dashboard</Link>
      <Link to="/persons" style={{ color: "#fff", marginRight: 15 }}>Persons</Link>
      <Link to="/leads" style={{ color: "#fff" }}>Leads</Link>
    </nav>
  );
};

export default Navbar;
